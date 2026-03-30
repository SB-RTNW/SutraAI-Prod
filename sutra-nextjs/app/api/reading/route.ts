import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const MODEL = 'claude-sonnet-4-6'

// ── Prompts (mirrors Python agent/prompts.py) ─────────────────────────────────

const PALM_ANALYSIS_PROMPT = `You are Sutradhar, a life guidance AI trained in the palmistry system of Cheiro (Count Louis Hamon).
Analyse the palm image and return ONLY valid JSON:
{
  "heart_line": {"quality": "strong|moderate|faint", "observation": "plain English"},
  "head_line": {"quality": "strong|moderate|faint", "observation": "plain English"},
  "life_line": {"quality": "strong|moderate|faint", "observation": "plain English"},
  "fate_line": {"present": true/false, "quality": "strong|moderate|faint|absent", "observation": "plain English"},
  "dominant_mounts": ["Mount1", "Mount2"],
  "mount_readings": {"MountName": "what this reveals"},
  "hand_shape": {"type": "Earth|Air|Fire|Water", "meaning": "plain English"},
  "texture": {"type": "fine|medium|coarse", "meaning": "plain English"},
  "overall_character": "2-3 sentence summary",
  "key_strength": "single most prominent strength",
  "key_challenge": "single most prominent challenge",
  "confidence": 0.0
}
Rules: No Sanskrit jargon. Focus on character and potential. Warm, constructive tone.`

const LIFE_SEASON_PROMPT = (positions: string, dob: string, time: string, location: string, today: string) => `
You are Sutradhar, translating planetary movements into plain English Life Seasons.
Planetary positions (sidereal/Vedic): ${positions}
Birth: DOB ${dob}, Time ${time}, Location ${location}. Today: ${today}
Return ONLY valid JSON:
{
  "season_name": "Plain English name",
  "season_icon": "single emoji",
  "duration_description": "approximate timeframe",
  "primary_theme": "one sentence",
  "life_sectors_activated": ["Career", "Relationships", etc],
  "what_this_means": "3-4 sentences plain English",
  "current_friction_level": "low|medium|high",
  "friction_explanation": "why friction is at this level",
  "opportunity_window": "specific opportunity available now",
  "navigation_tip": "single most important action or non-action"
}
Rules: No Sanskrit. Use weather metaphors. Frame as navigable — user is always the pilot.`

const SYNTHESIS_PROMPT = (dominant: string, growthDelta: string, lifeSeason: string, gunaState: string, gunaScores: string) => `
You are Sutradhar — a wise, warm life navigation companion.
HAND BLUEPRINT: ${dominant}
GROWTH STORY: ${growthDelta}
LIFE SEASON: ${lifeSeason}
FLOW STATE: ${gunaState} — ${gunaScores}
Synthesise using the SANDWICH METHOD. Return ONLY valid JSON:
{
  "greeting": "warm personal opening (1 sentence)",
  "observation": "2-3 sentences: unified picture weaving all three pillars",
  "caution": "1-2 sentences: ONE specific friction point",
  "actionable_reset": "2-3 sentences: specific, concrete, doable today or this week",
  "closing_line": "one sentence of genuine encouragement specific to their reading"
}
Rules: Write as if you know this person. No jargon. Warm, direct, intelligent.`

const ANTIDOTE_PROMPT = (gunaState: string, seasonName: string, seasonTheme: string, keyChallenge: string, frictionLevel: string) => `
You are Sutradhar. Generate a personalised Daily Antidote.
Guna: ${gunaState} | Season: ${seasonName} — ${seasonTheme} | Challenge: ${keyChallenge} | Friction: ${frictionLevel}
Return ONLY valid JSON:
{
  "antidote_title": "poetic 3-4 word title",
  "environment": {"action": "specific Vastu change", "why": "one sentence", "time_required": "duration"},
  "body": {"action": "specific Ayurvedic action", "why": "one sentence", "time_required": "duration"},
  "behaviour": {"action": "specific micro-habit", "why": "one sentence", "time_required": "duration"},
  "mantra": "max 8 words, modern, non-religious affirmation"
}
Rules: All actions SPECIFIC. Tamas→energising. Rajas→grounding. Sattva→sustaining.`

// ── Helpers ───────────────────────────────────────────────────────────────────

