'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const outcomes = [
  { value: '24',        label: 'Qualified Leads in 14 days using one funnel' },
  { value: '10',        label: 'Sales Calls Booked in a week — zero manual effort' },
  { value: '20 MIN',    label: 'Full Funnel Built in 20 minutes flat' },
  { value: '72%',       label: 'Ad Cost Reduced using AI targeting prompts' },
  { value: '$1,900/mo', label: 'Agency replaced with one smart AI system' },
  { value: '100–150',   label: 'Appointments on automation each month' },
]

const bigStats = [
  { value: '$2M+',  label: 'Revenue Generated',        color: '#F97316', glow: 'rgba(249,115,22,0.2)' },
  { value: '600+',  label: 'Trained Business Owners',  color: '#8B5CF6', glow: 'rgba(139,92,246,0.2)' },
  { value: '$700K', label: 'Revenue Generated (2025)', color: '#06B6D4', glow: 'rgba(6,182,212,0.2)'  },
]

export function SocialProofBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Outcome stats — 6 boxes */}
      <div className="py-10 md:py-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-center text-xl md:text-3xl font-black font-display mb-8 md:mb-10"
            style={{ color: 'var(--text-primary)' }}
          >
            Results Clients Are Already Seeing
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {outcomes.map((o, i) => (
              <motion.div
                key={o.value}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                className="p-4 md:p-5 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid rgba(249,115,22,0.2)' }}
              >
                <span className="text-2xl md:text-3xl font-black font-display block mb-1" style={{ color: '#F97316' }}>
                  {o.value}
                </span>
                <span className="text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>{o.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Big stats — "This System Has Been Able To..." */}
      <div className="py-10 md:py-14 px-4 md:px-6" style={{ background: 'rgba(0,0,0,0.3)', borderTop: '1px solid var(--bg-border)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            className="text-center text-base md:text-lg font-semibold mb-8"
            style={{ color: 'var(--text-secondary)' }}
          >
            This System Has Been Able To…
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6">
            {bigStats.map((s, i) => (
              <motion.div
                key={s.value}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                className="flex flex-col items-center text-center p-4 md:p-6 rounded-2xl"
                style={{ background: `radial-gradient(ellipse at top, ${s.glow} 0%, transparent 70%), var(--bg-card)`, border: `1px solid ${s.color}22` }}
              >
                <span className="text-4xl md:text-5xl font-black font-display mb-1 md:mb-2 block" style={{ color: s.color }}>
                  {s.value}
                </span>
                <span className="text-[10px] md:text-sm" style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
