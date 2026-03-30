'use client'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function SignInPage() {
  const [loading, setLoading] = useState(false)

  const handleGoogleSignIn = async () => {
    setLoading(true)
    await signIn('google', { callbackUrl: '/' })
  }

  return (
    <main className="min-h-screen bg-[#112240] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">

        {/* ── Left: branding panel (desktop only) ── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col justify-center"
        >
          <h1 className="font-serif text-7xl font-light text-white tracking-[0.2em] mb-3">
            🧵 SUTRA
          </h1>
          <p className="text-[#4A7CF5] text-xs tracking-[0.35em] uppercase mb-8">
            The Global Life Navigator
          </p>
          <div className="w-16 h-px bg-gradient-to-r from-teal to-transparent mb-10" />
          <p className="font-serif text-white/70 text-2xl italic leading-relaxed mb-6">
            Read your hand.<br />Read the stars.<br />Check your energy.
          </p>
          <p className="text-white/40 text-sm leading-relaxed mb-12 max-w-sm">
            Your personalised life reading — powered by ancient wisdom and modern AI.
          </p>
          <div className="flex gap-8">
            {[
              { icon: '✋', label: 'Palm Reading', sub: 'Your strengths and character' },
              { icon: '🌿', label: 'Life Season',  sub: 'Your planetary timing'       },
              { icon: '⚡', label: 'Energy State', sub: 'Where your focus is right now' },
            ].map(({ icon, label, sub }) => (
              <div key={label}>
                <div className="text-3xl mb-2">{icon}</div>
                <p className="text-white/70 text-sm font-medium">{label}</p>
                <p className="text-white/30 text-xs mt-0.5 leading-tight">{sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Right: sign-in card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          {/* Logo — mobile only */}
          <div className="text-center mb-10 lg:hidden">
            <h1 className="font-serif text-5xl font-light text-white tracking-[0.2em] mb-2">
              🧵 SUTRA
            </h1>
            <p className="text-[#4A7CF5] text-xs tracking-[0.35em] uppercase">
              The Global Life Navigator
            </p>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-teal to-transparent mx-auto mt-4" />
          </div>

          {/* Tagline — mobile only */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8 lg:hidden"
          >
            <p className="font-serif text-white/70 text-lg italic leading-relaxed">
              Read your hand. Read the stars. Check your energy.
            </p>
          </motion.div>

          {/* Sign in card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#112240] border border-[rgba(0,180,216,0.2)] rounded-2xl p-8"
          >
            <p className="text-white/50 text-xs tracking-[0.2em] uppercase text-center mb-2">
              Sign in to begin
            </p>
            <p className="text-white/40 text-sm text-center mb-8 leading-relaxed">
              Your personalised life reading — powered by ancient wisdom and modern AI.
            </p>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-white text-navy font-medium
                         py-4 px-6 rounded-xl transition-all duration-200 hover:bg-[#112240]/90
                         active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[rgba(10,22,40,0.3)] border-t-[#0A1628] rounded-full animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              <span className="text-sm font-semibold tracking-wide">
                {loading ? 'Signing in...' : 'Continue with Google'}
              </span>
            </button>

            <p className="text-white/25 text-xs text-center mt-6 leading-relaxed">
              By signing in you agree to our terms. Your data is never sold or shared.
            </p>
          </motion.div>

          {/* Three pillars — mobile only */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex justify-around mt-10 px-4 lg:hidden"
          >
            {[
              { icon: '✋', label: 'Read Your Hand' },
              { icon: '🌿', label: 'Read the Stars' },
              { icon: '⚡', label: 'Check Your Energy' },
            ].map(({ icon, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl mb-1">{icon}</div>
                <p className="text-white/30 text-[10px] leading-tight max-w-[60px]">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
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
