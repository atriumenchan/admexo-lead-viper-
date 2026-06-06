'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'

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

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 lg:py-28 flex flex-col items-center text-center gap-8">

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
            className="font-display font-bold leading-[1.1] tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--text-primary)' }}
          >
            Unlock Your{' '}
            <span className="gradient-text">AI-Powered System</span>
            <br />
            That Fills Your Calendar With{' '}
            <span className="gradient-text-violet">$1K–$18K Clients</span>
          </h1>
          <p
            className="font-display font-semibold"
            style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)' }}
          >
            And Helps You Build A{' '}
            <span style={{
              background: 'linear-gradient(135deg, #34D399, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Consistent $2M+ Business</span>
          </p>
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

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <Button variant="primary" size="xl" onClick={() => onCTAClick('basic')}
            className="font-display group">
            Get Instant Access — Only $3
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="ghost" size="xl" onClick={() => onCTAClick('silver')}
            className="font-display">
            View All Plans
          </Button>
        </motion.div>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-5"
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
          className="flex items-center gap-4"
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

        {/* Product showcase card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
          className="w-full max-w-3xl relative"
        >
          {/* Glow behind card */}
          <div className="absolute -inset-6 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.10) 0%, transparent 70%)', filter: 'blur(24px)' }} />

          <div className="relative rounded-3xl overflow-hidden"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.07)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.12)',
            }}>

            {/* Card top bar */}
            <div className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: '#EF4444' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: '#F59E0B' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: '#10B981' }} />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                Admexo Viper Lead Engine — Dashboard
              </span>
              <div className="w-16" />
            </div>

            {/* Metrics bar */}
            <div className="grid grid-cols-3 divide-x divide-white/5 px-0"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {[
                { label: 'Leads / Month',   value: '30+',  icon: <TrendingUp className="w-3.5 h-3.5" />, color: '#10B981' },
                { label: 'Business Owners', value: '600+', icon: <Users className="w-3.5 h-3.5" />,      color: '#8B5CF6' },
                { label: 'Total Generated', value: '$2M+', icon: <Zap className="w-3.5 h-3.5" />,        color: '#06B6D4' },
              ].map((m, i) => (
                <div key={i} className="flex flex-col items-center gap-1 py-4 px-4"
                  style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                  <div className="flex items-center gap-1.5" style={{ color: m.color }}>
                    {m.icon}
                    <span className="text-sm font-bold font-display">{m.value}</span>
                  </div>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{m.label}</span>
                </div>
              ))}
            </div>

            {/* Module grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-5">
              {[
                { icon: '📊', title: '30 Leads in 30 Days',    tag: 'CORE',  color: '#3B82F6' },
                { icon: '🤖', title: 'Plug & Play AI Agents',  tag: 'CORE',  color: '#8B5CF6' },
                { icon: '🚀', title: 'Sales Machine System',    tag: 'CORE',  color: '#06B6D4' },
                { icon: '⚡', title: 'Make.com + N8N',          tag: 'BONUS', color: '#10B981' },
                { icon: '💼', title: 'LinkedIn Activation',     tag: 'BONUS', color: '#F59E0B' },
                { icon: '📄', title: 'DFY Vault (14 folders)',  tag: 'VAULT', color: '#EC4899' },
              ].map((mod) => (
                <div key={mod.title}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: `${mod.color}0D`, border: `1px solid ${mod.color}1A` }}>
                  <span className="text-lg flex-shrink-0">{mod.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{mod.title}</p>
                    <span className="text-[9px] font-bold uppercase tracking-wider"
                      style={{ color: mod.color }}>{mod.tag}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Price strip */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 mx-5 mb-5 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(59,130,246,0.08))',
                border: '1px solid rgba(139,92,246,0.20)',
              }}>
              <div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Was</p>
                <p className="text-sm font-semibold line-through" style={{ color: 'var(--text-muted)' }}>$450</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Today only</span>
                <span className="text-3xl font-black font-display" style={{ color: 'var(--cta-primary)' }}>$3</span>
              </div>
              <button onClick={() => onCTAClick('basic')}
                className="btn-primary px-5 py-2.5 rounded-xl text-sm font-bold font-display flex-shrink-0">
                Get Access →
              </button>
            </div>
          </div>

          {/* Floating tags */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.4 }}
            className="absolute -top-3 right-6 px-3 py-1.5 rounded-lg text-xs font-bold"
            style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(16,185,129,0.4)', color: '#10B981' }}>
            🛡️ 30-Day Guarantee
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.4 }}
            className="absolute -bottom-3 left-6 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"
            style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(59,130,246,0.35)', color: '#60A5FA' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Instant access on purchase
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
