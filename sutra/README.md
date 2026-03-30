# 🧵 Sutra — The Global Life Navigator
### Prototype v1.0 | Investor Demo Build

> *"We don't just tell you what the stars are doing — we show you how to hold the rudder."*

---

## What This Demos

Sutra is an AI-driven life guidance platform that weaves together **Kiro Palmistry**, **Vedic Astrology**, and **real-time energy sensing** into a single, jargon-free reading. The prototype demonstrates the full "First Aha" moment: a user completes a 5-step onboarding and receives a personalised Life Season map, palm analysis, Flow Triangle placement, and a Daily Antidote card — all synthesised by the Sutradhar AI.

---

## Setup

```bash
# 1. Clone / download the project
cd sutra

# 2. Install dependencies
pip install -r requirements.txt

# 3. Add your Anthropic API key
cp .env.example .env
# Edit .env and add: ANTHROPIC_API_KEY=sk-ant-...

# 4. Run
streamlit run app.py
```

The app opens at `http://localhost:8501`

---

## Demo Script (for investor walkthrough)

**Step 1 — Welcome Screen**
> "This is Sutra. Think of it as a high-end wellness companion — like Calm or Headspace — but with the analytical depth of a personal astrologer, a palmist, and a psychologist, all in one."

**Step 2 — Hand Blueprint**
> Upload a photo of your dominant hand (or use a sample image). Then your non-dominant hand.
> "Most apps read one hand. Sutra reads both — comparing who you were born as with who you've become. That's the growth delta."

**Step 3 — Birth Timeline**
> Enter a date of birth, optional time, and city.
> "Sutra uses Swiss Ephemeris — the same engine professional astrologers use — to calculate your current life season. No generic horoscopes."

**Step 4 — Flow Triangle**
> Move the three sliders honestly.
> "Three questions. No quiz. Sutra places you on the Guna Meter — Rest, Motion, or Clarity — in real time."

**Step 5 — The Reading**
> Watch the pipeline run and the reading appear.
> "This is the 'First Aha' moment. Everything synthesised — palm, season, energy — into one coherent map. Plus a three-tier Daily Antidote: what to change in your space, your body, your behaviour. Today."

---

## Architecture

```
sutra/
├── app.py                  # Streamlit UI — 5-step onboarding + reading display
├── agent/
│   ├── graph.py            # LangGraph pipeline (7 nodes)
│   ├── nodes.py            # Node functions: palm analysis, season, guna, synthesis
│   ├── state.py            # SutraState TypedDict
│   └── prompts.py          # Kiro, Season, Synthesis, Antidote prompts
├── tools/
│   └── ephemeris.py        # Swiss Ephemeris wrapper + geocoding
├── config.py
├── requirements.txt
└── .env.example
```

**Agent Pipeline (LangGraph):**
`analyse_dominant_palm` → `analyse_nondominant_palm` → `compute_growth_delta` → `calculate_life_season` → `calculate_guna_state` → `synthesise_reading` → `generate_antidote`

**Models:** Claude claude-opus-4-6 (Vision + Text)
**Ephemeris:** Swiss Ephemeris via pyswisseph (falls back to realistic stub if not installed)
**Geocoding:** Geopy + Nominatim (no API key required)

---

## For Production (Phase 2)

- [ ] Install `pyswisseph` for real ephemeris calculations
- [ ] Replace stub geocoding with Google Maps API for global accuracy
- [ ] Add camera capture (webcam/mobile) in addition to file upload
- [ ] Add session persistence (user accounts, reading history)
- [ ] Port to Next.js frontend (FastAPI backend is already structured for this)
- [ ] Add the non-dominant hand visual diff UI
- [ ] Add Sattva Glow animation on reading completion
- [ ] Add push notifications for daily antidote reminders

---

## The Story

Sutra evolved from **The Palmist** — a Kiro-based palm reading demo showcased at AI conferences. The Palmist proved that:
1. Users trust AI-powered palmistry when delivered in a modern interface
2. The "aha" moment is immediate when the reading feels personal and specific
3. There is genuine appetite for ancient wisdom in a modern, jargon-free format

Sutra is The Palmist, grown up: three pillars of insight, one coherent life map.

---

*Built with LangGraph + Streamlit + Claude Vision | Anthropic API*
