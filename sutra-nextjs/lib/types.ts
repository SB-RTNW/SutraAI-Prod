export type GunaState = 'Low Energy' | 'High Drive' | 'In the Zone'

export interface PalmLine {
  quality: 'strong' | 'moderate' | 'faint' | 'absent'
  observation: string
  present?: boolean
}

export interface PalmReading {
  heart_line: PalmLine
  head_line: PalmLine
  life_line: PalmLine
  fate_line: PalmLine & { present: boolean }
  dominant_mounts: string[]
  mount_readings: Record<string, string>
  hand_shape: { type: string; meaning: string }
  texture: { type: string; meaning: string }
  overall_character: string
  key_strength: string
  key_challenge: string
  confidence: number
}

export interface GrowthDelta {
  evolution_summary: string
  grown_stronger: string
  still_emerging: string
  core_consistency: string
  encouragement: string
}

export interface LifeSeason {
  season_name: string
  season_icon: string
  duration_description: string
  primary_theme: string
  life_sectors_activated: string[]
  what_this_means: string
  current_friction_level: 'low' | 'medium' | 'high'
  friction_explanation: string
  opportunity_window: string
  navigation_tip: string
}

export interface ReadingNarrative {
  greeting: string
  observation: string
  caution: string
  actionable_reset: string
  closing_line: string
}

export interface AntidoteTier {
  action: string
  why: string
  time_required: string
}

export interface AntidoteCard {
  antidote_title: string
  environment: AntidoteTier
  body: AntidoteTier
  behaviour: AntidoteTier
  mantra: string
}

export interface FortuneDayOutlook {
  headline: string
  energy_forecast: 'low' | 'medium' | 'high'
  focus_area: string
  best_window: string
  watch_out: string
  fortune_score: number
}

export interface FortuneWeekOutlook {
  headline: string
  overall_tone: string
  peak_day: string
  sectors_active: string[]
  main_opportunity: string
  main_risk: string
  fortune_score: number
}

export interface FortuneMonthOutlook {
  headline: string
  overall_tone: string
  key_theme: string
  main_opportunity: string
  main_risk: string
  fortune_score: number
}

export interface FortuneYearOutlook {
  headline: string
  overall_tone: string
  major_shift: string
  peak_period: string
  main_opportunity: string
  fortune_score: number
}

export interface FortuneOutlook {
  tomorrow: FortuneDayOutlook
  next_week: FortuneWeekOutlook
  next_month: FortuneMonthOutlook
  next_year: FortuneYearOutlook
}

export interface SutraReading {
  dominantPalmReading: PalmReading
  nonDominantPalmReading?: PalmReading | null
  growthDelta: GrowthDelta
  lifeSeason: LifeSeason
  gunaState: GunaState
  gunaScore: { rest: number; motion: number; clarity: number }
  readingNarrative: ReadingNarrative
  antidoteCard: AntidoteCard
  fortuneOutlook?: FortuneOutlook
}

export interface OnboardingData {
  dominantPalmB64: string | null
  nonDominantPalmB64: string | null
  dob: string
  tob: string
  city: string
  sentimentScores: [number, number, number]
}

export type Step = 1 | 2 | 3 | 4 | 5
