'use client'
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession, signOut } from 'next-auth/react'
import {
  StepDots, SutradharMsg, SectionLabel,
  FadeUp, GunaBar, ReadingPanel, AntidoteTierCard, PalmLineRow,
  SeasonBadge, FrictionPill, SutraSpinner, UploadZone, CityPicker,
} from '@/components/ui'
import { SutraReading, OnboardingData, Step } from '@/lib/types'
import { DEMO_READING } from '@/lib/demo-data'

// ── Auth Gate ─────────────────────────────────────────────────────────────────

function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()

  // In development, skip auth so you can test without Google OAuth
  if (process.env.NODE_ENV === 'development') {
    return <>{children}</>
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#112240] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-2 border-[rgba(0,180,216,0.2)] border-t-[#4A7CF5] rounded-full animate-spin mx-auto" />
          <p className="font-serif text-white/40 italic text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-[#112240] flex flex-col items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm text-center"
        >
          <h1 className="font-serif text-5xl font-light text-white tracking-[0.2em] mb-2">🧵 SUTRA</h1>
          <p className="text-[#4A7CF5] text-[10px] tracking-[0.35em] uppercase mb-8">The Global Life Navigator</p>
          <div className="w-10 h-px bg-gradient-to-r from-transparent via-teal to-transparent mx-auto mb-10" />

          <p className="font-serif text-white/60 text-base italic leading-relaxed mb-8">
            Read your hand. Read the stars. Check your energy.
          </p>

          <a
            href="/auth/signin"
            className="flex items-center justify-center gap-3 w-full bg-[#112240] text-navy
                       font-semibold py-4 px-6 rounded-xl text-sm tracking-wide
                       hover:bg-[#112240]/90 transition-all active:scale-95"
          >
            <GoogleIcon />
            Continue with Google
          </a>

          <div className="flex justify-around mt-10">
            {[['✋','Read Your Hand'],['🌿','Read the Stars'],['⚡','Check Your Energy']].map(([icon, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl mb-1">{icon}</div>
                <p className="text-white/25 text-[10px] leading-tight max-w-[56px]">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  }

  return <>{children}</>
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
      <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  )
}

// ── Guna helpers ──────────────────────────────────────────────────────────────

function calcGunaPreview(scores: [number, number, number]) {
  const [s1, s2, s3] = scores
  const tamas = Math.max(0, (6 - s1) * 20 + (6 - s2) * 10)
  const rajas  = Math.max(0, s1 * 15 + (6 - s2) * 15 + s3 * 10)
  const sattva = Math.max(0, s1 * 10 + s2 * 20 + s3 * 15)
  const total  = tamas + rajas + sattva || 1
  return {
    rest:    Math.round(tamas  / total * 100),
    motion:  Math.round(rajas  / total * 100),
    clarity: Math.round(sattva / total * 100),
  }
}

// ── Step 1: Welcome ───────────────────────────────────────────────────────────

function StepWelcome({ onNext, onDemo, userName }: { onNext: () => void; onDemo: () => void; userName?: string }) {
  return (
    <FadeUp>
      <SutradharMsg>
        {userName ? `Welcome back, ${userName.split(' ')[0]}.` : 'Welcome.'} I am Sutradhar — your life navigation companion.
        In the next few minutes I will read your palm, map your current life season,
        and tune into your energy — then weave all three into a single, clear map of where you are and how to move forward.
      </SutradharMsg>

      <div className="bg-[#112240] border border-[rgba(0,180,216,0.2)] rounded-2xl p-5 mb-5">
        <SectionLabel>What Sutra reads</SectionLabel>
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[
            { icon: '✋', title: 'Read Your Hand',    sub: 'Your strengths and character' },
            { icon: '🌿', title: 'Read the Stars',    sub: 'Your planetary timing' },
            { icon: '⚡', title: 'Check Your Energy', sub: 'Where your focus is right now' },
          ].map(({ icon, title, sub }) => (
            <div key={title} className="text-center py-2">
              <div className="text-3xl mb-2">{icon}</div>
              <p className="font-serif text-white text-sm leading-tight mb-1">{title}</p>
              <p className="text-white/35 text-[10px] leading-tight">{sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <button onClick={onNext} className="btn-primary w-full">
          Begin my reading
        </button>
        <button onClick={onDemo} className="w-full text-center text-[#4A7CF5] text-xs tracking-widest uppercase py-3 hover:opacity-70 transition-opacity">
          ⚡ Instant demo
        </button>
      </div>
    </FadeUp>
  )
}

// ── Step 2: Palm ──────────────────────────────────────────────────────────────

function StepPalms({ data, onUpdate, onNext, onBack }: {
  data: OnboardingData; onUpdate: (p: Partial<OnboardingData>) => void; onNext: () => void; onBack: () => void
}) {
  return (
    <FadeUp>
      <h2 className="font-serif text-2xl text-white mb-1">✋ Read Your Hand</h2>
      <SectionLabel>Step 2 of 5 · Palm Analysis</SectionLabel>

      <SutradharMsg>
        Your dominant hand reveals who you have become through your choices and lived experience.
        Use your camera for the sharpest read — or upload an existing photo.
        Hold your palm open, face-up, in good light.
      </SutradharMsg>

      <div className="space-y-4 mb-5">
        <div>
          <SectionLabel>📷 Take a photo with your camera</SectionLabel>
          <UploadZone
            label="Tap to open camera"
            preview={data.dominantPalmB64}
            onChange={(b64) => onUpdate({ dominantPalmB64: b64 })}
          />
        </div>
        <div className="relative flex items-center gap-3">
          <div className="flex-1 h-px bg-[rgba(0,180,216,0.1)]" />
          <span className="text-white/20 text-xs uppercase tracking-widest">or</span>
          <div className="flex-1 h-px bg-[rgba(0,180,216,0.1)]" />
        </div>
        <div>
          <SectionLabel>🖼️ Upload a photo</SectionLabel>
          <UploadZone
            label="Choose from your library"
            preview={data.dominantPalmB64}
            onChange={(b64) => onUpdate({ dominantPalmB64: b64 })}
            accept="image/*"
          />
        </div>
      </div>

      <p className="text-white/25 text-xs text-center mb-5">
        Palm facing up · natural light · fingers relaxed
      </p>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-ghost">Back</button>
        <button onClick={onNext} disabled={!data.dominantPalmB64} className="btn-primary flex-1">
          {data.dominantPalmB64 ? 'Continue' : 'Capture your palm first'}
        </button>
      </div>
    </FadeUp>
  )
}

// ── Step 3: Birth ─────────────────────────────────────────────────────────────

function StepBirth({ data, onUpdate, onNext, onBack }: {
  data: OnboardingData; onUpdate: (p: Partial<OnboardingData>) => void; onNext: () => void; onBack: () => void
}) {
  return (
    <FadeUp>
      <h2 className="font-serif text-2xl text-white mb-1">🌿 Read the Stars</h2>
      <SectionLabel>Step 3 of 5 · Planetary Timing</SectionLabel>

      <SutradharMsg>
        Your exact position in time and space at birth creates a unique planetary signature.
        Sutra maps current planetary movements against this to identify your active life chapter.
      </SutradharMsg>

      <div className="space-y-4 mb-5">
        <div>
          <SectionLabel>Date of birth</SectionLabel>
          <input
            type="date"
            value={data.dob}
            onChange={(e) => onUpdate({ dob: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <SectionLabel>City of birth</SectionLabel>
          <CityPicker value={data.city} onChange={(city) => onUpdate({ city })} />
        </div>
        <div>
          <SectionLabel>Time of birth <span className="text-white/25 normal-case tracking-normal">(optional)</span></SectionLabel>
          <input
            type="time"
            value={data.tob}
            onChange={(e) => onUpdate({ tob: e.target.value })}
            className="input-field"
          />
        </div>
        <div className="bg-[rgba(0,180,216,0.05)] rounded-xl p-4 border border-[rgba(0,180,216,0.1)]">
          <p className="text-white/40 text-xs leading-relaxed">
            Adding your birth time improves the precision of your reading. Solar noon is used as a default when time is unknown.
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-ghost">Back</button>
        <button onClick={onNext} disabled={!data.dob || !data.city} className="btn-primary flex-1">
          Continue
        </button>
      </div>
    </FadeUp>
  )
}

// ── Step 4: Flow ──────────────────────────────────────────────────────────────

function StepFlow({ data, onUpdate, onNext, onBack }: {
  data: OnboardingData; onUpdate: (p: Partial<OnboardingData>) => void; onNext: () => void; onBack: () => void
}) {
  const questions = [
    { label: '⚡ Energy', q: 'How is your energy this week?', low: 'Drained', high: 'Alive' },
    { label: '🧠 Clarity', q: 'How clear is your thinking right now?', low: 'Foggy', high: 'Crystal clear' },
    { label: '🧭 Direction', q: 'How clear is your path forward?', low: 'Lost', high: 'Purposeful' },
  ]

  const preview = calcGunaPreview(data.sentimentScores)
  const dominant = Object.entries(preview).sort((a, b) => b[1] - a[1])[0]
  const labels: Record<string, string> = { rest: 'Low Energy 🌙', motion: 'High Drive 🔥', clarity: 'In the Zone ✨' }

  const updateScore = (idx: number, val: number) => {
    const next = [...data.sentimentScores] as [number, number, number]
    next[idx] = val
    onUpdate({ sentimentScores: next })
  }

  return (
    <FadeUp>
      <h2 className="font-serif text-2xl text-white mb-1">⚡ Check Your Energy</h2>
      <SectionLabel>Step 4 of 5 · Energy Check</SectionLabel>

      <SutradharMsg>
        Three honest questions. No right answers — just your truth right now.
      </SutradharMsg>

      <div className="space-y-5 mb-5">
        {questions.map(({ label, q, low, high }, idx) => (
          <div key={label} className="bg-[#112240] border border-[rgba(0,180,216,0.1)] rounded-xl p-4">
            <p className="font-serif text-white text-base mb-1">{label}</p>
            <p className="text-white/40 text-xs mb-4">{q}</p>
            <div className="flex items-center gap-3">
              <span className="text-white/25 text-[10px] w-14 text-right shrink-0">{low}</span>
              <input
                type="range" min={1} max={5} step={1}
                value={data.sentimentScores[idx]}
                onChange={(e) => updateScore(idx, Number(e.target.value))}
                className="flex-1 accent-[#4A7CF5] h-1 cursor-pointer"
              />
              <span className="text-white/25 text-[10px] w-14 shrink-0">{high}</span>
            </div>
            <div className="flex justify-between mt-2">
              {[1,2,3,4,5].map(n => (
                <span key={n} className={`text-[10px] font-medium ${data.sentimentScores[idx] === n ? 'text-[#4A7CF5]' : 'text-white/20'}`}>
                  {n}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-4 mb-5">
        <SectionLabel>Your energy right now</SectionLabel>
        <p className="font-serif text-white text-lg mb-3">{labels[dominant[0]]} — {dominant[1]}%</p>
        <GunaBar label="Recharging" value={preview.rest}    color="#2D5BD4" />
        <GunaBar label="Driving"    value={preview.motion}  color="#4A7CF5" />
        <GunaBar label="In the Zone" value={preview.clarity} color="#93B8FB" />
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-ghost">Back</button>
        <button onClick={onNext} className="btn-primary flex-1">Generate my reading</button>
      </div>
    </FadeUp>
  )
}

// ── Step 5: Reading ───────────────────────────────────────────────────────────

function StepReading({ reading, onReset }: { reading: SutraReading; onReset: () => void }) {
  const [chatInput, setChatInput] = useState('')
  const [chatHistory, setChatHistory] = useState<{role:string;content:string}[]>([])
  const [chatLoading, setChatLoading] = useState(false)

  const { readingNarrative: n, lifeSeason: s, gunaState, gunaScore: g,
          dominantPalmReading: p, growthDelta: gd, antidoteCard: a } = reading

  const fortune = (reading as any).fortuneOutlook || (reading as any).fortune_outlook
  const gunaIcon: Record<string, string> = { 'Low Energy': '🌙', 'High Drive': '🔥', 'In the Zone': '✨' }
  const frictionColor = { low: 'text-[#93B8FB]', medium: 'text-[#F4A261]', high: 'text-[#F4A261]' }

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return
    const msg = chatInput.trim()
    setChatInput('')
    setChatLoading(true)
    const newHistory = [...chatHistory, { role: 'user', content: msg }]
    setChatHistory(newHistory)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, reading, history: chatHistory }),
      })
      const data = await res.json()
      setChatHistory([...newHistory, { role: 'assistant', content: data.reply }])
    } catch {
      setChatHistory([...newHistory, { role: 'assistant', content: 'I was unable to respond. Please try again.' }])
    } finally {
      setChatLoading(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>

      {/* Greeting — full width */}
      {n.greeting && <SutradharMsg>{n.greeting}</SutradharMsg>}

      {/* ── Desktop 2-column grid ─────────────────────────────────── */}
      <div className="lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8 lg:items-start">

        {/* ── Left col: narrative + expandable details ── */}
        <div>
          {/* Reading narrative */}
          <FadeUp delay={0.2}>
            <h3 className="font-serif text-xl text-white mb-3">Your Reading</h3>
            {n.observation    && <ReadingPanel type="observation" label="Observation">{n.observation}</ReadingPanel>}
            {n.caution        && <ReadingPanel type="caution"     label="Navigate With Care">{n.caution}</ReadingPanel>}
            {n.actionable_reset && <ReadingPanel type="reset"     label="Your Reset">{n.actionable_reset}</ReadingPanel>}
          </FadeUp>

          {/* Growth Story */}
          {gd && (
            <FadeUp delay={0.45} className="mt-4">
              <details className="group">
                <summary className="cursor-pointer flex items-center gap-2 py-3 border-t border-[rgba(0,180,216,0.1)] list-none">
                  <span className="text-[#4A7CF5] group-open:rotate-90 transition-transform text-xs">▶</span>
                  <span className="font-serif text-white text-base">Your Growth Story</span>
                </summary>
                <div className="pt-3 pb-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#112240] rounded-xl p-3">
                      <SectionLabel>Who you have become</SectionLabel>
                      <p className="text-white/65 text-xs leading-relaxed">{gd.grown_stronger}</p>
                    </div>
                    <div className="bg-[#112240] rounded-xl p-3">
                      <SectionLabel>Still emerging</SectionLabel>
                      <p className="text-white/65 text-xs leading-relaxed">{gd.still_emerging}</p>
                    </div>
                  </div>
                  <div className="bg-[rgba(0,180,216,0.05)] border border-[rgba(0,180,216,0.1)] rounded-xl p-3 italic text-white/50 text-xs leading-relaxed">
                    ✦ {gd.encouragement}
                  </div>
                </div>
              </details>
            </FadeUp>
          )}

          {/* Full Palm Analysis */}
          {p && (
            <FadeUp delay={0.5} className="mt-1">
              <details className="group">
                <summary className="cursor-pointer flex items-center gap-2 py-3 border-t border-[rgba(0,180,216,0.1)] list-none">
                  <span className="text-[#4A7CF5] group-open:rotate-90 transition-transform text-xs">▶</span>
                  <span className="font-serif text-white text-base">Full Palm Analysis</span>
                </summary>
                <div className="pt-3 pb-4">
                  {[['Heart Line','heart_line'],['Head Line','head_line'],['Life Line','life_line'],['Fate Line','fate_line']].map(([label, key]) => {
                    const line = (p as any)[key]
                    if (!line) return null
                    return <PalmLineRow key={key} name={label} quality={line.quality} observation={line.observation} />
                  })}
                </div>
              </details>
            </FadeUp>
          )}

          {/* Full Life Season Forecast */}
          {s && (
            <FadeUp delay={0.55} className="mt-1">
              <details className="group">
                <summary className="cursor-pointer flex items-center gap-2 py-3 border-t border-[rgba(0,180,216,0.1)] list-none">
                  <span className="text-[#4A7CF5] group-open:rotate-90 transition-transform text-xs">▶</span>
                  <span className="font-serif text-white text-base">Full Life Season Forecast</span>
                </summary>
                <div className="pt-3 pb-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <SeasonBadge icon={s.season_icon} name={s.season_name} />
                    <FrictionPill level={s.current_friction_level} />
                  </div>
                  <p className="text-white/60 text-xs leading-relaxed">{s.what_this_means}</p>
                  <div className="bg-[rgba(0,180,216,0.06)] rounded-xl p-3">
                    <SectionLabel>Opportunity</SectionLabel>
                    <p className="text-white/70 text-xs">{s.opportunity_window}</p>
                  </div>
                  <div className="bg-[#112240] rounded-xl p-3">
                    <SectionLabel>Navigation Tip</SectionLabel>
                    <p className="text-white/70 text-xs italic">{s.navigation_tip}</p>
                  </div>
                </div>
              </details>
            </FadeUp>
          )}

          {/* Closing */}
          {n.closing_line && (
            <FadeUp delay={0.6}>
              <p className="text-center font-serif text-white/30 text-base italic mt-8 mb-4 pt-6 border-t border-[rgba(0,180,216,0.1)]">
                {n.closing_line}
              </p>
            </FadeUp>
          )}
        </div>

        {/* ── Right col: summary cards + antidote + fortune ── */}
        <div>
          {/* Three pillars — 3-col on mobile, stacked on desktop */}
          <FadeUp delay={0.1} className="grid grid-cols-3 gap-2 mb-5 lg:grid-cols-1 lg:gap-3">
            <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-3 text-center lg:flex lg:items-center lg:text-left lg:gap-4 lg:p-4">
              <div className="text-2xl mb-1 lg:mb-0 lg:text-3xl lg:shrink-0">{s.season_icon}</div>
              <div>
                <SectionLabel>Read the Stars</SectionLabel>
                <p className="font-serif text-white text-xs leading-tight lg:text-sm">{s.season_name}</p>
                <p className="text-white/30 text-[10px] mt-1">{s.duration_description}</p>
              </div>
            </div>
            <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-3 text-center lg:flex lg:items-center lg:text-left lg:gap-4 lg:p-4">
              <div className="text-2xl mb-1 lg:mb-0 lg:text-3xl lg:shrink-0">{gunaIcon[gunaState] || '⚡'}</div>
              <div>
                <SectionLabel>Your Energy</SectionLabel>
                <p className="font-serif text-white text-xs lg:text-sm">{gunaState}</p>
                <p className="text-white/30 text-[10px] mt-1">{g.rest}% · {g.motion}% · {g.clarity}%</p>
              </div>
            </div>
            <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-3 text-center lg:flex lg:items-center lg:text-left lg:gap-4 lg:p-4">
              <div className="text-2xl mb-1 lg:mb-0 lg:text-3xl lg:shrink-0">✋</div>
              <div>
                <SectionLabel>Read Your Hand</SectionLabel>
                <p className="font-serif text-white text-xs lg:text-sm">{p.hand_shape?.type} Hand</p>
                <p className="text-white/30 text-[10px] mt-1 line-clamp-2">{p.key_strength?.split(' ').slice(0,4).join(' ')}</p>
              </div>
            </div>
          </FadeUp>

          {/* Antidote */}
          {a && (
            <FadeUp delay={0.3}>
              <h3 className="font-serif text-xl text-white mb-1">🎴 Daily Antidote</h3>
              <SectionLabel>{a.antidote_title}</SectionLabel>
              <div className="space-y-3 mt-3">
                <AntidoteTierCard icon="🏠" label="Environment · Vastu"  {...a.environment} />
                <AntidoteTierCard icon="🌿" label="Body · Ayurveda"      {...a.body}        />
                <AntidoteTierCard icon="🧠" label="Behaviour · Mindset"  {...a.behaviour}   />
              </div>
              {a.mantra && (
                <div className="mt-4 bg-gradient-to-br from-[rgba(0,180,216,0.1)] to-[rgba(0,180,216,0.05)] border border-[rgba(0,180,216,0.2)]
                                rounded-2xl p-5 text-center font-serif text-[#93B8FB] text-lg italic">
                  &ldquo;{a.mantra}&rdquo;
                </div>
              )}
            </FadeUp>
          )}

          {/* Fortune Outlook */}
          {fortune && (
            <FadeUp delay={0.4} className="mt-6">
              <h3 className="font-serif text-xl text-white mb-1">🔮 Fortune Outlook</h3>
              <SectionLabel>What the planetary currents are bringing</SectionLabel>
              <div className="grid grid-cols-1 gap-3 mt-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-4">
                  <SectionLabel>Tomorrow</SectionLabel>
                  <p className="font-serif text-white text-base italic leading-snug mb-3">
                    {fortune.tomorrow?.headline}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="tag-pill">{fortune.tomorrow?.focus_area}</span>
                    <span className="tag-pill">{fortune.tomorrow?.best_window}</span>
                  </div>
                  <p className="text-[#F4A261] text-xs leading-relaxed mb-2">
                    Watch out: {fortune.tomorrow?.watch_out}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-white/25 text-[10px]">Fortune</span>
                    <span className="text-[#4A7CF5] text-xs tracking-tight">
                      {'●'.repeat(fortune.tomorrow?.fortune_score || 7)}{'○'.repeat(10-(fortune.tomorrow?.fortune_score||7))}
                    </span>
                    <span className="text-[#4A7CF5] text-xs">{fortune.tomorrow?.fortune_score}/10</span>
                  </div>
                </div>
                <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-4">
                  <SectionLabel>Next 7 Days</SectionLabel>
                  <p className="font-serif text-white text-base italic leading-snug mb-3">
                    {fortune.next_week?.headline}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="tag-pill">{fortune.next_week?.overall_tone}</span>
                    <span className="tag-pill">Peak: {fortune.next_week?.peak_day}</span>
                  </div>
                  <p className="text-[#93B8FB] text-xs leading-relaxed mb-2">
                    {fortune.next_week?.main_opportunity}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-white/25 text-[10px]">Fortune</span>
                    <span className="text-[#4A7CF5] text-xs tracking-tight">
                      {'●'.repeat(fortune.next_week?.fortune_score || 7)}{'○'.repeat(10-(fortune.next_week?.fortune_score||7))}
                    </span>
                    <span className="text-[#4A7CF5] text-xs">{fortune.next_week?.fortune_score}/10</span>
                  </div>
                </div>
                {fortune.next_month && (
                  <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-4">
                    <SectionLabel>Next Month</SectionLabel>
                    <p className="font-serif text-white text-base italic leading-snug mb-3">
                      {fortune.next_month.headline}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="tag-pill">{fortune.next_month.overall_tone}</span>
                      <span className="tag-pill">{fortune.next_month.key_theme}</span>
                    </div>
                    <p className="text-[#93B8FB] text-xs leading-relaxed mb-1">
                      {fortune.next_month.main_opportunity}
                    </p>
                    <p className="text-[#F4A261] text-xs leading-relaxed mb-2">
                      Watch out: {fortune.next_month.main_risk}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-white/25 text-[10px]">Fortune</span>
                      <span className="text-[#4A7CF5] text-xs tracking-tight">
                        {'●'.repeat(fortune.next_month.fortune_score || 7)}{'○'.repeat(10-(fortune.next_month.fortune_score||7))}
                      </span>
                      <span className="text-[#4A7CF5] text-xs">{fortune.next_month.fortune_score}/10</span>
                    </div>
                  </div>
                )}
                {fortune.next_year && (
                  <div className="bg-[#112240] border border-[rgba(0,180,216,0.15)] rounded-xl p-4">
                    <SectionLabel>Next Year</SectionLabel>
                    <p className="font-serif text-white text-base italic leading-snug mb-3">
                      {fortune.next_year.headline}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="tag-pill">{fortune.next_year.overall_tone}</span>
                      <span className="tag-pill">Peak: {fortune.next_year.peak_period}</span>
                    </div>
                    <p className="text-[#93B8FB] text-xs leading-relaxed mb-1">
                      {fortune.next_year.main_opportunity}
                    </p>
                    <p className="text-[#F4A261] text-xs leading-relaxed mb-2">
                      Major shift: {fortune.next_year.major_shift}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-white/25 text-[10px]">Fortune</span>
                      <span className="text-[#4A7CF5] text-xs tracking-tight">
                        {'●'.repeat(fortune.next_year.fortune_score || 7)}{'○'.repeat(10-(fortune.next_year.fortune_score||7))}
                      </span>
                      <span className="text-[#4A7CF5] text-xs">{fortune.next_year.fortune_score}/10</span>
                    </div>
                  </div>
                )}
              </div>
            </FadeUp>
          )}
        </div>
      </div>

      {/* ── Chat — full width ── */}
      <FadeUp delay={0.65} className="mt-6 pt-6 border-t border-[rgba(0,180,216,0.15)]">
        <h3 className="font-serif text-xl text-white mb-1">💬 Ask Sutradhar</h3>
        <SectionLabel>Continue the conversation about your reading</SectionLabel>

        {chatHistory.length > 0 && (
          <div className="space-y-3 my-4 max-h-80 overflow-y-auto">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[rgba(0,180,216,0.15)] text-white rounded-br-sm'
                    : 'bg-[#112240] border border-[rgba(0,180,216,0.1)] text-white/80 rounded-bl-sm'
                }`}>
                  {msg.role === 'assistant' && (
                    <p className="text-[#4A7CF5] text-[10px] tracking-widest uppercase mb-1">✦ Sutradhar</p>
                  )}
                  {msg.content}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-[#112240] border border-[rgba(0,180,216,0.1)] rounded-2xl rounded-bl-sm px-4 py-3">
                  <div className="flex gap-1">
                    {[0,1,2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 bg-[rgba(0,180,216,0.4)] rounded-full animate-bounce"
                           style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-2 mt-4">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendChat()}
            placeholder="Ask about your reading..."
            className="input-field flex-1 text-sm"
          />
          <button
            onClick={sendChat}
            disabled={!chatInput.trim() || chatLoading}
            className="bg-teal text-navy font-semibold px-4 py-3 rounded-xl text-sm
                       disabled:opacity-40 active:scale-95 transition-all"
          >
            Send
          </button>
        </div>
      </FadeUp>

      <FadeUp delay={0.7} className="mt-8">
        <button onClick={onReset} className="btn-primary w-full">✦ New reading</button>
      </FadeUp>
    </motion.div>
  )
}

// ── User Menu ─────────────────────────────────────────────────────────────────

function UserMenu() {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)

  if (!session?.user) return null

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 p-1">
        {session.user.image ? (
          <img src={session.user.image} alt="avatar" className="w-8 h-8 rounded-full border border-[rgba(0,180,216,0.2)]" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-[rgba(0,180,216,0.2)] flex items-center justify-center text-[#4A7CF5] text-sm font-semibold">
            {session.user.name?.[0]}
          </div>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-10 bg-[#112240] border border-[rgba(0,180,216,0.2)] rounded-xl p-3 min-w-[160px] z-50 shadow-xl">
          <p className="text-white text-xs font-medium truncate mb-1">{session.user.name}</p>
          <p className="text-white/40 text-[10px] truncate mb-3">{session.user.email}</p>
          <button
            onClick={() => signOut({ callbackUrl: '/auth/signin' })}
            className="w-full text-left text-red-400 text-xs py-1.5 hover:text-red-300 transition-colors"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}

// ── Main App ──────────────────────────────────────────────────────────────────

export default function SutraApp() {
  const { data: session } = useSession()
  // Dev mode: mock a session so the app works without Google OAuth locally
  const devSession = { user: { name: 'Dev User', email: 'dev@local', image: null } }
  const activeSession = session || (process.env.NODE_ENV === 'development' ? devSession : null)
  const [step, setStep] = useState<Step>(1)
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('Reading your blueprint...')
  const [reading, setReading] = useState<SutraReading | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [data, setData] = useState<OnboardingData>({
    dominantPalmB64: null,
    nonDominantPalmB64: null,
    dob: '',
    tob: '',
    city: '',
    sentimentScores: [3, 3, 3],
  })

  const updateData = useCallback((partial: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...partial }))
  }, [])

  const MESSAGES = [
    '✋ Reading your dominant hand...',
    '🌿 Mapping your life season...',
    '⚡ Calibrating your energy...',
    '🧵 Weaving your reading...',
    '🎴 Preparing your Antidote Card...',
    '🔮 Generating your Fortune Outlook...',
  ]

  const runReading = async () => {
    setLoading(true)
    setError(null)
    setStep(5)
    let msgIdx = 0
    const iv = setInterval(() => {
      msgIdx = (msgIdx + 1) % MESSAGES.length
      setLoadingMsg(MESSAGES[msgIdx])
    }, 3500)
    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(await res.text())
      setReading(await res.json())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      clearInterval(iv)
      setLoading(false)
    }
  }

  const loadDemo = () => {
    setStep(5)
    setLoading(true)
    setLoadingMsg('✦ Loading demo reading...')
    setTimeout(() => { setReading(DEMO_READING as any); setLoading(false) }, 1200)
  }

  const reset = () => { setStep(1); setReading(null); setError(null); setLoading(false) }

  return (
    <AuthGate>
      <main className="min-h-screen bg-[#112240]">
        {/* Mobile-optimised container */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-safe">

          {/* Header */}
          <div className="sticky top-0 z-40 bg-[rgba(10,22,40,0.95)] backdrop-blur-sm border-b border-[rgba(0,180,216,0.1)] flex items-center justify-between py-3 px-1 mb-2">
            <div>
              <span className="font-serif text-white text-lg tracking-[0.15em]">🧵 SUTRA</span>
              <span className="text-[#4A7CF5] text-[9px] tracking-[0.2em] uppercase ml-2 hidden sm:inline">The Global Life Navigator</span>
            </div>
            <UserMenu />
          </div>

          <StepDots current={step} />

          <div className={step < 5 ? 'lg:max-w-2xl lg:mx-auto' : ''}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" exit={{ opacity: 0, y: -8 }}>
                <StepWelcome onNext={() => setStep(2)} onDemo={loadDemo} userName={activeSession?.user?.name ?? undefined} />
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="s2" exit={{ opacity: 0, y: -8 }}>
                <StepPalms data={data} onUpdate={updateData} onNext={() => setStep(3)} onBack={() => setStep(1)} />
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="s3" exit={{ opacity: 0, y: -8 }}>
                <StepBirth data={data} onUpdate={updateData} onNext={() => setStep(4)} onBack={() => setStep(2)} />
              </motion.div>
            )}
            {step === 4 && (
              <motion.div key="s4" exit={{ opacity: 0, y: -8 }}>
                <StepFlow data={data} onUpdate={updateData} onNext={runReading} onBack={() => setStep(3)} />
              </motion.div>
            )}
            {step === 5 && (
              <motion.div key="s5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {loading && <SutraSpinner message={loadingMsg} />}
                {error && (
                  <div className="text-center py-12 space-y-4">
                    <p className="text-[#F4A261] text-sm">⚠ {error}</p>
                    <button onClick={reset} className="btn-primary">Start over</button>
                  </div>
                )}
                {!loading && !error && reading && (
                  <StepReading reading={reading} onReset={reset} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>
      </main>
    </AuthGate>
  )
}
