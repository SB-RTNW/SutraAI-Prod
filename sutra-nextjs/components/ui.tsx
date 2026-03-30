'use client'
import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { WORLD_CITIES } from '@/lib/cities'

// ── Step Dots ─────────────────────────────────────────────────────────────────

export function StepDots({ current, total = 5 }: { current: number; total?: number }) {
  return (
    <div className="flex justify-center gap-2 my-5">
      {Array.from({ length: total }, (_, i) => i + 1).map(i => (
        <span
          key={i}
          className={`step-dot ${i < current ? 'done' : ''} ${i === current ? 'active' : ''}`}
        />
      ))}
    </div>
  )
}

// ── Sutradhar Message ─────────────────────────────────────────────────────────

export function SutradharMsg({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="sutradhar-msg"
    >
      <span className="text-[#4A7CF5] mr-2">✦</span>
      {children}
    </motion.div>
  )
}

// ── Section Label ─────────────────────────────────────────────────────────────

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[#4A7CF5] text-[0.65rem] tracking-[0.22em] uppercase font-medium mb-1.5">
      {children}
    </p>
  )
}

// ── Fade-up wrapper ───────────────────────────────────────────────────────────

export function FadeUp({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── Guna Bar ──────────────────────────────────────────────────────────────────

export function GunaBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="mb-2.5">
      <div className="flex justify-between text-[10px] text-white/35 mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="guna-bar-track">
        <motion.div
          className="guna-bar-fill"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

// ── Reading Panel ─────────────────────────────────────────────────────────────

export function ReadingPanel({ type, label, children }: {
  type: 'observation' | 'caution' | 'reset'; label: string; children: React.ReactNode
}) {
  const labelColor = { observation: 'text-white/35', caution: 'text-[#F4A261]', reset: 'text-[#93B8FB]' }[type]
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className={`reading-${type}`}
    >
      <p className={`text-[0.62rem] tracking-[0.22em] uppercase ${labelColor} mb-1.5`}>{label}</p>
      <p className="text-white/85 leading-relaxed text-sm">{children}</p>
    </motion.div>
  )
}

// ── Antidote Tier Card ────────────────────────────────────────────────────────

export function AntidoteTierCard({ icon, label, action, why, time_required }: {
  icon: string; label: string; action: string; why: string; time_required: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="antidote-tier"
    >
      <p className="text-[#4A7CF5] text-[0.62rem] tracking-[0.2em] uppercase mb-1.5">{icon} {label}</p>
      <p className="font-serif text-white text-base leading-snug mb-1">{action}</p>
      <p className="text-white/45 text-xs leading-relaxed">{why}</p>
      <p className="text-[#4A7CF5] text-[10px] mt-1.5 font-medium">⏱ {time_required}</p>
    </motion.div>
  )
}

// ── Palm Line Row ─────────────────────────────────────────────────────────────

export function PalmLineRow({ name, quality, observation }: {
  name: string; quality: string; observation: string
}) {
  return (
    <div className="palm-line">
      <span className="text-[10px] tracking-wider uppercase text-[#93B8FB]/70 w-20 shrink-0 pt-0.5">{name}</span>
      <span className={`quality-${quality?.toLowerCase() || 'moderate'}`}>{quality}</span>
      <p className="text-white/50 text-xs leading-relaxed flex-1">{observation}</p>
    </div>
  )
}

// ── Season Badge ──────────────────────────────────────────────────────────────

export function SeasonBadge({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="season-badge">
      <span>{icon}</span>
      <span>{name}</span>
    </div>
  )
}

// ── Friction Pill ─────────────────────────────────────────────────────────────

export function FrictionPill({ level }: { level: 'low' | 'medium' | 'high' }) {
  return <span className={`friction-${level}`}>{level} friction</span>
}

// ── Loading Spinner ───────────────────────────────────────────────────────────

export function SutraSpinner({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      <div className="sutra-spinner" />
      <p className="font-serif text-white/50 text-base italic text-center px-8">{message}</p>
    </div>
  )
}

// ── Upload Zone ───────────────────────────────────────────────────────────────

export function UploadZone({ label, preview, onChange, accept = 'image/*' }: {
  label: string; preview: string | null; onChange: (b64: string, file: File) => void; accept?: string
}) {
  const [isDragging, setIsDragging] = useState(false)

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      onChange(result.split(',')[1], file)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <label
      className={`upload-zone block cursor-pointer ${preview ? 'has-image' : ''} ${isDragging ? 'border-teal bg-[rgba(0,180,216,0.08)]' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept={accept}
        capture="environment"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      {preview ? (
        <div className="space-y-2">
          <img
            src={`data:image/jpeg;base64,${preview}`}
            alt="Palm"
            className="w-full max-h-44 object-cover rounded-xl"
          />
          <p className="text-[#93B8FB] text-xs text-center">Captured — tap to retake</p>
        </div>
      ) : (
        <div className="py-2">
          <p className="text-3xl mb-2">📷</p>
          <p className="font-serif text-white/70 text-base mb-1">{label}</p>
          <p className="text-white/25 text-xs">Tap to use camera or choose photo</p>
        </div>
      )}
    </label>
  )
}

// ── City Picker ───────────────────────────────────────────────────────────────

export function CityPicker({ value, onChange }: { value: string; onChange: (city: string) => void }) {
  const [query, setQuery] = useState(value)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Sync external value changes
  useEffect(() => { setQuery(value) }, [value])

  // Close on click outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const filtered = query.length >= 1
    ? WORLD_CITIES.filter(c => c.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : []

  function handleSelect(city: string) {
    onChange(city)
    setQuery(city)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
        onFocus={() => query.length >= 1 && setOpen(true)}
        placeholder="Start typing a city..."
        className="input-field"
        autoComplete="off"
      />
      {open && filtered.length > 0 && (
        <ul className="absolute z-50 mt-1 w-full rounded-xl border border-[rgba(74,124,245,0.25)] bg-[#112240] shadow-lg overflow-hidden">
          {filtered.map((city) => (
            <li
              key={city}
              onMouseDown={() => handleSelect(city)}
              className="px-4 py-2.5 text-sm text-white/80 hover:bg-[rgba(74,124,245,0.15)] hover:text-white cursor-pointer transition-colors"
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
