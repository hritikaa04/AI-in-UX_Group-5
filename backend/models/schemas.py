from pydantic import BaseModel
from typing import List, Optional


class GeneratePlanRequest(BaseModel):
    # Core recovery inputs
    condition: str
    goal: str
    pain_level: int

    # Symptoms / injury details
    symptoms: Optional[List[str]] = []
    past_incident: Optional[str] = ""
    mobility_limits: Optional[List[str]] = []
    injury_stage: Optional[str] = ""
    affected_area: Optional[str] = ""
    affected_side: Optional[str] = ""

    # Medical evidence inputs
    report_text: Optional[str] = ""
    uploaded_report_summaries: Optional[List[str]] = []
    uploaded_photo_notes: Optional[List[str]] = []
    uploaded_video_notes: Optional[List[str]] = []
    doctor_instructions: Optional[List[str]] = []
    medications: Optional[List[str]] = []

    # Lifestyle / context
    age: Optional[int] = None
    activity_level: Optional[str] = ""
    fitness_level: Optional[str] = ""
    environment_available: Optional[List[str]] = []
    available_days: Optional[int] = 3
    session_duration: Optional[int] = 20
    workout_location: Optional[str] = ""