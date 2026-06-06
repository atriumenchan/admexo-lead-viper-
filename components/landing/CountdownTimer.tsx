'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Timer } from 'lucide-react'

const TIMER_DURATION = 30 * 60
const STORAGE_KEY = 'aileadbundle_timer_end'

function pad(n: number) { return String(n).padStart(2, '0') }

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hrs: number; min: number; sec: number } | null>(null)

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
        days: Math.floor(remaining / 86400),
        hrs:  Math.floor((remaining % 86400) / 3600),
        min:  Math.floor((remaining % 3600) / 60),
        sec:  remaining % 60,
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  if (!timeLeft) return null

  const units = [
    { val: timeLeft.days, label: 'DAYS' },
    { val: timeLeft.hrs,  label: 'HRS'  },
    { val: timeLeft.min,  label: 'MIN'  },
    { val: timeLeft.sec,  label: 'SEC'  },
  ]

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-4 px-4"
      style={{
        height: '52px',
        background: 'rgba(6,9,18,0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(139,92,246,0.2)',
        boxShadow: '0 1px 0 rgba(139,92,246,0.08)',
      }}
    >
      {/* Label */}
      <div className="hidden sm:flex items-center gap-1.5">
        <Timer className="w-3.5 h-3.5" style={{ color: 'var(--cta-primary)' }} />
        <span className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: 'var(--text-muted)' }}>
          Price Increases In
        </span>
      </div>

      {/* Timer units */}
      <div className="flex items-center gap-2">
        {units.map(({ val, label }, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-black font-display text-sm relative overflow-hidden"
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid rgba(139,92,246,0.25)',
                  color: 'var(--cta-primary)',
                  boxShadow: '0 0 12px rgba(139,92,246,0.15)',
                }}
              >
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={val}
                    initial={{ y: -12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 12, opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute"
                  >
                    {pad(val)}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="text-[9px] font-bold mt-1 tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
            </div>
            {i < 3 && (
              <span className="text-sm font-bold mb-3" style={{ color: 'rgba(139,92,246,0.5)' }}>:</span>
            )}
          </div>
        ))}
      </div>

      {/* CTA pill */}
      <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold"
        style={{ background: 'rgba(139,92,246,0.12)', color: '#A78BFA', border: '1px solid rgba(139,92,246,0.25)' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
        Get It Before Price Jumps
      </div>
    </div>
  )
}
