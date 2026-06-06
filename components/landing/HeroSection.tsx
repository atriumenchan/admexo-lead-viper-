'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Sparkles, CheckCircle2 } from 'lucide-react'

interface HeroSectionProps {
  onCTAClick: (tier?: string) => void
}

export function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="hero-bg noise-overlay relative overflow-hidden">
      {/* Background glow orbs */}
      <div className="glow-orb w-[500px] h-[400px] -top-20 left-1/2 -translate-x-1/2 opacity-60"
        style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.10) 0%, transparent 70%)' }} />
      <div className="glow-orb w-[300px] h-[300px] top-1/2 -right-20 opacity-40"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 pt-8 pb-12 md:py-20 lg:py-28 flex flex-col items-center text-center gap-5 md:gap-8">

        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge-pulse"
            style={{
              background: 'rgba(139,92,246,0.10)',
              border: '1px solid rgba(139,92,246,0.30)',
            }}>
            <Sparkles className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--cta-primary)' }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#A78BFA' }}>
              Limited Launch — Price Increases Soon
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col gap-3"
        >
          <h1
            className="font-display font-bold leading-[1.15] tracking-tight"
            style={{ fontSize: 'clamp(1.65rem, 3.8vw, 3rem)', color: 'var(--text-primary)' }}
          >
            Unlock Your{' '}
            <span className="gradient-text">Admexo Viper Lead Engine</span>
            {' '}That Fills Your Calendar With{' '}
            <span className="gradient-text-violet">21 Highly Qualified Leads</span>
            {' '}in Just 21 Days — And Helps You Build A Consistent{' '}
            <span style={{
              background: 'linear-gradient(135deg, #34D399, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>$5K–$15K/Month Business</span>
          </h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
          className="text-base leading-relaxed max-w-2xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          The complete done-for-you AI agent bundle that generates qualified leads,
          writes your funnel copy, and books appointments — on autopilot, starting today.
        </motion.p>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-5"
        >
          {[
            '30-Day Money-Back Guarantee',
            'Lifetime Access',
            'Instant Download',
          ].map(item => (
            <div key={item} className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--status-success)' }} />
              {item}
            </div>
          ))}
        </motion.div>

        {/* Social proof row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="flex -space-x-2">
            {['#8B5CF6','#3B82F6','#06B6D4','#10B981','#F59E0B'].map((c, i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                style={{ background: c, borderColor: 'var(--bg-base)' }}>
                {['M','S','J','A','K'][i]}
              </div>
            ))}
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>600+ business owners</span> already joined
          </p>
        </motion.div>

        {/* Divider */}
        <div className="w-full section-divider" />

        {/* Product showcase — real product image */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
          className="w-full max-w-3xl relative"
        >
          {/* Glow behind image */}
          <div className="absolute -inset-6 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.15) 0%, transparent 70%)', filter: 'blur(32px)' }} />

          <Image
            src="/product-bundle.png"
            alt="Admexo Viper Lead Engine — Complete AI Agent Bundle"
            width={960}
            height={540}
            priority
            className="relative w-full h-auto rounded-2xl"
            style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.12)' }}
          />

          {/* Floating tags */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
            className="absolute -top-3 right-6 px-3 py-1.5 rounded-lg text-xs font-bold hidden sm:block"
            style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(16,185,129,0.4)', color: '#10B981' }}>
            🛡️ 30-Day Guarantee
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.4 }}
            className="absolute -bottom-3 left-6 px-3 py-1.5 rounded-lg text-xs font-bold hidden sm:flex items-center gap-1.5"
            style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(59,130,246,0.35)', color: '#60A5FA' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Instant access on purchase
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
