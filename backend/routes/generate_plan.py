from fastapi import APIRouter
from backend.models.schemas import GeneratePlanRequest
from backend.agents.intake_agent import build_health_profile
from backend.agents.planning_agent import generate_plan_from_profile

router = APIRouter()


@router.post("/generate-plan")
def generate_plan(user_input: GeneratePlanRequest):
    health_data = build_health_profile(user_input)
    structured_profile = health_data["structured_profile"]

    plan_data = generate_plan_from_profile(structured_profile)

    support_note = (
        "You're doing great. This recovery plan focuses on safer movement, controlled progression, "
        "and rebuilding confidence without overloading the injured area."
    )

    doctor_review = {
        "status": "recommended" if structured_profile["doctor_review_recommended"] else "optional_review_available",
        "message": "You can choose to send this plan to a verified doctor for approval."
    }

    return {
        "profile_summary": {
            "condition": structured_profile["normalized_condition"],
            "goal": structured_profile["goal"],
            "pain_level": structured_profile["pain_level"],
            "injury_stage": structured_profile["injury_stage"],
            "activity_level": structured_profile["activity_level"],
            "fitness_level": structured_profile["fitness_level"],
            "available_days": structured_profile["available_days"],
            "session_duration": structured_profile["session_duration"],
            "workout_location": structured_profile["workout_location"]
        },
        "evidence_summary": structured_profile["evidence_summary"],
        "target_focus_areas": structured_profile["target_focus_areas"],
        "contraindications": structured_profile["contraindications"],
        "avoided_exercises": structured_profile["avoided_exercises"],
        "claude_report_summary": structured_profile["claude_report_summary"],
        "claude_photo_summary": structured_profile["claude_photo_summary"],
        "claude_video_summary": structured_profile["claude_video_summary"],
        "claude_derived_constraints": structured_profile["claude_derived_constraints"],
        "claude_derived_cautions": structured_profile["claude_derived_cautions"],
        "claude_ai_status": structured_profile["claude_ai_status"],
        "plan": plan_data["plan"],
        "removed_exercises": plan_data["removed_exercises"],
        "progression_note": plan_data["progression_note"],
        "support_note": support_note,
        "doctor_review": doctor_review
    }