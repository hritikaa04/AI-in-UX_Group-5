from backend.tools.contraindication_rules import get_condition_rule
from backend.services.anthropic_client import call_claude
import json
import re


def extract_json_from_text(text: str):
    text = text.strip()

    try:
        return json.loads(text)
    except Exception:
        pass

    fenced_match = re.search(r"```json\s*(\{.*?\})\s*```", text, re.DOTALL)
    if fenced_match:
        return json.loads(fenced_match.group(1))

    brace_match = re.search(r"(\{.*\})", text, re.DOTALL)
    if brace_match:
        return json.loads(brace_match.group(1))

    raise ValueError("No valid JSON object found in Claude response")


def build_evidence_blob(user_input):
    evidence_sections = []

    if user_input.report_text:
        evidence_sections.append(f"REPORT TEXT:\n{user_input.report_text}")

    if user_input.uploaded_report_summaries:
        evidence_sections.append(
            "UPLOADED REPORT SUMMARIES:\n" + "\n".join(
                f"- {item}" for item in user_input.uploaded_report_summaries
            )
        )

    if user_input.uploaded_photo_notes:
        evidence_sections.append(
            "UPLOADED PHOTO NOTES:\n" + "\n".join(
                f"- {item}" for item in user_input.uploaded_photo_notes
            )
        )

    if user_input.uploaded_video_notes:
        evidence_sections.append(
            "UPLOADED VIDEO NOTES:\n" + "\n".join(
                f"- {item}" for item in user_input.uploaded_video_notes
            )
        )

    if user_input.doctor_instructions:
        evidence_sections.append(
            "DOCTOR INSTRUCTIONS:\n" + "\n".join(
                f"- {item}" for item in user_input.doctor_instructions
            )
        )

    return "\n\n".join(evidence_sections).strip()


def extract_report_insights_with_claude(user_input):
    evidence_blob = build_evidence_blob(user_input)

    if not evidence_blob:
        return {
            "report_summary": "",
            "photo_summary": "",
            "video_summary": "",
            "derived_constraints": [],
            "derived_cautions": [],
            "doctor_review_recommended": False,
            "injury_stage": user_input.injury_stage or "",
            "target_focus_areas": [],
            "ai_status": "not_used"
        }

    prompt = f"""
You are a recovery-focused medical fitness interpreter for a rehabilitation planning app.

You are given:
1. User context
2. Uploaded report summaries
3. Uploaded photo notes
4. Uploaded video movement notes
5. Doctor instructions

Your job is NOT to diagnose.
Your job is to synthesize the available evidence into structured recovery guidance for safe workout planning.

USER CONTEXT:
- Condition: {user_input.condition}
- Goal: {user_input.goal}
- Pain level: {user_input.pain_level}
- Symptoms: {user_input.symptoms}
- Past incident: {user_input.past_incident}
- Mobility limits: {user_input.mobility_limits}
- Injury stage (if provided): {user_input.injury_stage}
- Affected area: {user_input.affected_area}
- Affected side: {user_input.affected_side}
- Age: {user_input.age}
- Activity level: {user_input.activity_level}
- Fitness level: {user_input.fitness_level}
- Environment available: {user_input.environment_available}
- Available days: {user_input.available_days}
- Session duration: {user_input.session_duration}
- Workout location: {user_input.workout_location}

EVIDENCE:
{evidence_blob}

Return ONLY valid JSON in this exact format:
{{
  "report_summary": "short plain-English summary of medical/report evidence",
  "photo_summary": "short plain-English summary of image/photo evidence",
  "video_summary": "short plain-English summary of movement/video evidence",
  "derived_constraints": ["constraint 1", "constraint 2"],
  "derived_cautions": ["caution 1", "caution 2"],
  "doctor_review_recommended": true,
  "injury_stage": "acute / early recovery / mid recovery / late recovery / unknown",
  "target_focus_areas": ["focus area 1", "focus area 2"]
}}

Rules:
- Do not diagnose
- Focus on safe movement restrictions, recovery limitations, and rehab planning implications
- Keep each summary concise
- Constraints should be hard restrictions
- Cautions should be softer warnings / monitoring notes
- target_focus_areas should reflect rehab priorities like mobility, stability, pain-free range, endurance, posture, breathing, etc.
- Output JSON only
"""

    try:
        response_text = call_claude(prompt)
        parsed = extract_json_from_text(response_text)

        return {
            "report_summary": parsed.get("report_summary", ""),
            "photo_summary": parsed.get("photo_summary", ""),
            "video_summary": parsed.get("video_summary", ""),
            "derived_constraints": parsed.get("derived_constraints", []),
            "derived_cautions": parsed.get("derived_cautions", []),
            "doctor_review_recommended": parsed.get("doctor_review_recommended", False),
            "injury_stage": parsed.get("injury_stage", user_input.injury_stage or ""),
            "target_focus_areas": parsed.get("target_focus_areas", []),
            "ai_status": "success"
        }

    except Exception as e:
        error_text = str(e).lower()

        if "credit balance" in error_text or "plans & billing" in error_text:
            ai_status = "unavailable_no_credits"
        else:
            ai_status = "fallback_used"

        return {
            "report_summary": "",
            "photo_summary": "",
            "video_summary": "",
            "derived_constraints": [],
            "derived_cautions": [],
            "doctor_review_recommended": False,
            "injury_stage": user_input.injury_stage or "",
            "target_focus_areas": [],
            "ai_status": ai_status
        }


