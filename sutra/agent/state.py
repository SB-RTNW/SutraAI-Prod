from typing import TypedDict, Optional, List
from enum import Enum


class GunaState(str, Enum):
    TAMAS = "Rest"       # Heavy, slow, inward
    RAJAS = "Motion"     # Active, driven, outward
    SATTVA = "Clarity"   # Balanced, clear, flowing


class SutraState(TypedDict):
    # --- Onboarding inputs ---
    dominant_palm_b64: Optional[str]        # Base64 encoded dominant hand image
    nondominant_palm_b64: Optional[str]     # Base64 encoded non-dominant hand image
    date_of_birth: Optional[str]            # YYYY-MM-DD
    time_of_birth: Optional[str]            # HH:MM (24h), optional
    city_of_birth: Optional[str]            # City name
    sentiment_scores: Optional[List[int]]   # [q1, q2, q3] each 1-5

    # --- Palm analysis outputs ---
    dominant_palm_reading: Optional[dict]   # Structured Kiro analysis
    nondominant_palm_reading: Optional[dict]
    growth_delta: Optional[str]             # Innate vs Earned narrative

    # --- Astrology outputs ---
    birth_lat: Optional[float]
    birth_lon: Optional[float]
    planetary_positions: Optional[dict]     # Raw ephemeris data
    life_season: Optional[dict]             # {name, duration, theme, description}

    # --- Flow Triangle ---
    guna_state: Optional[GunaState]
    guna_score: Optional[dict]              # {tamas, rajas, sattva} scores 0-100

    # --- Final synthesis ---
    reading_narrative: Optional[str]        # Sandwich method reading
    antidote_card: Optional[dict]           # {environment, body, behaviour}

    # --- Fortune outlook ---
    fortune_outlook: Optional[dict]     # {tomorrow, next_week}

    # --- Pipeline control ---
    current_step: Optional[str]
    error: Optional[str]
    image_quality_ok: Optional[bool]