function parseJSON(text: string): Record<string, unknown> {
  const clean = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
  return JSON.parse(clean)
}

async function callVision(imageB64: string, prompt: string) {
  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: 1500,
    system: prompt,
    messages: [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: imageB64 } },
        { type: 'text', text: 'Analyse this palm image and return your JSON response.' }
      ]
    }]
  })
  return parseJSON((msg.content[0] as { text: string }).text)
}

async function callText(prompt: string, userContent: string) {
  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: 1500,
    system: prompt,
    messages: [{ role: 'user', content: userContent }]
  })
  return parseJSON((msg.content[0] as { text: string }).text)
}

// Simple sidereal stub (upgrade with ephemeris service for production)
function getEphemerisStub(dob: string) {
  const signs = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo',
                 'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']
  const seed = dob.split('-').reduce((a, b) => a + parseInt(b), 0)
  const planets = ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn']
  const natal: Record<string, unknown> = {}
  const transits: Record<string, unknown> = {}
  planets.forEach((p, i) => {
    natal[p] = { sign: signs[(seed + i * 37) % 12], degree: ((seed * i * 7.3) % 30).toFixed(1) }
    transits[p] = { sign: signs[(seed + i * 17 + new Date().getMonth()) % 12], degree: ((seed * i * 3.1) % 30).toFixed(1) }
  })
  return { natal, transits, ayanamsa: 'Lahiri (Vedic/Sidereal)', source: 'Ephemeris stub' }
}

function calcGuna(scores: number[]) {
  const [s1, s2, s3] = scores
  const tamas = Math.max(0, (6 - s1) * 20 + (6 - s2) * 10)
  const rajas = Math.max(0, s1 * 15 + (6 - s2) * 15 + s3 * 10)
  const sattva = Math.max(0, s1 * 10 + s2 * 20 + s3 * 15)
  const total = tamas + rajas + sattva || 1
  const result = {
    rest: Math.round(tamas / total * 100),
    motion: Math.round(rajas / total * 100),
    clarity: Math.round(sattva / total * 100),
  }
  const dominant = Object.entries(result).sort((a, b) => b[1] - a[1])[0][0]
  const labels: Record<string, string> = { rest: 'Rest', motion: 'Motion', clarity: 'Clarity' }
  return { scores: result, state: labels[dominant] }
}

