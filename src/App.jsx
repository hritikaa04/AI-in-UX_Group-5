import { useState } from "react";
import "./App.css";

import Landing from "./screens/Landing";
import InjuryScreen from "./screens/InjuryScreen";
import UploadReports from "./screens/UploadReports";
import RecoverySnapshotScreen from "./screens/RecoverySnapshotScreen";
import GoalScreen from "./screens/GoalScreen";
import ActivityScreen from "./screens/ActivityScreen";
import AnalysisScreen from "./screens/AnalysisScreen";
import RecoveryPlan from "./screens/RecoveryPlan";
import ExerciseReasoning from "./screens/ExerciseReasoning";
import SendForReview from "./screens/SendForReview";

import { generatePlan } from "./services/api";

const SCREEN_ORDER = [
  "landing",
  "injury",
  "upload",
  "snapshot",
  "goal",
  "activity",
  "analysis",
  "plan",
  "reasoning",
  "review",
];

function App() {
  const [screen, setScreen] = useState("landing");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    condition: "",
    custom_condition: "",
    goal: [],
    pain_level: 5,
    symptoms: [],
    past_incident: "",
    mobility_limits: [],
    mobility_limits_text: "",
    injury_stage: "",
    affected_area: "",
    affected_side: "",
    report_text: "",
    uploaded_report_summaries: [],
    uploaded_photo_notes: [],
    uploaded_video_notes: [],
    doctor_instructions: [],
    medications: [],
    age: null,
    activity_level: "",
    fitness_level: "",
    environment_available: [],
    available_days: 3,
    selected_days: [],
    session_duration: 30,
    session_label: "",
    workout_location: "",
    reports: [],
    time_available: "",
  });

  const updateFormData = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const goTo = (nextScreen) => setScreen(nextScreen);

  const goBack = () => {
    const currentIndex = SCREEN_ORDER.indexOf(screen);
    if (currentIndex > 0) {
      setScreen(SCREEN_ORDER[currentIndex - 1]);
    }
  };

  const handleGeneratePlan = async () => {
    const resolvedCondition =
      formData.condition === "other" && formData.custom_condition
        ? formData.custom_condition
        : formData.condition;

    const normalizedGoals = Array.isArray(formData.goal)
      ? formData.goal.join(", ")
      : formData.goal || "General recovery";

    const primaryGoal = Array.isArray(formData.goal)
      ? formData.goal[0] || "General recovery"
      : formData.goal || "General recovery";

    const enrichedData = {
      ...formData,
      condition: resolvedCondition,
      goal: normalizedGoals,
      available_days:
        formData.selected_days?.length || formData.available_days || 3,
      report_text:
        formData.report_text ||
        formData.past_incident ||
        resolvedCondition ||
        "General recovery case",
      recovery_context: `
Injury: ${resolvedCondition}
Description: ${formData.past_incident || "Not provided"}
Pain Level: ${formData.pain_level}/10
Symptoms: ${(formData.symptoms || []).join(", ") || "None provided"}
Goals: ${normalizedGoals}
Primary Goal: ${primaryGoal}
Activity Level: ${formData.activity_level || "Not provided"}
Fitness Level: ${formData.fitness_level || "Not provided"}
Available Days: ${(formData.selected_days || []).join(", ") || "Not provided"}
Session Duration: ${formData.session_duration || "Not provided"} mins
Workout Location: ${formData.workout_location || "Not provided"}
Time Available: ${formData.time_available || "Not provided"}
Reports Added: ${(formData.reports || []).length}
      `.trim(),
      report_text_combined: [
        formData.past_incident,
        ...(formData.uploaded_report_summaries || []),
        ...(formData.uploaded_photo_notes || []),
        ...(formData.uploaded_video_notes || []),
        ...(formData.doctor_instructions || []),
      ]
        .filter(Boolean)
        .join("\n"),
    };

    try {
      setLoading(true);
      setScreen("analysis");

      const data = await generatePlan(enrichedData);

      setResult(data);
      setScreen("plan");
    } catch (error) {
      console.error("BACKEND FAILED:", error);
      alert("Failed to generate recovery plan.");
      setScreen("activity");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mobile-wrapper">
      <div className="mobile-frame">
        {screen === "landing" && <Landing onStart={() => goTo("injury")} />}

        {screen === "injury" && (
          <InjuryScreen
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => goTo("upload")}
            onBack={() => goTo("landing")}
          />
        )}

        {screen === "upload" && (
          <UploadReports
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => goTo("snapshot")}
            onBack={goBack}
          />
        )}

        {screen === "snapshot" && (
          <RecoverySnapshotScreen
            formData={formData}
            onNext={() => goTo("goal")}
            onBack={goBack}
          />
        )}

        {screen === "goal" && (
          <GoalScreen
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => goTo("activity")}
            onBack={goBack}
          />
        )}

        {screen === "activity" && (
          <ActivityScreen
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleGeneratePlan}
            onBack={goBack}
            loading={loading}
          />
        )}

        {screen === "analysis" && <AnalysisScreen />}

        {screen === "plan" && (
          <RecoveryPlan
            data={result}
            onSeeReasoning={() => goTo("reasoning")}
            onSendForApproval={() => goTo("review")}
          />
        )}

        {screen === "reasoning" && (
          <ExerciseReasoning
            data={result}
            onBack={() => goTo("plan")}
            onNext={() => goTo("review")}
          />
        )}

        {screen === "review" && (
          <SendForReview
            data={result}
            onBack={() => goTo("plan")}
            onSkip={() => goTo("plan")}
          />
        )}
      </div>
    </div>
  );
}

export default App;