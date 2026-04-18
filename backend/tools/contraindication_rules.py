import json
from pathlib import Path

RULES_PATH = Path(__file__).resolve().parent.parent / "data" / "condition_rules.json"

CONDITION_ALIASES = {
    "knee pain": "knee_recovery",
    "knee recovery": "knee_recovery",
    "back pain": "general_recovery",
    "shoulder injury": "shoulder_recovery",
    "shoulder recovery": "shoulder_recovery",
    "ankle sprain": "general_recovery",
    "hip pain": "general_recovery",
    "wrist injury": "general_recovery",
    "other": "general_recovery",
    "general recovery": "general_recovery",
}


def load_condition_rules():
    with open(RULES_PATH, "r") as f:
        return json.load(f)


def get_condition_rule(condition: str):
    rules = load_condition_rules()

    normalized = (condition or "").strip().lower().replace(" ", "_")

    if normalized in rules:
        return normalized, rules[normalized]

    alias_key = CONDITION_ALIASES.get((condition or "").strip().lower())
    if alias_key and alias_key in rules:
        return alias_key, rules[alias_key]

    return "general_recovery", rules["general_recovery"]