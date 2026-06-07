'use client'

import { useState } from 'react'
import { CountdownTimer } from '@/components/landing/CountdownTimer'
import { HeroSection } from '@/components/landing/HeroSection'
import { SocialProofBar } from '@/components/landing/SocialProofBar'
import { WhatYouGet } from '@/components/landing/WhatYouGet'
import { Testimonials } from '@/components/landing/Testimonials'
import { PricingTiers } from '@/components/landing/PricingTiers'
import { FAQSection } from '@/components/landing/FAQSection'
import { CTASection } from '@/components/landing/CTASection'
import { OptinModal } from '@/components/checkout/OptinStep'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Star } from 'lucide-react'

export default function OptinPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedTier, setSelectedTier] = useState('basic')

  const openModal = (tier = 'basic') => {
    setSelectedTier(tier)
    setModalOpen(true)
  }

  return (
    <main style={{ background: 'var(--bg-base)' }}>
      <CountdownTimer />
      <div style={{ paddingTop: '48px' }}>
        <HeroSection onCTAClick={openModal} />
        <SocialProofBar />
        <CheckAllBoxes onCTAClick={openModal} />
        <WhatYouGet />
        <BonusesSection />
        <Testimonials />
        <PricingTiers onSelect={openModal} />
        <CTASection onCTAClick={openModal} />
        <FAQSection />
        <FinalCTA onCTAClick={openModal} />
        <Footer />
      </div>
      <OptinModal isOpen={modalOpen} onClose={() => setModalOpen(false)} tier={selectedTier} />
    </main>
  )
}

function CheckAllBoxes({ onCTAClick }: { onCTAClick: (tier?: string) => void }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const pains = [
    'Struggling to attract consistent, qualified leads?',
    'Tired of paying agencies that don’t deliver?',
    'Want proven funnels, copy, and targeting ready to use?',
    "Don't have time or want to manage complex systems?",
    '"Quick fixes" that never worked long-term?',
    'Ready to automate your client generation process?',
  ]

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.07) 0%, rgba(59,130,246,0.04) 100%), var(--bg-surface)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-black font-display" style={{ color: 'var(--text-primary)' }}>
            Check All Boxes Where Your Answer Is{' '}
            <span style={{ background: 'linear-gradient(135deg, #34D399, #06B6D4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>YES!</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 md:mb-10">
          {pains.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--bg-border)' }}>
              <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.3)' }}>✗</span>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl text-center"
          style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.3)' }}>
          <p className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
            If You Checked ANY Of These Boxes, You&apos;re Invited To Access The{' '}
            <span className="gradient-text-violet">21 LEADS IN 21 DAYS GPT SYSTEM</span>
          </p>
          <p className="text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
            Once the timer hits zero, this offer resets — don’t miss out!
          </p>
          <button onClick={() => onCTAClick('basic')}
            className="btn-green px-10 py-4 rounded-2xl text-base font-black font-display">
            Get Instant Access Now →
          </button>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>For Just $3 Only! (30 Days 100% Money Back Guarantee)</p>
        </motion.div>
      </div>
    </section>
  )
}

function BonusesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const bonuses = [
    { num: 1, title: '100+ High-Converting Lead Scripts', value: '$97', desc: 'Swipe-and-deploy scripts tested across 50+ niches. Cold DMs, LinkedIn messages, email openers, and more.' },
    { num: 2, title: 'AI Prompt Vault + Follow-Up Templates', value: '$197', desc: '500+ AI prompts specifically designed for lead generation, sales copy, and client acquisition.' },
    { num: 3, title: 'Funnel Swipe Files + Ad Copy Angles', value: '$297', desc: 'Complete funnel architecture from opt-in to close. High-converting ad copy angles for any niche.' },
  ]

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative" style={{ background: 'linear-gradient(160deg, rgba(139,92,246,0.08) 0%, rgba(59,130,246,0.05) 100%), var(--bg-base)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-8 md:mb-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--cta-primary)' }}>Act Fast — Limited Time</p>
          <h2 className="text-2xl md:text-4xl font-black font-display mb-3" style={{ color: 'var(--text-primary)' }}>
            Fast-Action <span className="gradient-text-violet">Bonuses</span>
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>These disappear when the timer hits zero</p>
        </motion.div>

        <div className="flex flex-col gap-3 md:gap-4">
          {bonuses.map((bonus, i) => (
            <motion.div key={bonus.num}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-start gap-3 md:gap-5 p-4 md:p-6 rounded-2xl"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)' }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black flex-shrink-0"
                style={{ background: 'rgba(139,92,246,0.12)', color: 'var(--cta-primary)', border: '1px solid rgba(139,92,246,0.25)' }}>
                #{bonus.num}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-1.5">
                  <h3 className="font-bold font-display text-sm" style={{ color: 'var(--text-primary)' }}>{bonus.title}</h3>
                  <span className="text-xs font-semibold line-through" style={{ color: 'var(--text-muted)' }}>Value: {bonus.value}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{bonus.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}
          className="mt-8 text-center py-6 rounded-2xl"
          style={{ background: 'rgba(139,92,246,0.06)', border: '1px dashed rgba(139,92,246,0.3)' }}>
          <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Total Bonus Value:{' '}
            <span className="text-3xl font-black font-display" style={{ color: 'var(--cta-primary)' }}>$591</span>
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Yours FREE when you join today</p>
        </motion.div>
      </div>
    </section>
  )
}

function FinalCTA({ onCTAClick }: { onCTAClick: (tier?: string) => void }) {
  return (
    <section className="py-10 md:py-20 px-4 md:px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.09) 0%, rgba(6,182,212,0.05) 100%), var(--bg-base)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />
      <div className="max-w-2xl mx-auto text-center relative z-10 flex flex-col items-center gap-6">
        <h2 className="text-2xl md:text-3xl font-black font-display" style={{ color: 'var(--text-primary)' }}>
          What Are You Waiting For?
        </h2>
        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          Every day you wait is another day without qualified leads. The system is ready. The price is $3. The guarantee is iron-clad. 21 leads in 21 days or your money back.
        </p>
        <button onClick={() => onCTAClick('basic')}
          className="btn-green px-10 py-4 rounded-2xl text-base font-black font-display inline-flex items-center gap-2">
          Final Call →
        </button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-10 px-6" style={{ background: 'var(--bg-base)', borderTop: '1px solid var(--bg-border)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm font-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>
          Admexo Viper Lead Engine | Copyright ©2026 | All Rights Reserved
        </p>
        <p className="text-xs leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
          This site is not a part of the Facebook website or Facebook Inc. FACEBOOK is a trademark of FACEBOOK, Inc.
          Results vary. We do not guarantee you will receive any specific results. We only guarantee that we will give
          you our tools to help increase the performance of your business or your money back.
        </p>
      </div>
    </footer>
  )
}
