"""
Sutra Demo Mode — Pre-loaded reading for investor pitches.
Provides a complete, compelling reading without requiring real palm images.
Toggle via SUTRA_DEMO_MODE=true in .env
"""

# ── Demo persona: "Alex Chen", 34, startup founder ────────────────────────────
DEMO_PERSONA = {
    "name": "Alex",
    "dob": "1990-03-15",
    "tob": "07:45",
    "city": "Singapore",
    "sentiment": [3, 4, 2],  # Medium energy, good clarity, low direction
}

DEMO_DOMINANT_PALM = {
    "heart_line": {
        "quality": "strong",
        "observation": "A deep, clearly etched line curving high toward the index finger — you lead with empathy and loyalty. Relationships are not peripheral to your life; they are the engine of it."
    },
    "head_line": {
        "quality": "strong",
        "observation": "Long and straight, extending across the full palm — you think in systems and frameworks. You can hold complex ideas without needing to simplify them prematurely."
    },
    "life_line": {
        "quality": "strong",
        "observation": "Wide arc, well-defined — high physical vitality with strong recovery capacity. There are two visible forks around mid-palm, suggesting major life redirections already navigated."
    },
    "fate_line": {
        "present": True,
        "quality": "moderate",
        "observation": "Present but not deeply etched — your path has been largely self-made rather than inherited. It strengthens noticeably in the upper palm, suggesting increasing clarity of direction ahead."
    },
    "dominant_mounts": ["Apollo", "Jupiter", "Mercury"],
    "mount_readings": {
        "Apollo": "A well-developed Apollo mount signals strong creative intelligence and a natural ability to synthesise ideas into something others find beautiful or compelling.",
        "Jupiter": "Jupiter prominence points to genuine leadership ambition — not ego-driven, but vision-driven. You want to build something that matters.",
        "Mercury": "Strong Mercury indicates exceptional communication ability. You can translate complex thinking into language that moves people."
    },
    "hand_shape": {
        "type": "Air",
        "meaning": "An Air hand — long fingers, defined lines, rectangular palm. The hallmark of a strategic, idea-driven mind that operates best when given autonomy and space to think."
    },
    "texture": {
        "type": "fine",
        "meaning": "Fine-textured skin indicates high sensitivity to environment and other people's energy — a gift for reading rooms and situations others miss."
    },
    "overall_character": "A builder with genuine emotional intelligence. You have the rare combination of systemic thinking and human warmth — you can architect complex things AND bring people with you. The tension in your hand is between the pace your mind moves and the patience required to let things develop at their own speed.",
    "key_strength": "The ability to hold paradox — you can simultaneously see the big picture and feel the human detail. This is unusually rare.",
    "key_challenge": "A tendency to internalise uncertainty rather than voice it — the head line's strength can become a trap when it convinces you to think your way through what actually needs to be felt.",
    "confidence": 0.87
}

DEMO_NONDOMINANT_PALM = {
    "heart_line": {
        "quality": "moderate",
        "observation": "More guarded in the innate hand — you were born with emotional caution as a protective mechanism. The dominant hand's openness is earned, not given."
    },
    "head_line": {
        "quality": "strong",
        "observation": "The intellectual capacity was always there — strong from birth. The difference is in application: the innate hand shows more internal focus, the dominant hand more external reach."
    },
    "life_line": {
        "quality": "moderate",
        "observation": "Slightly thinner in the innate hand — your vitality has genuinely increased through the choices you've made, the environments you've built for yourself."
    },
    "fate_line": {
        "present": False,
        "quality": "absent",
        "observation": "No fate line in the innate hand — you were born into ambiguity of path. Everything directional has been consciously carved."
    },
    "dominant_mounts": ["Moon", "Mercury"],
    "mount_readings": {
        "Moon": "Strong Moon in the innate hand — you were born imaginative and introspective. A rich inner life that you've learned to channel outward.",
        "Mercury": "Communication was innate — but the innate hand shows it was used more for self-expression than influence. The shift to leadership communication is developed, not natural."
    },
    "hand_shape": {"type": "Air", "meaning": "Same hand shape — the core intelligence architecture is consistent."},
    "texture": {"type": "fine", "meaning": "Consistent sensitivity throughout — this has always been part of how you process the world."},
    "overall_character": "Born introspective, imaginative, and analytically gifted — but without clear external direction. The dominant hand shows what years of deliberate development look like.",
    "key_strength": "Deep imagination — the foundation of everything creative and visionary you've built.",
    "key_challenge": "A born tendency toward self-sufficiency that can shade into isolation under pressure.",
    "confidence": 0.82
}

DEMO_GROWTH_DELTA = {
    "evolution_summary": "You were born with a rich inner world and the raw material of intelligence, but without external direction. What you've built is the bridge outward — from private thinker to public builder, from emotional caution to earned openness. This is not a small journey.",
    "grown_stronger": "Your capacity for leadership and influence. What was once a quiet internal voice is now a clear external presence — you've learned to let your thinking move through you into the world.",
    "still_emerging": "Full creative freedom. There's an Apollo-level creative force in your innate hand that hasn't yet been fully expressed — still constrained by pragmatism and the weight of responsibility.",
    "core_consistency": "The analytical mind. Whether you were 22 or 34, you have always been someone who needs to understand why before you can move. This is your anchor.",
    "encouragement": "The emotional openness in your dominant hand is real — you built it. That's not something most people manage, and it's the thing that makes everything else you do land differently."
}

