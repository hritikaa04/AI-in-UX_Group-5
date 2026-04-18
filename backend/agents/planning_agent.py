import json
import re
from pathlib import Path
from backend.services.anthropic_client import call_claude

EXERCISE_PATH = Path(__file__).resolve().parent.parent / "data" / "exercise_library.json"


def load_exercises():
    with open(EXERCISE_PATH, "r") as f:
        return json.load(f)


def extract_json_from_text(text: str):
    text = text.strip()

    try:
        return json.loads(text)
    except Exception:
        pass

    fenced_match = re.search(r"```json\s*(\[.*?\]|\{.*?\})\s*```", text, re.DOTALL)
    if fenced_match:
        return json.loads(fenced_match.group(1))

    bracket_match = re.search(r"(\[.*\])", text, re.DOTALL)
    if bracket_match:
        try:
            return json.loads(bracket_match.group(1))
        except Exception:
            pass

    brace_match = re.search(r"(\{.*\})", text, re.DOTALL)
    if brace_match:
        return json.loads(brace_match.group(1))

    raise ValueError("No valid JSON found in Claude response")


def generate_why_safe_with_claude(exercise_name: str, structured_profile: dict) -> str:
    normalized_condition = structured_profile.get("normalized_condition", "general recovery")
    goal = structured_profile.get("goal", "recovery")
    pain_level = structured_profile.get("pain_level", 0)
    mobility_limits = structured_profile.get("mobility_limits", [])
    contraindications = structured_profile.get("contraindications", [])
    claude_constraints = structured_profile.get("claude_derived_constraints", [])
    claude_cautions = structured_profile.get("claude_derived_cautions", [])

    prompt = f"""
You are writing a short explanation for a recovery fitness app.

User profile:
- Condition: {normalized_condition}
- Goal: {goal}
- Pain level: {pain_level}
- Mobility limits: {mobility_limits}
- Contraindications: {contraindications}
- Report-derived constraints: {claude_constraints}
- Report-derived cautions: {claude_cautions}

Selected exercise:
- {exercise_name}

Write exactly 1 short paragraph in plain English explaining why this exercise is appropriate.

Rules:
- Do not diagnose
- Mention safety and controlled recovery
- Mention the user's recovery context if relevant
- Keep it under 35 words
- Output only the explanation
"""

    try:
        response = call_claude(prompt).strip()
        if response:
            return response
    except Exception:
        pass

    return (
        f"Chosen because it fits the safer movement categories for {normalized_condition} "
        f"and supports the goal of {goal} without adding unnecessary strain."
    )


def build_progression_note(structured_profile: dict) -> str:
    normalized_condition = structured_profile.get("normalized_condition", "general recovery")
    pain_level = structured_profile.get("pain_level", 0)

    if "shoulder" in normalized_condition:
        return "Stay in a pain-free range and only progress load or range gradually over the next 1-2 weeks."
    if "knee" in normalized_condition:
        return "Focus on smooth controlled motion first, then increase range or resistance gradually if pain stays stable."
    if "tailbone" in normalized_condition or "coccyx" in normalized_condition:
        return "Prioritize pain-free mobility and avoid positions that place direct pressure on the tailbone while healing continues."
    if pain_level >= 7:
        return "Keep intensity low this week and only progress after symptoms clearly settle."
    return "Progress slowly by increasing either time, reps, or control — not everything at once."


def get_schedule_days(available_days: int):
    full_week = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ]

    if available_days <= 0:
        return ["Monday", "Wednesday", "Friday"]

    if available_days >= 7:
        return full_week

    return full_week[:available_days]


def score_exercise_fallback(exercise: dict, structured_profile: dict) -> int:
    goal_text = (structured_profile.get("goal", "") or "").lower()
    name = (exercise.get("name", "") or "").lower()
    safe_for = exercise.get("safe_for", [])

    score = 0

    if "mobility" in goal_text or "range" in goal_text:
        if "gentle_mobility" in safe_for or "range_of_motion" in safe_for:
            score += 3
        if "stretch" in name or "mobility" in name or "slide" in name:
            score += 2

    if "pain" in goal_text or "re-injury" in goal_text:
        if "general_recovery" in safe_for or "gentle_mobility" in safe_for:
            score += 3
        if "breathing" in name or "walking" in name or "stretch" in name:
            score += 2

    if "strength" in goal_text or "sport" in goal_text:
        if (
            "light_strength" in safe_for
            or "supported_lower_body" in safe_for
            or "controlled_upper_body" in safe_for
        ):
            score += 3
        if "extension" in name or "retraction" in name or "sit-to-stand" in name:
            score += 2

    if "daily" in goal_text or "walking" in goal_text:
        if "light_walking" in safe_for or "low_intensity_cardio" in safe_for:
            score += 3
        if "walking" in name:
            score += 3

    if structured_profile.get("pain_level", 0) >= 7:
        if "walking" in name or "breathing" in name or "stretch" in name:
            score += 2

    return score


