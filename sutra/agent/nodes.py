"""
Sutradhar Pipeline Nodes
Each node = one step in the life reading journey.
"""
import json
import base64
import datetime
import anthropic
from .state import SutraState
from .prompts import (
    PALM_ANALYSIS_PROMPT,
    GROWTH_DELTA_PROMPT,
    LIFE_SEASON_PROMPT,
    SYNTHESIS_PROMPT,
    ANTIDOTE_PROMPT,
    FORTUNE_PROMPT,
)
from tools.ephemeris import get_planetary_positions, geocode_city

# Initialise Anthropic client (uses ANTHROPIC_API_KEY from environment)
client = anthropic.Anthropic()
MODEL = "claude-opus-4-6"


def _call_claude_vision(image_b64: str, prompt: str) -> dict:
    """Call Claude with a base64 image and return parsed JSON."""
    message = client.messages.create(
        model=MODEL,
        max_tokens=1500,
        system=prompt,
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "image",
                        "source": {
                            "type": "base64",
                            "media_type": "image/jpeg",
                            "data": image_b64,
                        },
                    },
                    {
                        "type": "text",
                        "text": "Please analyse this palm image now and return your JSON response."
                    }
                ],
            }
        ],
    )
    raw = message.content[0].text
    # Strip markdown fences if present
    raw = raw.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    return json.loads(raw.strip())


def _call_claude_text(system_prompt: str, user_content: str) -> dict:
    """Call Claude text-only and return parsed JSON."""
    message = client.messages.create(
        model=MODEL,
        max_tokens=1500,
        system=system_prompt,
        messages=[{"role": "user", "content": user_content}],
    )
    raw = message.content[0].text.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    return json.loads(raw.strip())


# ─────────────────────────────────────────────
# NODE 1: Analyse dominant palm
# ─────────────────────────────────────────────
def analyse_dominant_palm(state: SutraState) -> SutraState:
    """Kiro palm analysis of the dominant (earned) hand."""
    try:
        result = _call_claude_vision(
            state["dominant_palm_b64"],
            PALM_ANALYSIS_PROMPT
        )
        quality_ok = result.get("confidence", 0) >= 0.4
        return {
            **state,
            "dominant_palm_reading": result,
            "image_quality_ok": quality_ok,
            "current_step": "dominant_palm_complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Palm analysis failed: {str(e)}", "current_step": "error"}


# ─────────────────────────────────────────────
# NODE 2: Analyse non-dominant palm (optional)
# ─────────────────────────────────────────────
def analyse_nondominant_palm(state: SutraState) -> SutraState:
    """Kiro palm analysis of the non-dominant hand. Skipped gracefully if no image provided."""
    if not state.get("nondominant_palm_b64"):
        return {
            **state,
            "nondominant_palm_reading": None,
            "current_step": "nondominant_palm_skipped",
            "error": None
        }
    try:
        result = _call_claude_vision(
            state["nondominant_palm_b64"],
            PALM_ANALYSIS_PROMPT
        )
        return {
            **state,
            "nondominant_palm_reading": result,
            "current_step": "nondominant_palm_complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Non-dominant palm analysis failed: {str(e)}", "current_step": "error"}


# ─────────────────────────────────────────────
# NODE 3: Growth delta — Innate vs Earned (optional)
# ─────────────────────────────────────────────
def compute_growth_delta(state: SutraState) -> SutraState:
    """
    Compare both hands to narrate personal evolution.
    If only dominant hand available, generates a single-hand character insight instead.
    """
    try:
        dominant   = state.get("dominant_palm_reading") or {}
        nondominant = state.get("nondominant_palm_reading")

        if nondominant:
            # Full two-hand comparison
            prompt = GROWTH_DELTA_PROMPT.format(
                dominant=json.dumps(dominant, indent=2),
                nondominant=json.dumps(nondominant, indent=2)
            )
            system = "You are Sutradhar, a wise life guidance AI. Return only valid JSON."
        else:
            # Single-hand mode: derive character insight from dominant hand only
            prompt = f"""You are Sutradhar. Based on this palm reading of the dominant hand,
generate a character insight. Return ONLY valid JSON:
{{
  "evolution_summary": "2-3 sentences on what this person has built through their choices and experience",
  "grown_stronger": "The most prominent capacity visible in this hand",
  "still_emerging": "A latent potential not yet fully activated",
  "core_consistency": "The fundamental trait that anchors everything else",
  "encouragement": "One warm, specific sentence acknowledging their journey"
}}
Dominant hand reading: {json.dumps(dominant, indent=2)}"""
            system = "You are Sutradhar. Return only valid JSON."

        result = _call_claude_text(system, prompt)
        return {
            **state,
            "growth_delta": result,
            "current_step": "growth_delta_complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Growth delta failed: {str(e)}", "current_step": "error"}


# ─────────────────────────────────────────────
# NODE 4: Geocode + Ephemeris
# ─────────────────────────────────────────────
def calculate_life_season(state: SutraState) -> SutraState:
    """Calculate sidereal planetary positions and interpret the Life Season."""
    try:
        # Geocode city
        lat, lon = geocode_city(state.get("city_of_birth", "Mumbai"))

        # Get planetary positions
        positions = get_planetary_positions(
            date_str=state["date_of_birth"],
            time_str=state.get("time_of_birth"),
            lat=lat,
            lon=lon
        )

        # Ask Claude to interpret the season
        today = datetime.date.today().isoformat()
        prompt = LIFE_SEASON_PROMPT.format(
            positions=json.dumps(positions, indent=2),
            dob=state["date_of_birth"],
            time=state.get("time_of_birth", "unknown"),
            location=state.get("city_of_birth", "unknown"),
            today=today
        )

        season = _call_claude_text(
            "You are Sutradhar, a Vedic astrology interpreter. Return only valid JSON.",
            prompt
        )

        return {
            **state,
            "birth_lat": lat,
            "birth_lon": lon,
            "planetary_positions": positions,
            "life_season": season,
            "current_step": "life_season_complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Life season calculation failed: {str(e)}", "current_step": "error"}


