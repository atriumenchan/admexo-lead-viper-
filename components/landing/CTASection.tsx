'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui/Button'

interface CTASectionProps {
  onCTAClick: (tier?: string) => void
}

export function CTASection({ onCTAClick }: CTASectionProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <>
      {/* Guarantee */}
      <section ref={ref} className="py-8 md:py-16 px-4 md:px-6" style={{ background: 'var(--bg-surface)' }}>
        <div className="section-divider absolute top-0 left-0 right-0 relative" />
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            className="rounded-3xl p-5 md:p-10 text-center flex flex-col items-center gap-4 md:gap-5 relative overflow-hidden"
            style={{
              background: 'radial-gradient(ellipse at top, rgba(16,185,129,0.08) 0%, transparent 60%), var(--bg-card)',
              border: '1px solid rgba(16,185,129,0.25)',
              boxShadow: '0 0 60px rgba(16,185,129,0.06)',
            }}>
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.15) 0%, transparent 70%)', filter: 'blur(20px)' }} />
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl relative z-10"
              style={{ background: 'rgba(16,185,129,0.12)', border: '2px solid rgba(16,185,129,0.3)' }}>
              🛡️
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-black font-display mb-3" style={{ color: 'var(--text-primary)' }}>
                100% Risk-Free — 30 Day Money-Back Guarantee
              </h3>
              <p className="text-sm max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                We&apos;re so confident in the Admexo Viper Lead Engine that we back it with a full 30-day money-back guarantee.
                If you implement the system and don&apos;t see results, email us and we&apos;ll refund every penny. No questions asked.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA bar */}
      <section className="relative py-6 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #059669, #10B981)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 50%, white 0%, transparent 50%)' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <button onClick={() => onCTAClick('basic')}
            className="inline-flex items-center gap-3 px-12 py-5 rounded-2xl text-xl font-black font-display text-white cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.35)', backdropFilter: 'blur(10px)' }}>
            Final Call →
          </button>
        </div>
      </section>
    </>
  )
}
