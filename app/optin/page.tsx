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
import Image from 'next/image'
import { CheckCircle2, BookOpen, Target, Cpu, PenTool, Zap, Star, Check } from 'lucide-react'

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
        <FeatureModules onCTAClick={openModal} />
        <Testimonials />
        <ConversionPanel onCTAClick={openModal} />
        <SocialProofBar />
        <WhatIsSection />
        <CheckAllBoxes onCTAClick={openModal} />
        <WhatYouGet />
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
  const inView = useInView(ref, { once: true, amount: 0.05 })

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

function FeatureModules({ onCTAClick }: { onCTAClick: (tier?: string) => void }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })
  const modules = [
    { icon: <BookOpen className="w-6 h-6" />, label: '21 Leads In 21 Days Masterclass' },
    { icon: <Target className="w-6 h-6" />,   label: 'Meta Ads Targeting Mastery Workshop' },
    { icon: <Cpu className="w-6 h-6" />,      label: 'n8n Lead Gen Automation Masterclass' },
    { icon: <PenTool className="w-6 h-6" />,  label: 'Canva Ad Creative Vault' },
    { icon: <Zap className="w-6 h-6" />,      label: 'AI Agent Bundle' },
  ]
  const bullets = [
    'Generate leads, post content, follow up, and close deals — without burnout',
    'Just answer 3 questions, copy your plan, and go live',
    'Grow your business — without paid tools or tech headaches',
    'Works with any AI tool — ChatGPT, Claude, Gemini & more — beginner friendly',
  ]
  const pills = ['One-Time Payment', 'No Monthly Fees', 'Works with Any AI Tool', 'Instant Access']
  return (
    <section ref={ref} className="py-10 md:py-16 px-4 md:px-6 relative" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--bg-border)' }}>
      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6 p-4 rounded-2xl" style={{ border: '1px solid rgba(249,115,22,0.25)', background: 'var(--bg-card)' }}>
          {modules.map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07 }}
              className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl text-center${i === modules.length - 1 && modules.length % 2 !== 0 ? ' col-span-2 md:col-span-1 md:col-start-2' : ''}`}
              style={{ border: '1px solid var(--bg-border)', minHeight: '5rem', maxHeight: '7rem' }}>
              <span style={{ color: '#F97316' }}>{m.icon}</span>
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{m.label}</span>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col gap-2 mb-6">
          {bullets.map((b, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.35 + i * 0.07 }}
              className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#10B981' }} />
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{b}</span>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-3">
          <button onClick={() => onCTAClick('basic')} className="btn-green w-full md:w-auto px-10 py-4 rounded-2xl text-base font-black font-display">
            Get Instant Access Now →
          </button>
          <div className="flex flex-wrap justify-center gap-2">
            {pills.map(p => (
              <span key={p} className="text-xs px-3 py-1 rounded-full" style={{ border: '1px solid rgba(249,115,22,0.3)', color: 'var(--text-secondary)' }}>{p}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ConversionPanel({ onCTAClick }: { onCTAClick: (tier?: string) => void }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })
  const checklist = [
    '4 Training Modules + Quick Setup Videos',
    'The Complete “21 Leads In 21 Days” Blueprint',
    'Done-For-You Funnel & Landing Page Templates',
    'AI Follow-Up Scripts + Prompt Vault',
    'Ad Copy + Lead Generation Framework',
    'Lead Tracking Dashboard + Appointment Calendar',
    'Lifetime Access — One-Time Purchase',
  ]
  const bonuses = [
    { label: 'BONUS #1: 100+ High-Converting Lead Scripts', value: '$97' },
    { label: 'BONUS #2: AI Prompt Vault + Follow-Up Templates', value: '$197' },
    { label: 'BONUS #3: Funnel Swipe Files + Ad Copy Angles', value: '$297' },
  ]
  return (
    <section ref={ref} className="py-10 md:py-16 px-4 md:px-6 relative" style={{ background: 'var(--bg-base)', borderTop: '1px solid var(--bg-border)' }}>
      <div className="max-w-xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="rounded-3xl overflow-hidden"
          style={{ border: '1px solid rgba(139,92,246,0.4)', boxShadow: '0 0 60px rgba(139,92,246,0.12)' }}>
          <div className="p-5 md:p-6 text-center" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.18) 0%, rgba(59,130,246,0.12) 100%), var(--bg-card)' }}>
            <h3 className="text-lg md:text-xl font-black font-display mb-1" style={{ color: 'var(--text-primary)' }}>
              Get Instant Access To The 21 Leads In 21 Days System
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Backed By A 30-Day Money Back Guarantee</p>
          </div>
          <div className="p-4" style={{ background: 'var(--bg-card)' }}>
            <Image src="/dashboard-mockup.png" alt="Dashboard" width={560} height={350}
              className="w-full h-auto rounded-xl mb-4"
              style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.4)' }} />
            <div className="text-center mb-4">
              <p className="text-sm line-through" style={{ color: 'var(--text-muted)' }}>Normally At $97</p>
              <p className="text-3xl font-black font-display" style={{ color: 'var(--text-primary)' }}>Now Only At <span style={{ color: '#10B981' }}>$3</span></p>
            </div>
            <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: 'var(--text-primary)' }}>Everything You Get Today</p>
            <div className="flex flex-col gap-2 mb-4">
              {checklist.map(item => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-4 h-4 flex-shrink-0" style={{ color: '#10B981' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
            <p className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: '#F97316' }}>Fast Action Bonuses:</p>
            <div className="flex flex-col gap-2 mb-5">
              {bonuses.map(b => (
                <div key={b.label} className="flex items-start gap-2 p-2 rounded-lg" style={{ background: 'var(--bg-elevated)' }}>
                  <Check className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#10B981' }} />
                  <div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{b.label}</span>
                    <span className="text-xs ml-2" style={{ color: '#F97316' }}>Value: {b.value}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center py-3 mb-4 rounded-xl" style={{ background: 'var(--bg-elevated)' }}>
              <p className="text-xs uppercase tracking-widest line-through mb-0.5" style={{ color: 'var(--text-muted)' }}>Total Value: $688 &bull; Regular Price: $97</p>
              <p className="text-sm font-bold uppercase tracking-wider mb-0" style={{ color: 'var(--text-secondary)' }}>Your Investment Today</p>
              <p className="text-4xl font-black font-display" style={{ color: '#10B981' }}>$3 <span className="text-base">— ONLY</span></p>
            </div>
            <button onClick={() => onCTAClick('basic')} className="btn-green w-full py-4 rounded-2xl text-base font-black font-display">
              Get Instant Access Now
            </button>
            <p className="text-xs text-center mt-2" style={{ color: 'var(--text-muted)' }}>For Just $3 Only! (30 Days 100% Money Back Guarantee)</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function WhatIsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })
  const features = [
    { icon: <Target className="w-5 h-5" />,    text: 'Identify your ideal audience & craft a winning offer' },
    { icon: <Zap className="w-5 h-5" />,       text: 'AI builds your funnel, ads & copy in minutes' },
    { icon: <CheckCircle2 className="w-5 h-5" />, text: 'Follow a proven system to generate 21+ leads monthly' },
    { icon: <Cpu className="w-5 h-5" />,       text: 'Complete start-to-finish lead gen — not just one piece' },
  ]
  return (
    <section ref={ref} className="py-10 md:py-16 px-4 md:px-6 relative" style={{ background: 'linear-gradient(160deg, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.04) 100%), var(--bg-surface)', borderTop: '1px solid var(--bg-border)' }}>
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-6">
          <h2 className="text-xl md:text-3xl font-black font-display mb-3" style={{ color: 'var(--text-primary)' }}>
            What is{' '}
            <span style={{ background: 'linear-gradient(135deg, #F97316, #FBBF24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              &ldquo;21 Leads in 21 Days AI Lead Gen System&rdquo;
            </span>
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            An AI-powered system that acts as your strategist, funnel builder, ad expert &amp; copywriter
            — helping business owners generate 21+ qualified leads every 21 days without cold outreach,
            paid agencies, or any tech skills needed.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--bg-border)' }}>
              <span className="flex-shrink-0 mt-0.5" style={{ color: '#F97316' }}>{f.icon}</span>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{f.text}</span>
            </motion.div>
          ))}
        </div>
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