# ─────────────────────────────────────────────
# NODE 5: Flow Triangle — Guna Calculator
# ─────────────────────────────────────────────
def calculate_guna_state(state: SutraState) -> SutraState:
    """
    Convert 3 sentiment scores into a Guna placement.
    Questions map to: [Energy/Vitality, Mental Clarity, Sense of Direction]
    Scoring: 1=low, 5=high
    Low energy → Tamas (Rest)
    High energy, low clarity → Rajas (Motion)
    High energy + high clarity → Sattva (Clarity)
    """
    scores = state.get("sentiment_scores", [3, 3, 3])
    s1, s2, s3 = scores[0], scores[1], scores[2]

    # Weighted scoring
    tamas_score = max(0, (6 - s1) * 20 + (6 - s2) * 10)     # Low energy dominates
    rajas_score = max(0, s1 * 15 + (6 - s2) * 15 + s3 * 10)  # High energy, varied clarity
    sattva_score = max(0, s1 * 10 + s2 * 20 + s3 * 15)        # All high = clarity

    # Normalise to 0-100
    total = tamas_score + rajas_score + sattva_score or 1
    guna_scores = {
        "rest": round(tamas_score / total * 100),
        "motion": round(rajas_score / total * 100),
        "clarity": round(sattva_score / total * 100),
    }

    # Determine dominant state — store as plain string, never as enum
    dominant = max(guna_scores, key=guna_scores.get)
    guna_plain_map = {
        "rest":    "Low Energy",
        "motion":  "High Drive",
        "clarity": "In the Zone",
    }

    return {
        **state,
        "guna_state": guna_plain_map[dominant],
        "guna_score": guna_scores,
        "current_step": "guna_complete",
        "error": None
    }


# ─────────────────────────────────────────────
# NODE 6: Synthesis — The Reading
# ─────────────────────────────────────────────
def synthesise_reading(state: SutraState) -> SutraState:
    """Unify palm + season + guna into the full Sandwich Method reading."""
    try:
        prompt = SYNTHESIS_PROMPT.format(
            dominant_palm=json.dumps(state.get("dominant_palm_reading", {}), indent=2),
            growth_delta=json.dumps(state.get("growth_delta", {}), indent=2),
            life_season=json.dumps(state.get("life_season", {}), indent=2),
            guna_state=state.get("guna_state", "High Drive"),
            guna_scores=json.dumps(state.get("guna_score", {}), indent=2)
        )

        result = _call_claude_text(
            "You are Sutradhar, a wise life guidance companion. Return only valid JSON.",
            prompt
        )

        return {
            **state,
            "reading_narrative": result,
            "current_step": "synthesis_complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Synthesis failed: {str(e)}", "current_step": "error"}


# ─────────────────────────────────────────────
# NODE 7: Antidote Card
# ─────────────────────────────────────────────
def generate_antidote(state: SutraState) -> SutraState:
    """Generate the personalised 3-tier Daily Antidote card."""
    try:
        season = state.get("life_season", {})
        palm = state.get("dominant_palm_reading", {})

        prompt = ANTIDOTE_PROMPT.format(
            guna_state=state.get("guna_state", "High Drive"),
            season_name=season.get("season_name", "Transition"),
            season_theme=season.get("primary_theme", "change and adaptation"),
            key_challenge=palm.get("key_challenge", "finding balance"),
            friction_level=season.get("current_friction_level", "medium")
        )

        result = _call_claude_text(
            "You are Sutradhar, a life guidance AI. Return only valid JSON.",
            prompt
        )

        return {
            **state,
            "antidote_card": result,
            "current_step": "complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Antidote generation failed: {str(e)}", "current_step": "error"}

# ─────────────────────────────────────────────
# NODE 8: Fortune Outlook — Tomorrow and Next Week
# ─────────────────────────────────────────────
def generate_fortune(state: SutraState) -> SutraState:
    """Generate personalised fortune outlook for tomorrow and next week."""
    try:
        season = state.get("life_season", {})
        palm   = state.get("dominant_palm_reading", {})
        guna_raw = state.get("guna_state", "High Drive")
        guna_str = guna_raw.value.split(".")[-1] if hasattr(guna_raw, "value") else str(guna_raw).split(".")[-1]

        prompt = FORTUNE_PROMPT.format(
            season_name=season.get("season_name", "Transition"),
            season_theme=season.get("primary_theme", "change and adaptation"),
            friction_level=season.get("current_friction_level", "medium"),
            opportunity_window=season.get("opportunity_window", ""),
            guna_state=guna_str,
            key_strength=palm.get("key_strength", "resilience"),
            key_challenge=palm.get("key_challenge", "finding balance"),
        )

        result = _call_claude_text(
            "You are Sutradhar, a life guidance AI. Return only valid JSON.",
            prompt
        )

        return {
            **state,
            "fortune_outlook": result,
            "current_step": "complete",
            "error": None
        }
    except Exception as e:
        return {**state, "error": f"Fortune generation failed: {str(e)}", "current_step": "error"}
