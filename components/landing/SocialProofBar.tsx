'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { value: '$5K–$15K', label: 'Monthly client revenue',    color: '#06B6D4', glow: 'rgba(6,182,212,0.2)' },
  { value: '600+',  label: 'Students & clients served',   color: '#8B5CF6', glow: 'rgba(139,92,246,0.2)' },
  { value: '$700K', label: 'In tracked results (2025)',   color: '#3B82F6', glow: 'rgba(59,130,246,0.2)' },
]

export function SocialProofBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="relative py-8 md:py-14 px-4 md:px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(139,92,246,0.04) 100%), var(--bg-surface)' }}>
      {/* Top / bottom border lines */}
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="section-divider absolute bottom-0 left-0 right-0" />

      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center text-[11px] font-bold uppercase tracking-[0.2em] mb-6 md:mb-10"
          style={{ color: 'var(--text-muted)' }}
        >
          Results Our Students Are Already Seeing
        </motion.p>

        <div className="grid grid-cols-3 gap-2 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center text-center p-3 md:p-6 rounded-2xl"
              style={{
                background: `radial-gradient(ellipse at top, ${stat.glow} 0%, transparent 70%), var(--bg-card)`,
                border: `1px solid ${stat.color}22`,
              }}
            >
              <span
                className="text-xl md:text-5xl font-black font-display mb-1 md:mb-2 block"
                style={{ color: stat.color, textShadow: `0 0 40px ${stat.glow}` }}
              >
                {stat.value}
              </span>
              <span className="text-[10px] md:text-sm" style={{ color: 'var(--text-secondary)' }}>{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center text-xs mt-4 md:mt-8"
          style={{ color: 'var(--text-muted)' }}
        >
          This System Has Been Proven To Work For Business Owners
        </motion.p>
      </div>
    </section>
  )
}
