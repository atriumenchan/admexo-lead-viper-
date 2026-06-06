'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2, X, Star } from 'lucide-react'

interface PricingTiersProps {
  onSelect: (tier: string) => void
}

const tiers = [
  {
    id: 'basic',
    name: 'AI Lead System\nBasic',
    price: 3,
    originalPrice: 197,
    badge: null,
    features: [
      '21 Qualified Leads in 21 Days System',
      'AI Lead Generation Training (Basic)',
      'Done-For-You Lead Magnet Template',
      'Email Swipe Copy (3 emails)',
      'Basic Canva Ad Templates',
      '100% Iron Clad 30-Day Money Back Guarantee',
      'Instant Download Access',
      'Basic Customization Options',
      'Video Tutorials (Basic)',
      'Monthly Support Access',
    ],
    missing: [
      'Advanced AI Lead Generation Training',
      'Done-For-You Facebook Ad Campaigns',
      'LinkedIn Outreach Automation Scripts',
      '30-Day Step-By-Step Action Plan',
      'Weekly Live Q&A Calls',
      'Private Community Access',
      'Commercial Use License',
      'Unlimited Client Use',
      'Fast Action Bonuses',
      'Step By Step Training',
      'Early Access to New AI Updates',
    ],
    vipBonuses: [],
    cta: 'BUY NOW',
    featured: false,
    ctaColor: '#10B981',
    accentColor: '#3B82F6',
  },
  {
    id: 'gold',
    name: 'AI Lead System\nGold',
    price: 15,
    originalPrice: 457,
    badge: '★ MOST POPULAR — 87% CHOOSE THIS',
    features: [
      '21 Qualified Leads in 21 Days System',
      'Advanced AI Lead Generation Training',
      'Done-For-You Lead Magnet Template',
      'Email Swipe Copy (10 emails)',
      'Premium Canva Ad Templates',
      'Advanced AI Prospecting Scripts',
      'Done-For-You Facebook Ad Campaigns',
      'LinkedIn Outreach Automation Scripts',
      '30-Day Step-By-Step Action Plan',
      'Weekly Live Q&A Calls',
      'Private Community Access',
      'Commercial Use License',
      'Unlimited Client Use',
      'Fast Action Bonuses',
      'Step By Step Training (Advanced)',
      'Early Access to New AI Updates',
      '100% Iron Clad 30-Day Money Back Guarantee',
      'Instant Download Access',
      'Lifetime Access',
    ],
    missing: [],
    vipBonuses: [
      'VIP BONUS 1 – AI Appointment Setter Scripts (Value $297)',
      'VIP BONUS 2 – Ultimate Lead Gen Starter Guide (Value $197)',
      'VIP BONUS 3 – ChatGPT Prompts for Client Outreach (Value $297)',
      'VIP BONUS 4 – Stock Photos & Ad Creatives Pack (Value $497)',
      'VIP BONUS 5 – Guide For $10K/Month Agency (Value $297)',
      'VIP BONUS 6 – 500+ AI Business Prompts (Value $397)',
      'VIP BONUS 7 – Commercial Use License (Value $697)',
    ],
    cta: 'BUY NOW',
    featured: true,
    ctaColor: '#8B5CF6',
    accentColor: '#8B5CF6',
  },
  {
    id: 'silver',
    name: 'AI Lead System\nSilver',
    price: 9,
    originalPrice: 297,
    badge: null,
    features: [
      '21 Qualified Leads in 21 Days System',
      'AI Lead Generation Training (Intermediate)',
      'Done-For-You Lead Magnet Template',
      'Email Swipe Copy (7 emails)',
      'Standard Canva Ad Templates',
      'Advanced AI Prospecting Scripts',
      'LinkedIn Outreach Automation Scripts',
      '30-Day Money Back Guarantee',
      'Step By Step Training',
      '100% Iron Clad 30-Day Money Back Guarantee',
      'Instant Download Access',
    ],
    missing: [
      'Done-For-You Facebook Ad Campaigns',
      'Weekly Live Q&A Calls',
      'Private Community Access',
      'Commercial Use License',
      'Unlimited Client Use',
      'Early Access to New AI Updates',
    ],
    vipBonuses: [
      'VIP BONUS 1 – Lead Gen Starter Guide (Value $197)',
      'VIP BONUS 2 – ChatGPT Prompts for Client Outreach (Value $297)',
      'VIP BONUS 3 – Stock Photos & Ad Creatives Pack (Value $497)',
      'VIP BONUS 4 – 500+ AI Business Prompts (Value $397)',
    ],
    cta: 'BUY NOW',
    featured: false,
    ctaColor: '#10B981',
    accentColor: '#8B5CF6',
  },
]

