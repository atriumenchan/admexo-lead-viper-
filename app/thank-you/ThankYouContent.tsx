'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Rocket, CheckCircle } from 'lucide-react'

export default function ThankYouContent() {
  const params = useSearchParams()
  const sessionId = params.get('session_id')
  const [, setVerified] = useState<boolean | null>(null)

  useEffect(() => {
    setVerified(!!sessionId)
  }, [sessionId])

  const steps = [
    { icon: <Mail className="w-5 h-5" style={{ color: 'var(--cta-primary)' }} />, title: 'Step 1: Check Your Email', desc: 'Your access details and login link have been sent to your inbox.' },
    { icon: <Rocket className="w-5 h-5" style={{ color: 'var(--accent-cyan)' }} />, title: 'Step 2: Start The System', desc: 'Follow the step-by-step modules inside the 21 Leads In 21 Days system.' },
    { icon: <CheckCircle className="w-5 h-5" style={{ color: 'var(--status-success)' }} />, title: 'Step 3: Get Your First Leads', desc: 'Apply the frameworks and watch qualified leads start filling your calendar.' },
  ]

  return (
    <div style={{ background: 'var(--bg-base)', minHeight: '100vh', color: 'var(--text-primary)' }}>
      <div style={{ height: '4px', background: 'linear-gradient(90deg, #8B5CF6, #3B82F6, #06B6D4)' }} />

      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
          className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mx-auto mb-6"
          style={{ background: 'rgba(16,185,129,0.12)', border: '2px solid rgba(16,185,129,0.4)' }}>
          🎉
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold font-display mb-4" style={{ color: 'var(--text-primary)' }}>
          You&apos;re In! 🎉
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-base mb-2" style={{ color: 'var(--text-secondary)' }}>
          Your order is confirmed. Welcome to the{' '}
          <span className="font-bold" style={{ color: 'var(--cta-primary)' }}>21 Leads In 21 Days</span> family!
        </motion.p>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
          Order confirmation has been sent to your email.
        </motion.p>

        <div className="w-16 h-1 mx-auto rounded-full mb-10" style={{ background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)' }} />

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h2 className="text-2xl font-bold font-display mb-6" style={{ color: 'var(--text-primary)' }}>Here&apos;s What Happens Next</h2>
          <div className="flex flex-col gap-4 mb-10">
            {steps.map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl text-left"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--bg-border)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)' }}>
                  {step.icon}
                </div>
                <div>
                  <p className="font-semibold font-display text-sm" style={{ color: 'var(--text-primary)' }}>{step.title}</p>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* WhatsApp */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
          className="rounded-2xl p-8 mb-12 text-center flex flex-col items-center gap-4"
          style={{ background: 'rgba(16,185,129,0.08)', border: '2px solid rgba(16,185,129,0.3)' }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl" style={{ background: '#16A34A' }}>
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.117 1.525 5.845L0 24l6.289-1.497A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.895 0-3.66-.52-5.168-1.42l-.37-.22-3.735.891.905-3.614-.24-.38A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
          </div>
          <h3 className="text-xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Join Our Private WhatsApp Community</h3>
          <p className="text-sm max-w-sm" style={{ color: 'var(--text-secondary)' }}>
            Connect with other action-takers, get daily tips, share wins, and get direct support from the team.{' '}
            <span className="font-semibold" style={{ color: 'var(--status-success)' }}>This is where the magic happens.</span>
          </p>
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white transition-all duration-200 hover:scale-105"
            style={{ background: '#16A34A' }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.117 1.525 5.845L0 24l6.289-1.497A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.895 0-3.66-.52-5.168-1.42l-.37-.22-3.735.891.905-3.614-.24-.38A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            Join The Community Now →
          </a>
        </motion.div>

        <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
          If you have any questions or need support, reply to your confirmation email or reach out to us inside the WhatsApp community.
        </p>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Need help? Email us at{' '}
          <a href="mailto:support@admexo.com" className="font-semibold" style={{ color: 'var(--cta-primary)' }}>support@admexo.com</a>
        </p>
      </div>

      <footer className="py-8 px-4 text-center" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--bg-border)', color: 'var(--text-muted)' }}>
        <p className="text-sm font-semibold mb-2 text-white">Admexo Viper Lead Engine | Copyright ©2026 | All Rights Reserved</p>
        <p className="text-xs leading-relaxed max-w-3xl mx-auto">
          This site is not a part of the Facebook website or Facebook Inc. FACEBOOK is a trademark of FACEBOOK, Inc. Results vary.
        </p>
      </footer>
    </div>
  )
}