DEMO_LIFE_SEASON = {
    "season_name": "The Threshold Window",
    "season_icon": "🚪",
    "duration_description": "approximately 7 more months — until late October",
    "primary_theme": "A rare convergence of inner readiness and outer opportunity — but the window requires active engagement, not passive waiting.",
    "life_sectors_activated": ["Career", "Creativity", "Relationships"],
    "what_this_means": "Jupiter has moved into a direct relationship with your natal Sun, which happens roughly every 12 years. This is not metaphor — it's the planetary equivalent of a tailwind. Doors that were structurally closed are structurally open right now. The friction you've felt in career and creative direction over the past two years is genuinely lifting. At the same time, Saturn is asking for accountability — this isn't a free pass, it's a test of readiness. The question the season is asking: are you willing to claim what you've been preparing for?",
    "current_friction_level": "medium",
    "friction_explanation": "Saturn's transit is creating a pressure to finalise and commit — the friction comes not from external resistance but from your own unresolved ambivalence about scale and visibility.",
    "opportunity_window": "A specific career or creative move that you've been circling for 12-18 months is now structurally supported. The window is real and time-bounded — not permanent.",
    "navigation_tip": "Stop optimising and start declaring. The bottleneck right now is not readiness — it's the decision to be seen at full scale."
}

DEMO_GUNA_SCORES = {"rest": 28, "motion": 42, "clarity": 30}
DEMO_GUNA_STATE = "Motion"

DEMO_READING_NARRATIVE = {
    "greeting": "Alex — there's a lot happening in your reading, and most of it is good news.",
    "observation": "You're in Motion — high drive, active externally — but sitting inside a season that's asking for more than activity. Your palm shows a mind built for synthesis and a heart that's learned to be open, and your current planetary window is the most structurally supportive you've had in years. The three systems are pointing at the same thing: this is a moment of genuine forward movement, not more preparation.",
    "caution": "The fog isn't in the season — the season is clear. The fog is internal: your head line's strength is currently working against you, generating more analysis where a decision is needed. There's a storm you're waiting to pass that has already passed.",
    "actionable_reset": "This week, name the one move you've been circling. Not to anyone else — just to yourself, in writing. 'I am going to [specific thing] by [specific date].' The Threshold Window doesn't require perfect conditions. It requires a declaration.",
    "closing_line": "You've already done the hard part of becoming who you needed to be — the work now is letting that be visible."
}

DEMO_ANTIDOTE = {
    "antidote_title": "The Threshold Protocol",
    "environment": {
        "action": "Clear your primary workspace of anything unfinished or aspirational that has been sitting there longer than 3 months. Move it out of your line of sight — box it, store it, release it. Your physical field should reflect where you're going, not where you've been stuck.",
        "why": "In Motion state, visual clutter of unresolved past work creates a subtle drag that keeps the nervous system half-in, half-out.",
        "time_required": "20 minutes"
    },
    "body": {
        "action": "First thing tomorrow: before your phone, before coffee — drink a full glass of warm water and stand outside for 4 minutes with no input. Let your body register the day before your mind does.",
        "why": "Rajas-dominant states burn fast. This single practice creates a 4-minute gap between sleeping and reacting that over time rebuilds the capacity for deliberate response.",
        "time_required": "5 minutes, on waking"
    },
    "behaviour": {
        "action": "Write one sentence today: 'The move I have been circling is _______ and I will make it by _______.' Put a date on it. Show it to no one. The act of naming creates the energetic commitment — the announcement can come later.",
        "why": "Your key challenge from the palm reading is internalising uncertainty rather than naming it. This micro-practice converts ambiguity into direction without requiring external accountability before you're ready.",
        "time_required": "3 minutes"
    },
    "mantra": "Ready enough. Decided. Moving."
}



DEMO_FORTUNE = {
    "tomorrow": {
        "headline": "A door opens if you reach for it",
        "energy_forecast": "high",
        "focus_area": "Career",
        "best_window": "morning",
        "watch_out": "A tendency to over-prepare when a simple yes is all that is needed",
        "fortune_score": 8
    },
    "next_week": {
        "headline": "The tide turns in your favour",
        "overall_tone": "Expansive",
        "peak_day": "Wednesday",
        "sectors_active": ["Career", "Creativity", "Relationships"],
        "main_opportunity": "A conversation or introduction that has been pending becomes possible — initiate it before Thursday",
        "main_risk": "Overcommitting to too many directions at once and diluting the one that matters most",
        "fortune_score": 7
    }
}

def get_demo_state() -> dict:
    """Return a complete pre-computed SutraState for demo mode."""
    return {
        "dominant_palm_b64": None,
        "nondominant_palm_b64": None,
        "date_of_birth": DEMO_PERSONA["dob"],
        "time_of_birth": DEMO_PERSONA["tob"],
        "city_of_birth": DEMO_PERSONA["city"],
        "sentiment_scores": DEMO_PERSONA["sentiment"],
        "dominant_palm_reading": DEMO_DOMINANT_PALM,
        "nondominant_palm_reading": DEMO_NONDOMINANT_PALM,
        "growth_delta": DEMO_GROWTH_DELTA,
        "birth_lat": 1.3521,
        "birth_lon": 103.8198,
        "planetary_positions": {"source": "Swiss Ephemeris", "ayanamsa": "Lahiri"},
        "life_season": DEMO_LIFE_SEASON,
        "guna_state": "High Drive",  # plain string, no enum
        "guna_score": DEMO_GUNA_SCORES,
        "reading_narrative": DEMO_READING_NARRATIVE,
        "antidote_card": DEMO_ANTIDOTE,
        "fortune_outlook": DEMO_FORTUNE,
        "current_step": "complete",
        "error": None,
        "image_quality_ok": True,
    }
