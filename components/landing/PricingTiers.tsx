'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface PricingTiersProps {
  onSelect: (tier: string) => void
}

const tiers = [
  {
    id: 'basic',
    name: 'Basic',
    price: 3,
    originalPrice: 97,
    badge: null,
    description: 'Get started with the core AI lead generation system',
    features: [
      '30 Leads In 30 Days AI Agent',
      'Plug & Play AI Agents',
      'Sales Machine System',
      '500+ Meta Ads Templates',
      'Done-For-You Vault Access',
      'Lifetime Updates',
    ],
    missing: ['Make.com & N8N Masterclass', 'Priority Support'],
    cta: 'Get Basic — $3',
    featured: false,
    accentColor: '#3B82F6',
  },
  {
    id: 'silver',
    name: 'Silver',
    price: 9,
    originalPrice: 197,
    badge: 'MOST POPULAR',
    description: 'The complete system for serious lead generators',
    features: [
      '30 Leads In 30 Days AI Agent',
      'Plug & Play AI Agents',
      'Sales Machine System',
      '500+ Meta Ads Templates',
      'Done-For-You Vault Access',
      'Make.com & N8N AI Masterclass',
      'Waalaxy LinkedIn Activation',
      'Canvas Ad Creative Vault',
      '100+ Lead Scripts & Templates',
      'Lifetime Updates + Support',
    ],
    missing: [],
    cta: 'Get Silver — $9',
    featured: true,
    accentColor: '#8B5CF6',
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 15,
    originalPrice: 450,
    badge: 'FULL ACCESS',
    description: 'Complete VIP experience with live coaching',
    features: [
      'Everything in Silver',
      'VIP Mastermind Access',
      'Live Strategy Calls (Monthly)',
      '1-on-1 Onboarding Session',
      'AI Lead Scoring & Qualification Bots',
      'LinkedIn Lead Hunter Chrome Extension',
      'Priority Support (24hr response)',
      'Tripwire & Booking Funnel Templates',
      'CRM Tracking & Ads Targeting System',
    ],
    missing: [],
    cta: 'Get Gold — $15',
    featured: false,
    accentColor: '#06B6D4',
  },
]

export function PricingTiers({ onSelect }: PricingTiersProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 px-6" style={{ background: 'var(--bg-base)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--cta-primary)' }}>
            Ready To Get Started?
          </p>
          <h2 className="text-2xl md:text-4xl font-black font-display mb-4" style={{ color: 'var(--text-primary)' }}>
            Choose Your <span className="gradient-text">Access Level</span>
          </h2>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            100% Risk-Free. 30-Day Money-Back Guarantee. One-Time Payment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-3xl overflow-hidden transition-all duration-300 ${tier.featured ? 'md:-mt-4' : ''}`}
              style={{
                background: tier.featured
                  ? `radial-gradient(ellipse at top, ${tier.accentColor}15 0%, transparent 60%), var(--bg-card)`
                  : 'var(--bg-card)',
                border: tier.featured
                  ? `2px solid ${tier.accentColor}60`
                  : `1px solid var(--bg-border)`,
                boxShadow: tier.featured
                  ? `0 0 60px ${tier.accentColor}20, 0 24px 80px rgba(0,0,0,0.4)`
                  : '0 8px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="text-center py-2.5 text-xs font-black uppercase tracking-widest"
                  style={{ background: tier.accentColor, color: 'white' }}>
                  ✦ {tier.badge}
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                {/* Tier name */}
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-base font-black font-display" style={{ color: 'var(--text-primary)' }}>
                    {tier.name}
                  </h3>
                  <div className="w-2 h-2 rounded-full" style={{ background: tier.accentColor, boxShadow: `0 0 8px ${tier.accentColor}` }} />
                </div>
                <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>{tier.description}</p>

                {/* Price */}
                <div className="mb-5 pb-5" style={{ borderBottom: '1px solid var(--bg-border)' }}>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black font-display" style={{ color: tier.accentColor }}>
                      ${tier.price}
                    </span>
                    <div>
                      <p className="text-sm line-through" style={{ color: 'var(--text-muted)' }}>
                        ${tier.originalPrice}
                      </p>
                      <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>one-time</p>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 flex-1 mb-6">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#10B981' }} />
                      {f}
                    </li>
                  ))}
                  {tier.missing.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm opacity-30" style={{ color: 'var(--text-muted)' }}>
                      <X className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span className="line-through">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onSelect(tier.id)}
                  className="w-full py-3.5 rounded-2xl font-bold text-sm font-display transition-all duration-200 cursor-pointer hover:opacity-90 hover:scale-[1.02]"
                  style={{
                    background: `linear-gradient(135deg, ${tier.accentColor}, ${tier.accentColor}CC)`,
                    color: 'white',
                    boxShadow: `0 0 24px ${tier.accentColor}40`,
                  }}
                >
                  {tier.cta} →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
