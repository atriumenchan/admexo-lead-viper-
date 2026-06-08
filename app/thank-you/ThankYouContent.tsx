'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

const NAVY  = '#1e40af'
const GREEN = '#16a34a'
const DARK  = '#111827'
const GRAY  = '#6b7280'
const BORDER = '#e5e7eb'

const WA_SVG = (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="white" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.117 1.525 5.845L0 24l6.289-1.497A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.895 0-3.66-.52-5.168-1.42l-.37-.22-3.735.891.905-3.614-.24-.38A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
)

export default function ThankYouContent() {
  const params    = useSearchParams()
  const sessionId = params.get('session_id')
  const [name, setName] = useState('')

  useEffect(() => {
    setName(sessionStorage.getItem('lead_first_name') || '')
  }, [])

  const steps = [
    { emoji: '📧', title: 'Check Your Email', desc: 'Your access details and login link have been sent to your inbox. Check spam if you don\'t see it within 5 minutes.' },
    { emoji: '🚀', title: 'Start The System', desc: 'Follow the step-by-step modules inside the 30 Leads In 30 Days AI system. Everything is waiting for you.' },
    { emoji: '✅', title: 'Get Your First Leads', desc: 'Apply the frameworks and watch qualified leads start filling your calendar within days — not months.' },
  ]

  return (
    <div style={{ background: '#fff', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* Top accent bar */}
      <div style={{ height: 5, background: 'linear-gradient(90deg, #1e40af, #16a34a, #635bff)' }} />

      {/* Hero */}
      <div style={{ background: '#f0fdf4', borderBottom: `1px solid ${BORDER}`, padding: '48px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 72, lineHeight: 1, marginBottom: 20 }}>🎉</div>
        <h1 style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 900, fontSize: 'clamp(30px,6vw,48px)', color: DARK, marginBottom: 12 }}>
          {name ? `Welcome, ${name}!` : "You're In!"} Payment Confirmed!
        </h1>
        <p style={{ fontSize: 17, color: GREEN, fontWeight: 700, marginBottom: 8 }}>
          Your order is confirmed ✓ {sessionId && <span style={{ fontSize: 12, color: GRAY, fontWeight: 400 }}>· Session: {sessionId.slice(0, 20)}…</span>}
        </p>
        <p style={{ fontSize: 14, color: GRAY, maxWidth: 480, margin: '0 auto' }}>
          Welcome to the <strong style={{ color: NAVY }}>AI Lead Gen System</strong> family. Everything is being set up for you right now.
        </p>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '40px 20px' }}>

        {/* Order confirmed badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#f0fdf4', border: `1px solid #bbf7d0`, borderRadius: 12, padding: '14px 20px', marginBottom: 32 }}>
          <span style={{ fontSize: 22 }}>🛡️</span>
          <div>
            <p style={{ fontWeight: 700, fontSize: 14, color: GREEN }}>30-Day Money-Back Guarantee Active</p>
            <p style={{ fontSize: 12, color: GRAY, marginTop: 2 }}>Not satisfied? Email support@admexo.com within 30 days for a full refund. No questions asked.</p>
          </div>
        </div>

        {/* Next steps */}
        <h2 style={{ fontWeight: 800, fontSize: 22, color: DARK, marginBottom: 20, textAlign: 'center' }}>Here&apos;s What Happens Next</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36 }}>
          {steps.map((step, i) => (
            <div key={step.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '16px 20px', background: '#f8fafc', borderRadius: 12, border: `1px solid ${BORDER}` }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: NAVY, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 16, flexShrink: 0 }}>{i + 1}</div>
              <div>
                <p style={{ fontWeight: 700, fontSize: 15, color: DARK, marginBottom: 4 }}>{step.emoji} {step.title}</p>
                <p style={{ fontSize: 13, color: GRAY, lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div style={{ background: '#f0fdf4', border: `2px solid #bbf7d0`, borderRadius: 16, padding: '32px 24px', textAlign: 'center', marginBottom: 36 }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            {WA_SVG}
          </div>
          <h3 style={{ fontWeight: 800, fontSize: 20, color: DARK, marginBottom: 8 }}>Join Our Private WhatsApp Community</h3>
          <p style={{ fontSize: 13, color: GRAY, maxWidth: 380, margin: '0 auto 20px', lineHeight: 1.7 }}>
            Connect with other action-takers, get daily tips, share wins, and get direct support from the team.{' '}
            <strong style={{ color: GREEN }}>This is where the magic happens.</strong>
          </p>
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: GREEN, color: '#fff', fontWeight: 800, fontSize: 15, padding: '14px 32px', borderRadius: 10, textDecoration: 'none' }}>
            {WA_SVG} Join The Community Now →
          </a>
        </div>

        {/* Stripe receipt note */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: '#f8f8ff', border: `1px solid #c7d2fe`, borderRadius: 12, padding: '14px 20px', marginBottom: 36 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden style={{ flexShrink: 0, marginTop: 2 }}>
            <rect width="24" height="24" rx="4" fill="#635bff"/>
            <path d="M7 12l3 3 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>
            <p style={{ fontWeight: 700, fontSize: 13, color: '#4338ca' }}>Stripe Receipt Sent</p>
            <p style={{ fontSize: 12, color: GRAY, marginTop: 2 }}>A payment receipt from Stripe has been sent to your email. Keep it for your records.</p>
          </div>
        </div>

        {/* Support */}
        <div style={{ textAlign: 'center', padding: '20px 0', borderTop: `1px solid ${BORDER}` }}>
          <p style={{ fontSize: 13, color: GRAY, marginBottom: 6 }}>
            Questions? Reply to your confirmation email or reach out inside WhatsApp.
          </p>
          <p style={{ fontSize: 13, color: GRAY }}>
            Email support:{' '}
            <a href="mailto:support@admexo.com" style={{ color: NAVY, fontWeight: 700, textDecoration: 'none' }}>support@admexo.com</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '24px', textAlign: 'center', background: '#111' }}>
        <p style={{ color: '#94a3b8', fontSize: 12, marginBottom: 6 }}>Admexo Viper Lead Engine | Copyright ©2026 | All Rights Reserved</p>
        <p style={{ color: '#475569', fontSize: 11, maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
          This site is not a part of the Facebook website or Facebook Inc. FACEBOOK is a trademark of FACEBOOK, Inc. Results vary.
        </p>
      </footer>
    </div>
  )
}
