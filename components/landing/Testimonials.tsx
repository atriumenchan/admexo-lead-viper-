'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star } from 'lucide-react'

const testimonials = [
  { name: 'Marcus T.',  role: 'Business Owner',     text: 'I used the Admexo Viper Lead Engine and booked 12 discovery calls in my first 2 weeks. The done-for-you templates saved me literally 40+ hours of work.',                                              result: '12 calls in 14 days',        stars: 5, color: '#8B5CF6' },
  { name: 'Priya S.',   role: 'Business Owner',             text: 'The AI agents inside this bundle are insane. I plugged in the 21 Leads In 21 Days system and had my calendar full within 3 weeks.',                                                              result: '$8,400 closed in 30 days',   stars: 5, color: '#3B82F6' },
  { name: 'James K.',   role: 'Business Owner',       text: 'As a solo consultant, this system is a game changer. The Make.com automation alone is worth 100x the price.',                                                                                    result: '3x lead volume increase',    stars: 5, color: '#06B6D4' },
  { name: 'Aisha O.',   role: 'Business Owner',     text: 'I was skeptical at $3 but the value inside is absolutely insane. Got my first $1K client within the first week using the outreach scripts.',                                                     result: 'First $1K client in 1 week', stars: 5, color: '#10B981' },
  { name: 'Daniel R.',  role: 'Business Owner', text: 'The Waalaxy LinkedIn activation module alone generated 47 qualified leads in 3 weeks. Combined with the AI agents — this is a business machine.',                                               result: '47 leads in 21 days',        stars: 5, color: '#F59E0B' },
  { name: 'Sarah M.',   role: 'Business Owner',             text: 'From zero to $17K in 60 days using the sales machine system. The AI funnel copy agent writes better copy than I ever could. Total game-changer.',                                               result: '$17K in 60 days',            stars: 5, color: '#EC4899' },
]

export function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, rgba(6,182,212,0.06) 0%, rgba(139,92,246,0.06) 50%, rgba(59,130,246,0.04) 100%), var(--bg-surface)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-8 md:mb-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--accent-cyan)' }}>
            What Our Students Are Achieving
          </p>
          <h2 className="text-2xl md:text-4xl font-black font-display" style={{ color: 'var(--text-primary)' }}>
            Look At What Our <span className="gradient-text">Members Have Achieved</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="card-hover p-6 rounded-2xl flex flex-col gap-4"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)' }}
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-current" style={{ color: '#F59E0B' }} />
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--text-secondary)' }}>
                &ldquo;{t.text}&rdquo;
              </p>
              {/* Result */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold w-fit"
                style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}25` }}>
                ✅ {t.result}
              </div>
              {/* Author */}
              <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid var(--bg-border)' }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}>
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
