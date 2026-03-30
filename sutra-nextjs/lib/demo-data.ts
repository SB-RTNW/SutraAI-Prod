import { SutraReading } from './types'

export const DEMO_READING: SutraReading = {
  dominantPalmReading: {
    heart_line: { quality: 'strong', observation: 'A deep, clearly etched line curving high toward the index finger — you lead with empathy and loyalty. Relationships are not peripheral to your life; they are the engine of it.' },
    head_line: { quality: 'strong', observation: 'Long and straight, extending across the full palm — you think in systems and frameworks. You can hold complex ideas without needing to simplify them prematurely.' },
    life_line: { quality: 'strong', observation: 'Wide arc, well-defined — high physical vitality with strong recovery capacity. Two visible forks around mid-palm suggest major life redirections already navigated.' },
    fate_line: { present: true, quality: 'moderate', observation: 'Present but not deeply etched — your path has been largely self-made. It strengthens in the upper palm, suggesting increasing clarity of direction ahead.' },
    dominant_mounts: ['Apollo', 'Jupiter', 'Mercury'],
    mount_readings: {
      Apollo: 'Strong creative intelligence and a natural ability to synthesise ideas into something others find compelling.',
      Jupiter: 'Genuine leadership ambition — vision-driven, not ego-driven. You want to build something that matters.',
      Mercury: 'Exceptional communication ability. You translate complex thinking into language that moves people.'
    },
    hand_shape: { type: 'Air', meaning: 'Long fingers, defined lines, rectangular palm — the hallmark of a strategic, idea-driven mind that operates best with autonomy and space to think.' },
    texture: { type: 'fine', meaning: 'High sensitivity to environment and others energy — a gift for reading rooms and situations others miss.' },
    overall_character: 'A builder with genuine emotional intelligence. The rare combination of systemic thinking and human warmth — you can architect complex things AND bring people with you.',
    key_strength: 'The ability to hold paradox — seeing the big picture while feeling the human detail. Unusually rare.',
    key_challenge: 'A tendency to internalise uncertainty rather than voice it. The head line\'s strength can become a trap when it convinces you to think your way through what needs to be felt.',
    confidence: 0.87
  },
  nonDominantPalmReading: {
    heart_line: { quality: 'moderate', observation: 'More guarded in the innate hand — you were born with emotional caution as a protective mechanism. The dominant hand\'s openness is earned, not given.' },
    head_line: { quality: 'strong', observation: 'The intellectual capacity was always there. The difference is in application: the innate hand shows more internal focus, the dominant hand more external reach.' },
    life_line: { quality: 'moderate', observation: 'Slightly thinner in the innate hand — your vitality has genuinely increased through the choices you\'ve made and the environments you\'ve built.' },
    fate_line: { present: false, quality: 'absent', observation: 'No fate line in the innate hand — you were born into ambiguity of path. Everything directional has been consciously carved.' },
    dominant_mounts: ['Moon', 'Mercury'],
    mount_readings: {
      Moon: 'You were born imaginative and introspective. A rich inner life that you\'ve learned to channel outward.',
      Mercury: 'Communication was innate — but the innate hand shows it was used more for self-expression than influence.'
    },
    hand_shape: { type: 'Air', meaning: 'Same hand shape — the core intelligence architecture is consistent.' },
    texture: { type: 'fine', meaning: 'Consistent sensitivity throughout — this has always been part of how you process the world.' },
    overall_character: 'Born introspective, imaginative, and analytically gifted — but without clear external direction. The dominant hand shows what years of deliberate development look like.',
    key_strength: 'Deep imagination — the foundation of everything creative and visionary you\'ve built.',
    key_challenge: 'A born tendency toward self-sufficiency that can shade into isolation under pressure.',
    confidence: 0.82
  },
  growthDelta: {
    evolution_summary: 'You were born with a rich inner world and the raw material of intelligence, but without external direction. What you\'ve built is the bridge outward — from private thinker to public builder, from emotional caution to earned openness.',
    grown_stronger: 'Your capacity for leadership and influence. What was once a quiet internal voice is now a clear external presence.',
    still_emerging: 'Full creative freedom. An Apollo-level creative force in your innate hand hasn\'t yet been fully expressed — still constrained by pragmatism.',
    core_consistency: 'The analytical mind. Whether you were 22 or 34, you have always needed to understand why before you can move.',
    encouragement: 'The emotional openness in your dominant hand is real — you built it. That\'s not something most people manage.'
  },
  lifeSeason: {
    season_name: 'The Threshold Window',
    season_icon: '🚪',
    duration_description: 'approximately 7 more months',
    primary_theme: 'A rare convergence of inner readiness and outer opportunity — the window requires active engagement, not passive waiting.',
    life_sectors_activated: ['Career', 'Creativity', 'Relationships'],
    what_this_means: 'Jupiter has moved into a direct relationship with your natal Sun — the planetary equivalent of a tailwind. Doors that were structurally closed are structurally open right now. The friction you\'ve felt in career and creative direction over the past two years is genuinely lifting. Saturn is asking for accountability — this isn\'t a free pass, it\'s a test of readiness.',
    current_friction_level: 'medium',
    friction_explanation: 'Saturn\'s transit creates pressure to finalise and commit. The friction comes not from external resistance but from your own unresolved ambivalence about scale and visibility.',
    opportunity_window: 'A specific career or creative move you\'ve been circling for 12-18 months is now structurally supported. The window is real and time-bounded.',
    navigation_tip: 'Stop optimising and start declaring. The bottleneck right now is not readiness — it\'s the decision to be seen at full scale.'
  },
  gunaState: 'High Drive',
  gunaScore: { rest: 28, motion: 42, clarity: 30 },
  readingNarrative: {
    greeting: 'There\'s a lot happening in your reading, and most of it is good news.',
    observation: 'You\'re in Motion — high drive, active externally — but sitting inside a season that\'s asking for more than activity. Your palm shows a mind built for synthesis and a heart that\'s learned to be open, and your current planetary window is the most structurally supportive you\'ve had in years.',
    caution: 'The fog isn\'t in the season — the season is clear. The fog is internal: your head line\'s strength is currently working against you, generating more analysis where a decision is needed. There\'s a storm you\'re waiting to pass that has already passed.',
    actionable_reset: 'This week, name the one move you\'ve been circling. Not to anyone else — just to yourself, in writing. The Threshold Window doesn\'t require perfect conditions. It requires a declaration.',
    closing_line: 'You\'ve already done the hard part of becoming who you needed to be — the work now is letting that be visible.'
  },
  antidoteCard: {
    antidote_title: 'The Threshold Protocol',
    environment: {
      action: 'Clear your primary workspace of anything unfinished that has been sitting there longer than 3 months. Move it out of your line of sight — box it, store it, release it.',
      why: 'In Motion state, visual clutter of unresolved past work creates a subtle drag that keeps the nervous system half-in, half-out.',
      time_required: '20 minutes'
    },
    body: {
      action: 'First thing tomorrow: before your phone, before coffee — drink a full glass of warm water and stand outside for 4 minutes with no input.',
      why: 'Rajas-dominant states burn fast. This 4-minute gap between sleeping and reacting rebuilds the capacity for deliberate response.',
      time_required: '5 minutes, on waking'
    },
    behaviour: {
      action: 'Write one sentence today: "The move I have been circling is _____ and I will make it by _____." Put a date on it. Show it to no one.',
      why: 'Your key challenge is internalising uncertainty rather than naming it. This converts ambiguity into direction without requiring external accountability.',
      time_required: '3 minutes'
    },
    mantra: 'Ready enough. Decided. Moving.'
  },
  fortuneOutlook: {
    tomorrow: {
      headline: 'One clear move changes everything today',
      energy_forecast: 'high',
      focus_area: 'Career',
      best_window: 'morning',
      watch_out: 'Overthinking a decision that is already made in your gut',
      fortune_score: 8
    },
    next_week: {
      headline: 'The week your intention becomes visible',
      overall_tone: 'Decisive',
      peak_day: 'Wednesday',
      sectors_active: ['Career', 'Creativity', 'Relationships'],
      main_opportunity: 'A conversation you have been delaying will open a door — initiate it before Thursday',
      main_risk: 'Spreading energy across too many threads instead of the one that matters most',
      fortune_score: 8
    },
    next_month: {
      headline: 'A month of structural momentum and earned gains',
      overall_tone: 'Expansive',
      key_theme: 'Threshold crossing',
      main_opportunity: 'A creative or professional project reaches the point of external recognition — let it be seen',
      main_risk: 'Undervaluing your contribution just as others are beginning to see it clearly',
      fortune_score: 9
    },
    next_year: {
      headline: 'The year the vision becomes the reality',
      overall_tone: 'Transformative',
      major_shift: 'A shift from building in private to leading in public — your sphere of influence expands significantly',
      peak_period: 'Q2 (April–June)',
      main_opportunity: 'The most structurally supported window in years for a move you have been preparing for without fully knowing it',
      fortune_score: 9
    }
  }
}
