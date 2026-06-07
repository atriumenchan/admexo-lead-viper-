'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star } from 'lucide-react'

const testimonials = [
  { name: 'Sarah M.',  role: 'Business Owner', text: 'Booked 11 qualified calls in the first 9 days using this system. I was spending weeks trying to get people interested and nothing worked consistently. After setting up the funnel and follow-up system, leads started coming in automatically. Already closed 2 new clients and made $4,800.', result: '$4,800 closed in 9 days', stars: 5, color: '#8B5CF6' },
  { name: 'Michael T.', role: 'Business Owner', text: "Honestly didn't expect this to work this fast. Within 2 weeks I had 34 qualified leads, 14 booked calls and signed my first high-ticket client for $2,500. The best part is I barely spend 15 minutes a day now.", result: '$2,500 client in 2 weeks', stars: 5, color: '#10B981' },
  { name: 'Priya S.',  role: 'Business Owner', text: 'The AI agents inside this bundle are insane. I plugged in the 21 Leads In 21 Days system and had my calendar full within 3 weeks. Went from 0 to $8,400 in closed deals in 30 days.', result: '$8,400 closed in 30 days', stars: 5, color: '#F97316' },
]

export function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, rgba(6,182,212,0.06) 0%, rgba(139,92,246,0.06) 50%, rgba(59,130,246,0.04) 100%), var(--bg-surface)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-black font-display" style={{ color: 'var(--text-primary)' }}>
            Real Results From <span className="gradient-text">Clients</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.4 }}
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