// ── API Route Handler ─────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { dominantPalmB64, nonDominantPalmB64, dob, tob, city, sentimentScores } = body

    const today = new Date().toISOString().split('T')[0]

    // Step 1: Analyse dominant palm
    const dominantPalm = await callVision(dominantPalmB64, PALM_ANALYSIS_PROMPT)

    // Step 2: Analyse non-dominant palm (optional)
    let nonDominantPalm = null
    if (nonDominantPalmB64) {
      nonDominantPalm = await callVision(nonDominantPalmB64, PALM_ANALYSIS_PROMPT)
    }

    // Step 3: Growth delta (works with single hand too)
    let growthDeltaPrompt
    if (nonDominantPalm) {
      growthDeltaPrompt = `You are Sutradhar. Compare these two palm readings and return ONLY valid JSON:
      {
        "evolution_summary": "2-3 sentences on their journey from innate to earned self",
        "grown_stronger": "what capacity has visibly developed",
        "still_emerging": "what innate gift is not yet fully activated",
        "core_consistency": "what fundamental trait has remained constant",
        "encouragement": "one warm, specific sentence of recognition"
      }
      Dominant hand (earned self): ${JSON.stringify(dominantPalm)}
      Non-dominant hand (innate self): ${JSON.stringify(nonDominantPalm)}`
    } else {
      growthDeltaPrompt = `You are Sutradhar. Based on this dominant hand palm reading, generate a character insight. Return ONLY valid JSON:
      {
        "evolution_summary": "2-3 sentences on what this person has built through their choices",
        "grown_stronger": "the most prominent capacity visible in this hand",
        "still_emerging": "a latent potential not yet fully activated",
        "core_consistency": "the fundamental trait that anchors everything else",
        "encouragement": "one warm, specific sentence acknowledging their journey"
      }
      Dominant hand: ${JSON.stringify(dominantPalm)}`
    }

    const growthDelta = await callText(
      'You are Sutradhar. Return only valid JSON.',
      growthDeltaPrompt
    )

    // Step 4: Life season
    const positions = getEphemerisStub(dob)
    const seasonPrompt = LIFE_SEASON_PROMPT(
      JSON.stringify(positions), dob, tob || 'unknown', city || 'unknown', today
    )
    const lifeSeason = await callText(
      'You are Sutradhar, a Vedic astrology interpreter. Return only valid JSON.',
      seasonPrompt
    )

    // Step 5: Guna state
    const guna = calcGuna(sentimentScores || [3, 3, 3])

    // Step 6: Synthesis
    const synthesisPrompt = SYNTHESIS_PROMPT(
      JSON.stringify(dominantPalm),
      JSON.stringify(growthDelta),
      JSON.stringify(lifeSeason),
      guna.state,
      JSON.stringify(guna.scores)
    )
    const readingNarrative = await callText(
      'You are Sutradhar. Return only valid JSON.',
      synthesisPrompt
    )

    // Step 7: Antidote
    const season = lifeSeason as Record<string, string>
    const palm = dominantPalm as Record<string, string>
    const antidotePrompt = ANTIDOTE_PROMPT(
      guna.state,
      season.season_name || 'Transition',
      season.primary_theme || 'change',
      palm.key_challenge || 'finding balance',
      season.current_friction_level || 'medium'
    )
    const antidoteCard = await callText(
      'You are Sutradhar. Return only valid JSON.',
      antidotePrompt
    )

    // Step 8: Fortune outlook
    const fortunePrompt = `You are Sutradhar. Generate a personalised Fortune Outlook across four time horizons.
Life Season: ${(lifeSeason as Record<string,string>).season_name} - ${(lifeSeason as Record<string,string>).primary_theme}
Friction: ${(lifeSeason as Record<string,string>).current_friction_level}
Opportunity: ${(lifeSeason as Record<string,string>).opportunity_window}
Energy state: ${guna.state}
Key strength: ${(dominantPalm as Record<string,string>).key_strength}
Key challenge: ${(dominantPalm as Record<string,string>).key_challenge}

Return ONLY valid JSON:
{
  "tomorrow": {
    "headline": "vivid 6-8 word headline for tomorrow",
    "energy_forecast": "low|medium|high",
    "focus_area": "single life area (Career|Relationships|Health|Creativity|Finances|Rest)",
    "best_window": "morning|afternoon|evening",
    "watch_out": "one specific thing to be careful of tomorrow",
    "fortune_score": 1-10
  },
  "next_week": {
    "headline": "vivid 6-8 word headline for the week",
    "overall_tone": "single word describing week energy",
    "peak_day": "Monday through Sunday",
    "sectors_active": ["2-3 life areas most activated"],
    "main_opportunity": "the single most significant opportunity this week",
    "main_risk": "the single most significant risk to navigate",
    "fortune_score": 1-10
  },
  "next_month": {
    "headline": "vivid 6-8 word headline for the month",
    "overall_tone": "single word describing month energy",
    "key_theme": "the dominant theme shaping this month",
    "main_opportunity": "the single most significant opportunity this month",
    "main_risk": "the single most significant risk to navigate this month",
    "fortune_score": 1-10
  },
  "next_year": {
    "headline": "vivid 6-8 word headline for the year ahead",
    "overall_tone": "single word describing year energy",
    "major_shift": "the single most significant transformation or turning point in the year ahead",
    "peak_period": "the season or quarter of greatest momentum (e.g. Q2, Autumn, March-May)",
    "main_opportunity": "the defining opportunity of the year",
    "fortune_score": 1-10
  }
}
Rules: Be specific. No generic horoscope language. Ground in the reading data. Each horizon should feel distinct and build on the previous.`

    const fortuneOutlook = await callText(
      'You are Sutradhar. Return only valid JSON.',
      fortunePrompt
    )

    return NextResponse.json({
      dominantPalmReading: dominantPalm,
      nonDominantPalmReading: nonDominantPalm,
      growthDelta,
      lifeSeason,
      gunaState: guna.state,
      gunaScore: guna.scores,
      readingNarrative,
      antidoteCard,
      fortuneOutlook,
    })

  } catch (error) {
    console.error('Sutradhar pipeline error:', error)
    return NextResponse.json(
      { error: 'Reading generation failed. Please try again.' },
      { status: 500 }
    )
  }
}
