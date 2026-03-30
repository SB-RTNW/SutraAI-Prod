import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(request: NextRequest) {
  try {
    const { message, reading, history } = await request.json()

    const n = reading?.readingNarrative || {}
    const s = reading?.lifeSeason || {}
    const p = reading?.dominantPalmReading || {}
    const a = reading?.antidoteCard || {}

    const system = `You are Sutradhar, a wise and warm life guidance companion within the Sutra app.
You have completed a full life reading for this person and they want to continue the conversation.

Their reading context:
LIFE SEASON: ${s.season_name} — ${s.primary_theme}
WHAT THIS MEANS: ${s.what_this_means}
OPPORTUNITY: ${s.opportunity_window}
FRICTION: ${s.current_friction_level}

PALM READING:
Hand type: ${p.hand_shape?.type}
Character: ${p.overall_character}
Key strength: ${p.key_strength}
Key challenge: ${p.key_challenge}

ENERGY STATE: ${reading.gunaState}

READING GIVEN:
Observation: ${n.observation}
Caution: ${n.caution}
Reset: ${n.actionable_reset}

DAILY ANTIDOTE: ${a.antidote_title}

Response guidelines:
Respond as a trusted advisor who knows this person through their reading.
Ground every response in the actual reading data above.
Use the Sandwich Method for advice: what you observe, what to be careful of, then a specific action.
Be specific and practical rather than generic.
Keep responses to 3 to 5 sentences unless a question genuinely requires more depth.
Never use Sanskrit jargon.
Write in warm, flowing prose rather than bullet points.
Speak directly and with genuine care.`

    const messages = [
      ...history.map((m: {role: string; content: string}) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user' as const, content: message },
    ]

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 600,
      system,
      messages,
    })

    return NextResponse.json({ reply: (response.content[0] as { text: string }).text })
  } catch (error) {
    return NextResponse.json({ error: 'Chat failed' }, { status: 500 })
  }
}
