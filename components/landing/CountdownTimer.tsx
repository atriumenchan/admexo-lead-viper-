'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Zap } from 'lucide-react'

const TIMER_DURATION = 30 * 60
const STORAGE_KEY = 'aileadbundle_timer_end'

/** Offset for fixed bar — keep in sync with optin/checkout page padding */
export const TIMER_BAR_HEIGHT = 64

function pad(n: number) { return String(n).padStart(2, '0') }

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<{ hrs: number; min: number; sec: number } | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    let endTime: number

    if (stored) {
      endTime = parseInt(stored, 10)
      if (endTime < Date.now()) {
        endTime = Date.now() + TIMER_DURATION * 1000
        localStorage.setItem(STORAGE_KEY, String(endTime))
      }
    } else {
      endTime = Date.now() + TIMER_DURATION * 1000
      localStorage.setItem(STORAGE_KEY, String(endTime))
    }

    const tick = () => {
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000))
      setTimeLeft({
        hrs: Math.floor(remaining / 3600),
        min: Math.floor((remaining % 3600) / 60),
        sec: remaining % 60,
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  if (!timeLeft) return null

  const units = [
    { val: timeLeft.hrs, label: 'HRS' },
    { val: timeLeft.min, label: 'MIN' },
    { val: timeLeft.sec, label: 'SEC' },
  ]

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'linear-gradient(90deg, #7C3AED 0%, #4F46E5 45%, #0F172A 100%)',
        borderBottom: '1px solid rgba(139,92,246,0.35)',
        boxShadow: '0 4px 24px rgba(124,58,237,0.25)',
      }}
    >
      <div
        className="flex items-center justify-between max-w-5xl mx-auto px-5 sm:px-8 py-3 gap-6 sm:gap-10"
        style={{ minHeight: TIMER_BAR_HEIGHT }}
      >
        {/* Left — label */}
        <div className="flex items-center gap-2.5 flex-shrink-0 min-w-0">
          <Flame className="w-4 h-4 text-orange-400 flex-shrink-0" />
          <span className="hidden sm:block text-xs font-bold uppercase tracking-wider text-white/90 whitespace-nowrap">
            Price Increases In
          </span>
          <span className="sm:hidden text-xs font-bold text-white/90">Ends In</span>
        </div>

        {/* Center — timer */}
        <div className="flex items-center gap-2 sm:gap-3">
          {units.map(({ val, label }, i) => (
            <div key={label} className="flex items-center gap-2 sm:gap-3">
              <div
                className="flex flex-col items-center justify-center rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 min-w-[52px] sm:min-w-[58px]"
                style={{
                  background: 'rgba(255,255,255,0.10)',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              >
                <div className="h-5 sm:h-6 flex items-center justify-center relative overflow-hidden w-full">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={val}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 10, opacity: 0 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute text-sm sm:text-base font-black font-display text-white tabular-nums"
                    >
                      {pad(val)}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span
                  className="text-[9px] sm:text-[10px] font-bold tracking-widest mt-1"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  {label}
                </span>
              </div>
              {i < 2 && (
                <span className="text-sm sm:text-base font-bold text-white/40 select-none">:</span>
              )}
            </div>
          ))}
        </div>

        {/* Right — CTA */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer flex-shrink-0 whitespace-nowrap"
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: 'white',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
          Grab It Now →
        </motion.button>

        <button
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          className="sm:hidden flex items-center gap-1.5 px-3 py-2 rounded-full text-[10px] font-bold flex-shrink-0"
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: 'white',
          }}
        >
          <Zap className="w-3 h-3" />
          Now
        </button>
      </div>
    </div>
  )
}