def map_avoid_categories_to_exercises(avoid_categories):
    avoided_exercises = []

    for category in avoid_categories:
        if category == "jumping":
            avoided_exercises.append("Jump Squats")
        elif category == "running":
            avoided_exercises.append("Running")
        elif category == "heavy_lifting":
            avoided_exercises.append("Deadlifts")
        elif category == "high_intensity_interval_training":
            avoided_exercises.append("HIIT Workouts")
        elif category == "deep_loaded_squats":
            avoided_exercises.append("Heavy Squats")
        elif category == "max_effort_training":
            avoided_exercises.append("Max Effort Strength Work")
        elif category == "overhead_loading":
            avoided_exercises.append("Overhead Press")
        elif category == "jerking_movements":
            avoided_exercises.append("Plyometric Push-Up")
        elif category == "extreme_external_rotation":
            avoided_exercises.append("Aggressive Shoulder External Rotation Drill")
        elif category == "contact_sport_risk":
            avoided_exercises.append("Contact Sport Conditioning")
        elif category == "high_impact":
            avoided_exercises.append("Box Jumps")
        elif category == "explosive_movements":
            avoided_exercises.append("Burpees")

    return list(dict.fromkeys(avoided_exercises))


def build_health_profile(user_input):
    condition = user_input.condition
    goal = user_input.goal
    pain_level = user_input.pain_level
    symptoms = user_input.symptoms or []
    medications = user_input.medications or []
    past_incident = user_input.past_incident or ""
    mobility_limits = user_input.mobility_limits or []
    available_days = user_input.available_days
    session_duration = user_input.session_duration
    injury_stage = user_input.injury_stage or ""
    affected_area = user_input.affected_area or ""
    affected_side = user_input.affected_side or ""
    age = user_input.age
    activity_level = user_input.activity_level or ""
    fitness_level = user_input.fitness_level or ""
    environment_available = user_input.environment_available or []
    workout_location = user_input.workout_location or ""

    normalized_condition, rule = get_condition_rule(condition)

    if pain_level >= 8:
        risk_level = "high"
    elif pain_level >= 4:
        risk_level = "moderate"
    else:
        risk_level = "low"

    red_flag_detected = any(
        symptom.lower() in [flag.lower() for flag in rule.get("red_flags", [])]
        for symptom in symptoms
    )

    claude_report = extract_report_insights_with_claude(user_input)

    contraindications = []

    if risk_level == "high":
        contraindications.append("High pain level — restrict intensity")

    if red_flag_detected:
        contraindications.append("Potential medical red flag detected — caution required")

    contraindications.extend(rule.get("avoid_categories", []))
    contraindications.extend(claude_report.get("derived_constraints", []))
    contraindications = list(dict.fromkeys(contraindications))

    avoided_exercises = map_avoid_categories_to_exercises(rule.get("avoid_categories", []))

    missing_info = []
    if not condition:
        missing_info.append("condition")
    if not goal:
        missing_info.append("goal")
    if pain_level is None:
        missing_info.append("pain_level")

    doctor_review_recommended = (
        risk_level == "high"
        or red_flag_detected
        or claude_report["doctor_review_recommended"]
    )

    evidence_summary = {
        "report_summary": claude_report["report_summary"],
        "photo_summary": claude_report["photo_summary"],
        "video_summary": claude_report["video_summary"],
        "doctor_instructions": user_input.doctor_instructions or []
    }

    return {
        "raw_input_summary": {
            "condition": condition,
            "goal": goal,
            "pain_level": pain_level,
            "symptoms": symptoms,
            "medications": medications,
            "past_incident": past_incident,
            "mobility_limits": mobility_limits,
            "available_days": available_days,
            "session_duration": session_duration,
            "injury_stage": injury_stage,
            "affected_area": affected_area,
            "affected_side": affected_side,
            "age": age,
            "activity_level": activity_level,
            "fitness_level": fitness_level,
            "environment_available": environment_available,
            "workout_location": workout_location,
            "report_text_present": bool(user_input.report_text),
            "uploaded_report_count": len(user_input.uploaded_report_summaries or []),
            "uploaded_photo_count": len(user_input.uploaded_photo_notes or []),
            "uploaded_video_count": len(user_input.uploaded_video_notes or [])
        },
        "structured_profile": {
            "normalized_condition": normalized_condition,
            "goal": goal,
            "risk_level": risk_level,
            "pain_level": pain_level,
            "symptom_summary": symptoms,
            "mobility_limits": mobility_limits,
            "medications": medications,
            "past_incident": past_incident,
            "injury_stage": claude_report["injury_stage"] or injury_stage,
            "affected_area": affected_area,
            "affected_side": affected_side,
            "age": age,
            "activity_level": activity_level,
            "fitness_level": fitness_level,
            "environment_available": environment_available,
            "available_days": available_days,
            "session_duration": session_duration,
            "workout_location": workout_location,
            "target_focus_areas": claude_report["target_focus_areas"],
            "safe_categories": rule.get("safe_categories", []),
            "caution_categories": rule.get("caution_categories", []),
            "avoid_categories": rule.get("avoid_categories", []),
            "contraindications": contraindications,
            "avoided_exercises": avoided_exercises,
            "red_flags": rule.get("red_flags", []),
            "red_flag_detected": red_flag_detected,
            "doctor_review_recommended": doctor_review_recommended,
            "missing_info": missing_info,
            "claude_report_summary": claude_report["report_summary"],
            "claude_photo_summary": claude_report["photo_summary"],
            "claude_video_summary": claude_report["video_summary"],
            "claude_derived_constraints": claude_report["derived_constraints"],
            "claude_derived_cautions": claude_report["derived_cautions"],
            "claude_ai_status": claude_report["ai_status"],
            "evidence_summary": evidence_summary
        }
    }