export function PricingTiers({ onSelect }: PricingTiersProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" ref={ref} className="py-12 md:py-24 px-3 md:px-4" style={{ background: 'var(--bg-base)' }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-14"
        >
          <h2 className="text-2xl md:text-4xl font-black font-display mb-3" style={{ color: 'var(--text-primary)' }}>
            Ready To Get Started?
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Pick the plan that best suits your requirements right now…
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-2xl overflow-hidden ${tier.featured ? 'md:-mt-4 md:mb-0' : 'md:mt-2'}`}
              style={{
                background: '#FFFFFF',
                border: tier.featured ? `3px solid ${tier.accentColor}` : '2px solid #E5E7EB',
                boxShadow: tier.featured
                  ? `0 0 0 4px ${tier.accentColor}22, 0 24px 60px rgba(0,0,0,0.35)`
                  : '0 8px 30px rgba(0,0,0,0.15)',
              }}
            >
              {/* Featured badge */}
              {tier.badge && (
                <div className="text-center py-2.5 text-xs font-black uppercase tracking-wide"
                  style={{ background: tier.accentColor, color: 'white', letterSpacing: '0.08em' }}>
                  {tier.badge}
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">

                {/* Tier name */}
                <h3 className="text-lg font-black font-display mb-4 leading-tight"
                  style={{ color: '#111827', whiteSpace: 'pre-line' }}>
                  {tier.name}
                </h3>

                {/* Price block */}
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-sm font-semibold line-through" style={{ color: '#9CA3AF' }}>
                    ${tier.originalPrice}
                  </span>
                  <span className="text-4xl font-black font-display" style={{ color: '#111827' }}>
                    ${tier.price}
                  </span>
                </div>
                <div className="h-px mb-4" style={{ background: '#E5E7EB' }} />

                {/* Features */}
                <ul className="flex flex-col gap-2 mb-4">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-xs leading-snug" style={{ color: '#374151' }}>
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: '#10B981' }} />
                      {f}
                    </li>
                  ))}
                  {tier.missing.map(f => (
                    <li key={f} className="flex items-start gap-2 text-xs leading-snug opacity-40" style={{ color: '#6B7280' }}>
                      <X className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-red-400" />
                      <span className="line-through">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* VIP Bonuses */}
                {tier.vipBonuses.length > 0 && (
                  <div className="mb-5 p-3 rounded-xl"
                    style={{ background: '#F5F3FF', border: '1px solid #DDD6FE' }}>
                    <p className="text-[10px] font-black uppercase tracking-widest mb-2"
                      style={{ color: '#6D28D9' }}>
                      ★ EXCLUSIVE VIP BONUSES ★
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {tier.vipBonuses.map(b => (
                        <li key={b} className="flex items-start gap-1.5 text-[10px] leading-tight"
                          style={{ color: '#5B21B6' }}>
                          <Star className="w-2.5 h-2.5 mt-0.5 flex-shrink-0 fill-current" style={{ color: '#8B5CF6' }} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Only $X callout */}
                <p className="text-center text-2xl font-black font-display mb-3" style={{ color: '#111827' }}>
                  Only ${tier.price}
                </p>

                {/* CTA */}
                <button
                  onClick={() => onSelect(tier.id)}
                  className="w-full py-4 rounded-xl font-black text-base font-display transition-all duration-200 cursor-pointer hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: tier.ctaColor,
                    color: 'white',
                    boxShadow: `0 4px 20px ${tier.ctaColor}55`,
                  }}
                >
                  {tier.cta}
                </button>

                {/* Guarantee note */}
                <p className="text-center text-[10px] mt-2" style={{ color: '#9CA3AF' }}>
                  Risk Free · 30 Days Money Back Guarantee
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