def build_candidate_pool(structured_profile: dict):
    exercises = load_exercises()

    safe_categories = structured_profile.get("safe_categories", [])
    avoid_categories = structured_profile.get("avoid_categories", [])
    normalized_condition = structured_profile.get("normalized_condition", "general_recovery")

    selected = []
    removed_exercises = []

    for ex in exercises:
        exercise_name = ex.get("name", "Recovery Exercise")
        exercise_safe_for = ex.get("safe_for", [])
        exercise_avoid_if = ex.get("avoid_if", [])

        safe_match = any(cat in exercise_safe_for for cat in safe_categories)
        blocked_by_rule = any(cat in avoid_categories for cat in exercise_avoid_if)

        if blocked_by_rule:
            removed_exercises.append({
                "exercise": exercise_name,
                "reason": f"Removed because it conflicts with recovery restrictions for {normalized_condition}."
            })
            continue

        if safe_match:
            selected.append(ex)

    if not selected:
        fallback = [
            ex for ex in exercises
            if "general_recovery" in ex.get("safe_for", [])
            and not any(cat in avoid_categories for cat in ex.get("avoid_if", []))
        ]
        selected = fallback

    if not selected:
        selected = exercises[:5]

    ranked = sorted(
        selected,
        key=lambda ex: score_exercise_fallback(ex, structured_profile),
        reverse=True
    )

    candidate_pool = ranked[: min(8, len(ranked))]

    return candidate_pool, removed_exercises


def select_exercises_with_claude(candidate_pool: list, structured_profile: dict, available_days: int):
    normalized_condition = structured_profile.get("normalized_condition", "general recovery")
    goal = structured_profile.get("goal", "recovery")
    pain_level = structured_profile.get("pain_level", 0)
    mobility_limits = structured_profile.get("mobility_limits", [])
    contraindications = structured_profile.get("contraindications", [])
    target_focus_areas = structured_profile.get("target_focus_areas", [])
    activity_level = structured_profile.get("activity_level", "")
    session_duration = structured_profile.get("session_duration", 20)
    available_days = max(1, int(available_days or 3))

    candidate_blob = json.dumps(
        [
            {
                "name": ex.get("name"),
                "safe_for": ex.get("safe_for", []),
                "sets": ex.get("sets"),
                "reps": ex.get("reps"),
                "duration": ex.get("duration"),
                "rest": ex.get("rest"),
            }
            for ex in candidate_pool
        ],
        indent=2
    )

    prompt = f"""
You are selecting exercises for a recovery planning app.

You MUST choose only from the provided candidate exercises.
Do not invent any new exercise names.

USER PROFILE:
- Condition: {normalized_condition}
- Goal: {goal}
- Pain level: {pain_level}/10
- Mobility limits: {mobility_limits}
- Contraindications: {contraindications}
- Focus areas: {target_focus_areas}
- Activity level: {activity_level}
- Session duration: {session_duration} minutes
- Available days: {available_days}

SAFE CANDIDATE EXERCISES:
{candidate_blob}

Task:
1. Choose between 3 and 5 exercises from the candidate list
2. Prioritize exercises that best match the user's goal and recovery context
3. Keep the plan conservative if pain is high
4. Return exercises in priority order
5. Also write a short progression note

Return ONLY valid JSON in this exact format:
{{
  "selected_exercise_names": [
    "Exercise Name 1",
    "Exercise Name 2",
    "Exercise Name 3"
  ],
  "progression_note": "short progression note"
}}
"""

    try:
        response_text = call_claude(prompt)
        parsed = extract_json_from_text(response_text)

        selected_names = parsed.get("selected_exercise_names", [])
        progression_note = parsed.get("progression_note", "").strip()

        if not isinstance(selected_names, list) or not selected_names:
            raise ValueError("Claude did not return valid selected_exercise_names")

        selected_names = [str(name).strip() for name in selected_names if str(name).strip()]
        valid_names = {ex.get("name"): ex for ex in candidate_pool}
        selected_exercises = [valid_names[name] for name in selected_names if name in valid_names]

        if not selected_exercises:
            raise ValueError("Claude selected no valid exercises from candidate pool")

        return {
            "selected_exercises": selected_exercises,
            "progression_note": progression_note or build_progression_note(structured_profile),
            "ai_selection_status": "success",
        }

    except Exception:
        return {
            "selected_exercises": [],
            "progression_note": build_progression_note(structured_profile),
            "ai_selection_status": "fallback_used",
        }


def generate_plan_from_profile(structured_profile):
    available_days = structured_profile.get("available_days", 3)

    candidate_pool, removed_exercises = build_candidate_pool(structured_profile)

    claude_selection = select_exercises_with_claude(
        candidate_pool=candidate_pool,
        structured_profile=structured_profile,
        available_days=available_days,
    )

    if claude_selection["selected_exercises"]:
        chosen_pool = claude_selection["selected_exercises"]
        progression_note = claude_selection["progression_note"]
    else:
        chosen_pool = candidate_pool[: max(3, min(len(candidate_pool), 5))]
        progression_note = build_progression_note(structured_profile)

    schedule_days = get_schedule_days(available_days)
    plan = []

    for i, day in enumerate(schedule_days):
        ex = chosen_pool[i % len(chosen_pool)]
        exercise_name = ex.get("name", "Recovery Exercise")

        why_safe = generate_why_safe_with_claude(
            exercise_name=exercise_name,
            structured_profile=structured_profile
        )

        plan.append({
            "day": day,
            "exercise": exercise_name,
            "sets": ex.get("sets", "2"),
            "reps": ex.get("reps", "8-10"),
            "duration": ex.get("duration", "5-8 min"),
            "rest": ex.get("rest", "30 sec"),
            "why_safe": why_safe
        })

    return {
        "plan": plan,
        "removed_exercises": removed_exercises,
        "progression_note": progression_note,
        "ai_selection_status": claude_selection["ai_selection_status"],
    }