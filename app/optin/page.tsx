'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { OptinModal } from '@/components/checkout/OptinStep'

// ── Color tokens ─────────────────────────────────────────────────────────────
const NAVY  = '#1e40af'
const GREEN = '#16a34a'
const DARK  = '#0f172a'
const DARK2 = '#1e293b'
const LIGHT = '#f8fafc'
const BORDER = '#e2e8f0'
const TEXT  = '#0f172a'
const GRAY  = '#475569'
const MUTED = '#94a3b8'

// ── Countdown hook ────────────────────────────────────────────────────────────
function useTimer() {
  const [t, setT] = useState({ days: '00', hrs: '00', mins: '29', secs: '59' })
  useEffect(() => {
    const KEY = 'viper_end'
    let end = parseInt(localStorage.getItem(KEY) || '0', 10)
    if (!end || end < Date.now()) {
      end = Date.now() + 30 * 60 * 1000
      localStorage.setItem(KEY, String(end))
    }
    const tick = () => {
      const d = Math.max(0, end - Date.now())
      const pad = (n: number) => String(n).padStart(2, '0')
      setT({ days: pad(Math.floor(d / 86400000)), hrs: pad(Math.floor((d % 86400000) / 3600000)), mins: pad(Math.floor((d % 3600000) / 60000)), secs: pad(Math.floor((d % 60000) / 1000)) })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return t
}
type Timer = ReturnType<typeof useTimer>

// ── TimerDisplay ──────────────────────────────────────────────────────────────
function TimerDisplay({ t, dark = false }: { t: Timer; dark?: boolean }) {
  const bg = dark ? DARK2 : DARK
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
      {(['days', 'hrs', 'min', 'sec'] as const).map((lbl, i) => {
        const val = [t.days, t.hrs, t.mins, t.secs][i]
        return (
          <div key={lbl} style={{ textAlign: 'center' }}>
            <div style={{ background: bg, color: '#fff', fontWeight: 900, fontSize: 22, borderRadius: 6, padding: '6px 12px', minWidth: 52, fontFamily: 'monospace' }}>{val}</div>
            <div style={{ fontSize: 10, color: MUTED, textTransform: 'uppercase', marginTop: 2 }}>{lbl}</div>
          </div>
        )
      })}
    </div>
  )
}

// ── GreenCTA ──────────────────────────────────────────────────────────────────
function GreenCTA({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ background: GREEN, color: '#fff', fontWeight: 800, fontSize: 18, padding: '16px 20px', borderRadius: 8, border: 'none', cursor: 'pointer', width: '100%', display: 'block', lineHeight: 1.3, textAlign: 'center' }}>
      Get Instant Access Now
      <div style={{ fontSize: 13, fontWeight: 400, marginTop: 4 }}>For Just $3 Only! (30 Days 100% Money Back Guarantee)</div>
    </button>
  )
}

// ── 1. TOP BAR ────────────────────────────────────────────────────────────────
const TimerBoxes = ({ t }: { t: Timer }) => (
  <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
    {(['days', 'hrs', 'min', 'sec'] as const).map((lbl, i) => (
      <div key={lbl} style={{ textAlign: 'center' }}>
        <div style={{ background: '#fff', color: NAVY, fontWeight: 900, fontSize: 15, borderRadius: 4, padding: '2px 6px', minWidth: 32, fontFamily: 'monospace' }}>{[t.days, t.hrs, t.mins, t.secs][i]}</div>
        <div style={{ fontSize: 9, color: '#bfdbfe', textTransform: 'uppercase', marginTop: 1 }}>{lbl}</div>
      </div>
    ))}
  </div>
)
const TopBarCTA = ({ onCTA }: { onCTA: () => void }) => (
  <button onClick={onCTA} style={{ background: GREEN, color: '#fff', fontWeight: 700, fontSize: 11, padding: '7px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', lineHeight: 1.3, textAlign: 'center', flexShrink: 0 }}>
    Get AI Lead System For $3<br /><span style={{ fontWeight: 400, fontSize: 10 }}>30 Days Money Back Guarantee</span>
  </button>
)
function TopBar({ onCTA, t }: { onCTA: () => void; t: Timer }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999, background: NAVY, color: '#fff' }}>
      {/* Mobile: 2-row */}
      <div className="md:hidden">
        <div style={{ textAlign: 'center', padding: '4px 12px', fontSize: 12, fontWeight: 700, lineHeight: 1.4 }}>
          ⚠️ ATTENTION! PRICE GOES UP WHEN TIMER HITS 0!<br />+ BONUSES WORTH $2.5K EXPIRES IN...
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 12px', gap: 8 }}>
          <TimerBoxes t={t} />
          <TopBarCTA onCTA={onCTA} />
        </div>
      </div>
      {/* Desktop: single row */}
      <div className="hidden md:flex" style={{ alignItems: 'center', justifyContent: 'space-between', padding: '8px 24px', gap: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.4, flex: 1 }}>
          ⚠️ ATTENTION! PRICE GOES UP WHEN TIMER HITS 0! + BONUSES WORTH $2.5K EXPIRES IN...
        </div>
        <TimerBoxes t={t} />
        <TopBarCTA onCTA={onCTA} />
      </div>
    </div>
  )
}

// ── 2. HERO ───────────────────────────────────────────────────────────────────
function Hero({ onCTA }: { onCTA: () => void }) {
  return (
    <section style={{ background: '#fff', padding: '32px 20px 24px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ background: NAVY, color: '#fff', borderRadius: 24, padding: '8px 16px', fontSize: 13, fontWeight: 700, textAlign: 'center', marginBottom: 20 }}>
          Attention Coaches, Consultants &amp; Local Businesses Who’re Tired Of Unqualified, Time-Wasting Leads...
        </div>
        <h1 style={{ fontSize: 'clamp(26px, 4.5vw, 58px)', fontWeight: 900, lineHeight: 1.2, color: TEXT, textAlign: 'center', marginBottom: 16, fontFamily: 'DM Sans, sans-serif' }}>
          Unlock Your AI Lead System That Fills Your Calendar With{' '}
          <span style={{ color: NAVY }}>21 Highly Qualified Leads in Just 21 Days</span>{' '}
          — And Helps You Build A Consistent{' '}
          <span style={{ color: NAVY }}>$5K–$15K/Month Business</span>
        </h1>
        <p style={{ color: GRAY, textAlign: 'center', fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>
          This AI Agent Builds Proven Funnels, Write Ads &amp; Automate Follow-Up In Just 10 Minutes So You Can Go From 0 Leads → 21 Qualified Conversations → Booked Calls → New Clients In 21 Days — Without Cold Outreach, Webinars, Referrals, Or Any Tech Skills Needed.
        </p>
        <div style={{ borderRadius: 12, overflow: 'hidden', marginBottom: 24, background: DARK }}>
          <Image src="/product-bundle.png" alt="21 Leads In 21 Days AI Lead System" width={640} height={360} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
      </div>
    </section>
  )
}

// ── 3. FEATURE MODULES ───────────────────────────────────────────────────────
const MODULES = [
  { icon: '📖', label: '21 Leads In 21 Days Masterclass' },
  { icon: '🎯', label: 'Meta Ads Targeting Mastery Workshop' },
  { icon: '🤖', label: 'n8n Lead Gen Automation Masterclass' },
  { icon: '🎨', label: 'Canva Ad Creative Vault' },
  { icon: '⚡', label: 'AI Agent Bundle' },
]
const BULLETS = [
  'Generate leads, post content, follow up, and close deals — without burnout',
  'Just answer 3 questions, copy your plan, and go live',
  'Grow your coaching, consulting, or agency business — without paid tools or tech headaches',
  'Works with any AI tool — ChatGPT, Claude, Gemini & more — beginner friendly',
]
const PILLS = ['One-Time Payment', 'No Monthly Fees', 'Works with Any AI Tool', 'Instant Access']

function FeatureModules({ onCTA, t }: { onCTA: () => void; t: Timer }) {
  return (
    <section style={{ background: LIGHT, padding: '24px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ marginBottom: 16 }}><GreenCTA onClick={onCTA} /></div>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: TEXT, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>OFFER EXPIRES IN:</div>
          <TimerDisplay t={t} />
        </div>
        <div style={{ border: `2px solid ${NAVY}`, borderRadius: 12, padding: 12, background: '#fff', margin: '20px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {MODULES.map((m, i) => (
              <div key={m.label} style={{ border: `1px solid ${BORDER}`, borderRadius: 10, padding: '14px 10px', textAlign: 'center', background: '#fff', gridColumn: i === MODULES.length - 1 && MODULES.length % 2 !== 0 ? '1 / -1' : undefined }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{m.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: TEXT, lineHeight: 1.3 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
          {BULLETS.map((b, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ color: GREEN, fontSize: 18, flexShrink: 0, marginTop: 1 }}>✓</span>
              <span style={{ color: GRAY, fontSize: 14, lineHeight: 1.5 }}>{b}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
          {PILLS.map(p => (
            <span key={p} style={{ border: `1px solid ${NAVY}`, color: NAVY, borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 500 }}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── 4. EARLY TESTIMONIALS ────────────────────────────────────────────────────
const EARLY_TESTI = [
  {
    name: 'Sarah', initial: 'S', color: '#7c3aed',
    quote: [
      '“Booked 11 qualified calls in the first 9 days using this system.',
      'I was spending weeks trying to get people interested and nothing worked consistently. After setting up the funnel and follow-up system, leads started coming in automatically.',
      'Already closed 2 new clients and made $4,800.”',
    ],
    reaction: '❤️ 7',
  },
  {
    name: 'Michael', initial: 'M', color: '#0369a1',
    quote: [
      '“Honestly didn’t expect this to work this fast.',
      'Within 2 weeks I had 34 qualified leads, 14 booked calls and signed my first high-ticket client for $2,500.',
      'The best part is I barely spend 15 minutes a day now.”',
    ],
    reaction: '🔥 11',
  },
]

function EarlyTestimonials({ onCTA }: { onCTA: () => void }) {
  return (
    <section style={{ background: '#fff', padding: '32px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <p style={{ color: GRAY, fontSize: 13, marginBottom: 12 }}>Start Getting Qualified Leads in Days Not Months</p>
          <div style={{ borderRadius: 12, overflow: 'hidden', background: DARK, marginBottom: 20 }}>
            <Image src="/dashboard-mockup.png" alt="Lead Dashboard" width={640} height={380} style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
          <h2 style={{ fontSize: 'clamp(20px, 5vw, 28px)', fontWeight: 900, color: NAVY, fontFamily: 'DM Sans, sans-serif' }}>Real Results From Clients</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          {EARLY_TESTI.map(item => (
            <div key={item.name} style={{ border: `1px solid ${BORDER}`, borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: item.color, color: '#fff', fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.initial}</div>
                <div style={{ fontWeight: 700, fontSize: 16, color: TEXT }}>{item.name}</div>
              </div>
              <div style={{ color: NAVY, fontSize: 14, lineHeight: 1.7 }}>
                {item.quote.map((line, i) => <p key={i} style={{ margin: '0 0 6px' }}>{line}</p>)}
              </div>
              <div style={{ marginTop: 10, fontSize: 15 }}>{item.reaction}</div>
            </div>
          ))}
        </div>
        <GreenCTA onClick={onCTA} />
      </div>
    </section>
  )
}

// ── 5. CONVERSION PANEL ──────────────────────────────────────────────────────
const CHECKLIST = [
  '4 Training Modules + Quick Setup Videos',
  'The Complete “21 Leads In 21 Days” Blueprint',
  'Done-For-You Funnel & Landing Page Templates',
  'AI Follow-Up Scripts + Prompt Vault',
  'Ad Copy + Lead Generation Framework',
  'Lead Tracking Dashboard + Appointment Calendar',
  'Lifetime Access — One-Time Purchase',
]
const FAST_BONUSES = [
  { label: 'BONUS #1: 100+ High-Converting Lead Scripts', value: '$97' },
  { label: 'BONUS #2: AI Prompt Vault + Follow-Up Templates', value: '$197' },
  { label: 'BONUS #3: Funnel Swipe Files + Ad Copy Angles', value: '$297' },
]

function ConversionPanel({ onCTA }: { onCTA: () => void }) {
  return (
    <section style={{ background: NAVY, padding: '32px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontWeight: 900, fontSize: 'clamp(18px, 5vw, 26px)', textAlign: 'center', marginBottom: 6, fontFamily: 'DM Sans, sans-serif' }}>
          Get Instant Access To The 21 Leads In 21 Days System
        </h2>
        <p style={{ color: '#bfdbfe', textAlign: 'center', fontSize: 13, marginBottom: 20 }}>Backed By A 30-Day Money Back Guarantee</p>
        <div style={{ borderRadius: 12, overflow: 'hidden', marginBottom: 16, background: DARK }}>
          <Image src="/dashboard-mockup.png" alt="Dashboard" width={640} height={380} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ color: '#bfdbfe', fontSize: 14, textDecoration: 'line-through', marginBottom: 4 }}>Normally At $97</div>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: 28, fontFamily: 'DM Sans, sans-serif' }}>Now Only At <span style={{ color: '#4ade80', fontSize: 36 }}>$3</span></div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>EVERYTHING YOU GET TODAY</div>
          {CHECKLIST.map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
              <span style={{ color: '#4ade80', fontSize: 16, flexShrink: 0 }}>✓</span>
              <span style={{ color: '#e2e8f0', fontSize: 14 }}>{item}</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 16, marginBottom: 20 }}>
          <div style={{ color: '#fbbf24', fontWeight: 900, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>FAST ACTION BONUSES:</div>
          {FAST_BONUSES.map(b => (
            <div key={b.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
              <span style={{ color: '#4ade80', fontSize: 16, flexShrink: 0 }}>✓</span>
              <div>
                <div style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 600 }}>{b.label}</div>
                <div style={{ color: '#fbbf24', fontSize: 13 }}>Value: {b.value}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{ color: '#bfdbfe', fontSize: 13, textTransform: 'uppercase' }}>TOTAL VALUE: $688</div>
          <div style={{ color: '#bfdbfe', fontSize: 13, textDecoration: 'line-through' }}>REGULAR PRICE: $97</div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 14, textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>YOUR INVESTMENT TODAY</div>
          <div style={{ color: '#4ade80', fontWeight: 900, fontSize: 48, fontFamily: 'DM Sans, sans-serif', lineHeight: 1 }}>$3 <span style={{ fontSize: 18, color: '#fff' }}>— ONLY</span></div>
        </div>
        <GreenCTA onClick={onCTA} />
      </div>
    </section>
  )
}

// ── 6. STATS ─────────────────────────────────────────────────────────────────
const OUTCOME_STATS = [
  { val: '24', label: 'Qualified Leads in 14 days using one funnel' },
  { val: '10', label: 'Sales Calls Booked in a week — zero manual effort' },
  { val: '20 min', label: 'Full Funnel Built in 20 minutes flat' },
  { val: '72%', label: 'Ad Cost Reduced using GPT targeting prompts' },
  { val: '$1,900/mo', label: 'Agency replaced with one smart AI system' },
  { val: '100–150', label: 'Appointments on automation each month' },
]
const BIG_STATS = [
  { val: '$2M+', label: 'Revenue Generated' },
  { val: '600+', label: 'Trained Coaches & Agencies' },
  { val: '$700K', label: 'Revenue Generated' },
]

function Stats() {
  return (
    <section style={{ background: DARK, padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontWeight: 900, fontSize: 'clamp(20px,5vw,28px)', textAlign: 'center', marginBottom: 24, fontFamily: 'DM Sans, sans-serif' }}>
          Results Clients Are Already Seeing
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 40 }}>
          {OUTCOME_STATS.map(s => (
            <div key={s.val} style={{ border: '1px solid #334155', borderRadius: 10, padding: 14, background: DARK2 }}>
              <div style={{ color: '#60a5fa', fontWeight: 900, fontSize: 22, fontFamily: 'DM Sans, sans-serif', marginBottom: 4 }}>{s.val}</div>
              <div style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.4 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <h3 style={{ color: '#fff', fontWeight: 900, fontSize: 22, textAlign: 'center', marginBottom: 20, fontFamily: 'DM Sans, sans-serif' }}>
          This System Has Been Able To...
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {BIG_STATS.map(s => (
            <div key={s.val} style={{ border: '1px solid #334155', borderRadius: 10, padding: '20px 16px', background: DARK2, textAlign: 'center' }}>
              <div style={{ color: '#60a5fa', fontWeight: 900, fontSize: 42, fontFamily: 'DM Sans, sans-serif' }}>{s.val}</div>
              <div style={{ color: '#e2e8f0', fontSize: 15 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── 7. WHAT IS ───────────────────────────────────────────────────────────────
const WHAT_IS_FEATURES = [
  { icon: '🎯', text: 'Identify your ideal audience & craft a winning offer' },
  { icon: '⚡', text: 'AI builds your funnel, ads & copy in minutes' },
  { icon: '📈', text: 'Follow a proven system to generate 21+ leads monthly' },
  { icon: '🚀', text: 'Complete start-to-finish lead gen — not just one piece' },
]

function WhatIsSection() {
  return (
    <section style={{ background: '#fff', padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(20px,5vw,28px)', color: TEXT, marginBottom: 12, fontFamily: 'DM Sans, sans-serif' }}>
          What is <span style={{ color: NAVY }}>“21 Leads in 21 Days AI Lead Gen System”</span>
        </h2>
        <p style={{ color: GRAY, fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
          An AI-powered system that acts as your strategist, funnel builder, ad expert &amp; copywriter — helping coaches, consultants, and agencies generate 21+ qualified leads every month with a clear, repeatable plan.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {WHAT_IS_FEATURES.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', border: `1px solid ${BORDER}`, borderRadius: 10, background: LIGHT }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{f.icon}</div>
              <span style={{ color: GRAY, fontSize: 15, lineHeight: 1.4 }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── 8. CHECK ALL BOXES ───────────────────────────────────────────────────────
const PAINS = [
  'Struggling to attract consistent, qualified leads?',
  "Tired of paying agencies that don’t deliver?",
  'Want proven funnels, copy, and targeting ready to use?',
  "Don’t have time or want to manage complex systems?",
  '“Quick fixes” that never worked long-term?',
  'Ready to automate your client generation process?',
]

function CheckAllBoxes({ onCTA, t }: { onCTA: () => void; t: Timer }) {
  return (
    <section style={{ background: LIGHT, padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(20px,5vw,28px)', color: TEXT, textAlign: 'center', marginBottom: 24, fontFamily: 'DM Sans, sans-serif' }}>
          Check All Boxes Where Your Answer Is <span style={{ color: NAVY }}>YES!</span>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
          {PAINS.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 16px', border: `1px solid ${BORDER}`, borderRadius: 10, background: '#fff' }}>
              <span style={{ color: '#dc2626', fontSize: 18, flexShrink: 0 }}>⊗</span>
              <span style={{ color: GRAY, fontSize: 14, lineHeight: 1.5 }}>{p}</span>
            </div>
          ))}
        </div>
        <div style={{ border: `2px solid ${NAVY}`, borderRadius: 12, padding: 20, textAlign: 'center', marginBottom: 20, background: '#fff' }}>
          <p style={{ fontWeight: 800, fontSize: 15, color: TEXT, marginBottom: 6 }}>
            If You Checked ANY Of These Boxes, You’re Invited To Access The{' '}
            <span style={{ color: NAVY }}>21 LEADS IN 21 DAYS GPT SYSTEM</span>
          </p>
          <p style={{ color: MUTED, fontSize: 13, marginBottom: 16 }}>Once the timer hits zero, this offer resets — don’t miss out!</p>
          <div style={{ fontSize: 12, fontWeight: 700, color: TEXT, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>OFFER EXPIRES IN:</div>
          <TimerDisplay t={t} />
        </div>
        <GreenCTA onClick={onCTA} />
      </div>
    </section>
  )
}

// ── 9. WHAT YOU GET ──────────────────────────────────────────────────────────
const BUNDLE_CARDS = [
  { title: 'Funnel Builder Blueprint', items: ['AI Funnel Architect (Lead Magnet + VSL + Call Funnel)', 'Landing Page Copy Generator GPT', 'Offer Positioning Optimizer (Nermala Formula)', 'Funnel Flow Visual Planner', 'Done-For-You Copy Planner'] },
  { title: 'Meta Ads Strategy Builder', items: ['3 Proven Meta Ad Copy Frameworks', 'Audience Targeting + Lookalike Generator GPT', 'Ad Budget Split Testing System', 'Retargeting Ad Builder', 'Creative Direction & Hook Prompts', 'Campaign Tracking Dashboard'] },
  { title: 'Sales & Monetization Agents', items: ['Sales Call Script GPT', 'Offer Builder GPT (Various Models)', 'Multi-Funnel Client Script GPT', 'Proposal & Pricing GPT', 'Follow-Up Email + DM Bot'] },
  { title: 'Client Research & Offer Positioning Engine', items: ['Ideal Customer Avatar Generator', 'Pain Point + Dream Outcome Finder', 'Competitor Offer Analysis GPT', 'Unique Selling Proposition Builder', 'Irresistible Offer Naming Tool', 'Guarantee + Bonus Creation Framework', 'High-Converting Pricing Strategy Planner'] },
  { title: 'Content, Creative & Authority Builder', items: ['Lead Magnet Idea Generator', 'Ad Creative Angle Generator', 'Hook + Headline Swipe File GPT', 'Testimonial & Social Proof Builder', 'Case Study Creation Framework', 'Short Video / Reel Script Generator', '21-Day Authority Content Planner'] },
]

function WhatYouGet({ onCTA, t }: { onCTA: () => void; t: Timer }) {
  return (
    <section style={{ background: DARK, padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontWeight: 900, fontSize: 'clamp(20px,5vw,28px)', textAlign: 'center', marginBottom: 24, fontFamily: 'DM Sans, sans-serif' }}>
          Inside This <span style={{ color: '#60a5fa' }}>AI Agent Bundle</span> — Here’s Everything You Get
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
          {BUNDLE_CARDS.map(card => (
            <div key={card.title} style={{ border: '1px solid #334155', borderRadius: 12, padding: 16, background: DARK2 }}>
              <div style={{ color: '#60a5fa', fontWeight: 800, fontSize: 16, marginBottom: 12, fontFamily: 'DM Sans, sans-serif' }}>{card.title}</div>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {card.items.map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, color: '#e2e8f0', fontSize: 14 }}>
                    <span style={{ color: '#60a5fa', flexShrink: 0, marginTop: 2 }}>•</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <GreenCTA onClick={onCTA} />
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>OFFER EXPIRES IN:</div>
          <TimerDisplay t={t} dark />
        </div>
      </div>
    </section>
  )
}

// ── 10. EXCLUSIVE BONUSES ────────────────────────────────────────────────────
const EXCLUSIVE = [
  { num: 1, title: '21 Leads In 21 Days Masterclass', value: '$297', desc: 'Build Your AI Funnel & Ad System in One Session — so you know exactly how every piece fits together and can launch with confidence.' },
  { num: 2, title: 'Meta Ads Targeting Mastery Workshop', value: '$199', desc: 'Find Winning Audiences In Minutes — discover the exact targeting stacks that bring in qualified leads at the lowest possible cost.' },
  { num: 3, title: 'n8n Lead Gen Automation Masterclass', value: '$699', desc: 'Learn how to build your own AI-powered automation workflows (zero code) — so your lead gen runs 24/7 without you touching it.' },
  { num: 4, title: 'Canva Ad Creative Vault', value: '$499', desc: 'Plug-and-Play 1080×1080 & 1920×1080 Templates — professionally designed ad creatives you can customize in minutes.' },
  { num: 5, title: '100–150 Appointments on Automation Each Month', value: 'Priceless', desc: 'Start your appointment fill-in 3 easy steps. 2 lectures of 10 min to fully automate your appointment booking process.' },
]

function ExclusiveBonuses({ onCTA, t }: { onCTA: () => void; t: Timer }) {
  return (
    <section style={{ background: DARK, padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ display: 'inline-block', background: NAVY, color: '#fff', fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2, padding: '8px 20px', borderRadius: 24, marginBottom: 16 }}>EXCLUSIVE BONUSES</div>
          <h2 style={{ color: '#fff', fontWeight: 900, fontSize: 'clamp(22px,5vw,32px)', fontFamily: 'DM Sans, sans-serif', marginBottom: 8 }}>
            <span style={{ color: '#60a5fa' }}>$2,500+</span> Worth Of Additional Bonuses
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 14 }}>(Yours For FREE When You Get The AI LEAD GEN AGENT SYSTEM)</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
          {EXCLUSIVE.map(b => (
            <div key={b.num} style={{ display: 'flex', gap: 14, padding: 16, border: '1px solid #334155', borderRadius: 12, background: '#fff' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: NAVY, color: '#fff', fontWeight: 900, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{b.num}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: TEXT, marginBottom: 4 }}>{b.title}</div>
                <div style={{ display: 'inline-block', background: '#dbeafe', color: NAVY, fontSize: 12, fontWeight: 600, padding: '2px 10px', borderRadius: 12, marginBottom: 6 }}>Value: {b.value}</div>
                <p style={{ color: GRAY, fontSize: 13, lineHeight: 1.5, margin: 0 }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: NAVY, borderRadius: 12, padding: '16px 20px', textAlign: 'center', marginBottom: 20 }}>
          <div style={{ color: '#bfdbfe', fontSize: 14, textDecoration: 'line-through', marginBottom: 4 }}>Normal Price: $97</div>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: 22 }}>Your Investment: <span style={{ color: '#4ade80', fontSize: 32 }}>$3</span> ONE-TIME</div>
        </div>
        <GreenCTA onClick={onCTA} />
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>OFFER EXPIRES IN:</div>
          <TimerDisplay t={t} dark />
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
            {['UPI', 'Visa', 'Mastercard', 'Stripe'].map(p => (
              <div key={p} style={{ border: '1px solid #334155', borderRadius: 6, padding: '4px 12px', color: '#94a3b8', fontSize: 13 }}>💳 {p}</div>
            ))}
          </div>
          <div style={{ color: '#94a3b8', fontSize: 13, marginTop: 10 }}>🔒 SSL Secure</div>
        </div>
      </div>
    </section>
  )
}

// ── 11. BEFORE / AFTER ───────────────────────────────────────────────────────
const BEFORE_LIST = [
  'Wasting a lot of time and burning money to generate leads',
  'Most of the leads you are getting are Junk Leads or not interested in your offer',
  "You’re putting a lot of manual efforts to book the sales call",
  "You don’t have a pre-warmup framework that lets your leads pre-sold on you",
  "Your offer doesn’t excite people to take action on the call itself",
]
const AFTER_LIST = [
  'You have a fail-proof automated system generating leads 24/7',
  'You get pre-qualified, high-intent leads who are ready to buy',
  'Calls book themselves — fully automated appointment setting',
  'Leads show up pre-sold and excited before they even speak to you',
  'Your offer converts at a high rate because it speaks directly to their pain',
]

function BeforeAfter() {
  return (
    <section style={{ background: '#fff', padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(20px,5vw,28px)', color: TEXT, textAlign: 'center', marginBottom: 24, fontFamily: 'DM Sans, sans-serif' }}>
          What You Can Expect From The{' '}
          <span style={{ color: NAVY }}>’21 Leads in 21 Days’</span> System
        </h2>
        <div style={{ marginBottom: 16 }}>
          <div style={{ background: '#dc2626', color: '#fff', fontWeight: 800, fontSize: 16, padding: '12px 16px', borderRadius: '8px 8px 0 0', textAlign: 'center' }}>Before The System:</div>
          <div style={{ border: '1px solid #e2e8f0', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {BEFORE_LIST.map((b, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ color: '#dc2626', fontSize: 18, flexShrink: 0 }}>⊗</span>
                <span style={{ color: GRAY, fontSize: 14, lineHeight: 1.5 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ background: GREEN, color: '#fff', fontWeight: 800, fontSize: 16, padding: '12px 16px', borderRadius: '8px 8px 0 0', textAlign: 'center' }}>After The System:</div>
          <div style={{ border: '1px solid #e2e8f0', borderTop: 'none', borderRadius: '0 0 8px 8px', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {AFTER_LIST.map((a, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ color: GREEN, fontSize: 18, flexShrink: 0 }}>✓</span>
                <span style={{ color: GRAY, fontSize: 14, lineHeight: 1.5 }}>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── 12. MORE TESTIMONIALS ────────────────────────────────────────────────────
const MORE_TESTI = [
  { name: 'Priya Sharma', role: 'Mindset Coach', initial: 'P', color: '#7c3aed', quote: '“Got 27 qualified leads in my first 3 weeks using the AI system. Already closed 4 clients worth $8.2k. The funnel + follow-up automation is a game changer!”', result: '🔥 $8.2k Closed' },
  { name: 'Arjun Mehta', role: 'Business Coach', initial: 'A', color: '#0369a1', quote: '“Set up the 21 Leads system on a Monday, had 6 booked calls by Friday. The AI funnel did all the heavy lifting for me.”', result: '🔥 6 Calls in 5 Days' },
  { name: 'Lisa Thompson', role: 'Leadership Coach', initial: 'L', color: '#059669', quote: '“As a leadership coach, I needed consistent leads — not random referrals. This system gave me 34 leads in 21 days and I closed $12k in new contracts. Absolutely worth it.”', result: '🔥 $12k in 30 Days' },
  { name: 'James Carter', role: 'Local Restaurant Owner', initial: 'J', color: '#b45309', quote: '“The Meta Ads templates alone saved me weeks. I launched my first campaign and got 18 leads at $2.40 each. Best investment I’ve made for my restaurant!”', result: '🔥 $2.40 Per Lead' },
  { name: 'Sofia Rodriguez', role: 'Freelance Designer', initial: 'S', color: '#db2777', quote: '“I had zero idea how to get leads consistently. Within 2 weeks I had 22 qualified leads and signed 3 new retainer clients worth $5,400.”', result: '🔥 $5.4k New Clients' },
  { name: 'Vikram Patel', role: 'Fitness Coach', initial: 'V', color: '#0891b2', quote: '“Closed 5 clients in the first month using this exact system. The AI follow-up scripts handle everything — I barely spend 20 minutes a day.”', result: '🔥 5 Clients in 30 Days' },
]

function MoreTestimonials({ onCTA }: { onCTA: () => void }) {
  return (
    <section style={{ background: '#fff', padding: '40px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(20px,5vw,28px)', color: TEXT, textAlign: 'center', marginBottom: 24, fontFamily: 'DM Sans, sans-serif' }}>
          Real Results From Clients
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
          {MORE_TESTI.map(item => (
            <div key={item.name} style={{ border: `1px solid ${BORDER}`, borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: item.color, color: '#fff', fontWeight: 900, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.initial}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: TEXT }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: MUTED }}>{item.role}</div>
                </div>
              </div>
              <p style={{ color: NAVY, fontSize: 14, lineHeight: 1.7, margin: '0 0 10px' }}>{item.quote}</p>
              <div style={{ display: 'inline-block', background: '#dbeafe', color: NAVY, fontWeight: 700, fontSize: 13, padding: '4px 12px', borderRadius: 20 }}>{item.result}</div>
            </div>
          ))}
        </div>
        <GreenCTA onClick={onCTA} />
      </div>
    </section>
  )
}

// ── PRICING TIERS ─────────────────────────────────────────────────────────────
type TierId = 'basic' | 'gold' | 'silver'
const TIERS: { id: TierId; name: string; originalPrice: string; price: string; bonusTitle: string; features: string[]; bonuses: string[]; featured: boolean }[] = [
  {
    id: 'basic', name: 'AI Lead System Basic', originalPrice: '$197', price: '$3', featured: false,
    bonusTitle: 'EXCLUSIVE VIP BONUSES:',
    features: [
      '21 Leads In 21 Days AI Lead System',
      'Meta Ads Lead Generation Training',
      'Done-For-You Funnel & Landing Page Templates',
      'AI Follow-Up Scripts + Prompt Vault',
      'Canva Ad Creative Vault',
      'Lead Tracking Dashboard + Appointment Calendar',
      '100% Risk-Free 30-Day Money Back',
      'Instant Download Access',
      'Lifetime Access — One-Time Purchase',
    ],
    bonuses: [
      'VIP BONUS 1 — 10 Appointment Letter Scripts',
      'VIP BONUS 2 — Ultimate Lead Gen Masterclass',
      'VIP BONUS 3 — Client Closing Scripts Vault',
    ],
  },
  {
    id: 'gold', name: 'AI Lead System Gold', originalPrice: '$497', price: '$15', featured: true,
    bonusTitle: '11 ADDITIONAL VIP BONUSES:',
    features: [
      '60+ Premium AI Lead Generation Agents',
      'Advanced AI Lead Generation Training',
      'Done-For-You Funnel & Landing Page Templates',
      'AI Funnel Automation Masterclass',
      'Unlimited Outreach Automation Bot',
      '20-Day Step-By-Step Fast Track Program',
      'Weekly Live Q&A Calls',
      'Private Community Access',
      'Commercial & Government License',
      'Unlimited Client Use License',
      'Step-By-Step Training (70+ Videos)',
      'Early Access To New AI Updates',
      '100% Risk-Free 30-Day Money Back',
      'Instant Download Access',
      'Lifetime Access',
    ],
    bonuses: [
      'VIP BONUS 1 — 10 Appointment Letter Scripts',
      'VIP BONUS 2 — Ultimate Lead Gen Empire',
      'VIP BONUS 3 — Prompts For Client Success',
      'VIP BONUS 4 — Meta Photos & Ad Creatives',
      'VIP BONUS 5 — AI Meta Business System',
      'VIP BONUS 6 — Mobile Agency Growth Bot',
      'VIP BONUS 7 — Complete Lead Manager System',
    ],
  },
  {
    id: 'silver', name: 'AI Lead System Silver', originalPrice: '$297', price: '$9', featured: false,
    bonusTitle: 'EXCLUSIVE VIP BONUSES:',
    features: [
      '30 Leads In 30 Days AI Lead System',
      'Meta Ads Lead Generation Training',
      'Done-For-You Local Magnet Templates',
      'AI Follow-Up Scripts + Prompt Vault',
      'Small Steps Lead Magnet Tutorials',
      'Lead Tracking Dashboard',
      '100% Risk-Free 30-Day Money Back',
      'Instant Download Access',
      'Lifetime Access',
    ],
    bonuses: [
      'VIP BONUS 1 — 10 Appointment Letter Scripts',
      'VIP BONUS 2 — Lead Gen Masterclass',
      'VIP BONUS 3 — Appointment Setter Scripts',
      'VIP BONUS 4 — Ad Creative Templates Pack',
    ],
  },
]

// ── FAQS ──────────────────────────────────────────────────────────────────────
const FAQS = [
  { q: 'Is this training recorded or can I access it anytime?', a: 'Yes! Once you purchase, you get lifetime access to all training materials. Watch on your own schedule, as many times as you like, from any device.' },
  { q: 'I’m not technical at all. Can I still use it?', a: 'Absolutely! The system is designed to be 100% beginner-friendly. Just answer 3 simple questions about your business, copy your AI-generated plan, and go live. No coding or tech skills needed.' },
  { q: 'Is there a money-back guarantee?', a: 'Yes! We offer a 30-day iron-clad money-back guarantee. If you’re not completely satisfied for any reason, simply email us within 30 days and we’ll refund you immediately — no questions asked.' },
  { q: 'Can I get support during implementation?', a: 'Yes! Gold tier members get weekly live Q&A calls and private community support. All tiers include email support to help you succeed.' },
  { q: 'What’s the strategy, or how do I use it?', a: 'Step 1: Answer 3 questions about your business. Step 2: Copy your AI-generated funnel, ads, and follow-up plan. Step 3: Launch and start getting qualified leads in 21 days. The AI does the heavy lifting — you just follow the system.' },
]

// ── FAQ ACCORDION ITEM ────────────────────────────────────────────────────────
function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '16px 0' }}>
      <button onClick={() => setOpen(v => !v)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0, gap: 12 }}>
        <span style={{ fontWeight: 600, fontSize: 15, color: TEXT, lineHeight: 1.4 }}>{q}</span>
        <span style={{ color: NAVY, fontWeight: 700, fontSize: 22, flexShrink: 0 }}>{open ? '−' : '+'}</span>
      </button>
      {open && <p style={{ margin: '12px 0 0', color: GRAY, fontSize: 14, lineHeight: 1.7 }}>{a}</p>}
    </div>
  )
}

// ── PRICING SECTION ───────────────────────────────────────────────────────────
function PricingSection({ buyNow }: { buyNow: (tier: TierId) => void }) {
  return (
    <section id="pricing" style={{ background: LIGHT, padding: '60px 20px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(26px,5vw,38px)', color: TEXT, marginBottom: 8, fontFamily: 'DM Sans, sans-serif' }}>
          Ready To Get Started?
        </h2>
        <p style={{ color: GRAY, fontSize: 15, marginBottom: 36 }}>Pick the plan that’s right for you right now...</p>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {TIERS.map(plan => (
            <div key={plan.id} style={{ borderRadius: 14, border: plan.featured ? `3px solid ${GREEN}` : `1px solid ${BORDER}`, background: '#fff', position: 'relative', textAlign: 'left', boxShadow: plan.featured ? '0 8px 40px rgba(22,163,74,0.18)' : '0 2px 8px rgba(0,0,0,0.06)', transform: plan.featured ? 'scale(1.03)' : 'none' }}>
              {plan.featured && (
                <div style={{ background: NAVY, color: '#fff', textAlign: 'center', fontSize: 12, fontWeight: 800, padding: '10px', letterSpacing: 2, borderRadius: '11px 11px 0 0' }}>
                  ★ MOST POPULAR ★
                </div>
              )}
              <div style={{ padding: '24px 20px', background: plan.featured ? '#1e293b' : '#fff', borderRadius: plan.featured ? 0 : '11px 11px 0 0' }}>
                <div style={{ fontWeight: 800, fontSize: 18, color: plan.featured ? '#fff' : TEXT, marginBottom: 4 }}>{plan.name}</div>
                <div style={{ color: plan.featured ? '#94a3b8' : GRAY, fontSize: 14, textDecoration: 'line-through', marginBottom: 6 }}>{plan.originalPrice}</div>
                <div style={{ marginBottom: 20 }}>
                  <span style={{ color: plan.featured ? '#94a3b8' : GRAY, fontSize: 14, marginRight: 4 }}>Only</span>
                  <span style={{ fontWeight: 900, fontSize: 40, color: plan.featured ? '#4ade80' : NAVY, fontFamily: 'DM Sans, sans-serif' }}>{plan.price}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: plan.featured ? '#e2e8f0' : GRAY }}>
                      <span style={{ color: GREEN, flexShrink: 0, marginTop: 1 }}>✓</span><span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ background: plan.featured ? '#0f172a' : '#f1f5f9', borderRadius: 8, padding: '12px 14px', marginBottom: 20 }}>
                  <div style={{ color: plan.featured ? '#fbbf24' : NAVY, fontWeight: 800, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{plan.bonusTitle}</div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {plan.bonuses.map(b => (
                      <li key={b} style={{ fontSize: 12, color: plan.featured ? '#bfdbfe' : GRAY, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                        <span style={{ color: plan.featured ? '#fbbf24' : GREEN, flexShrink: 0 }}>✓</span><span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div style={{ padding: '0 20px 24px', background: plan.featured ? '#1e293b' : '#fff', borderRadius: '0 0 11px 11px' }}>
                <button onClick={() => buyNow(plan.id)} style={{ width: '100%', background: GREEN, color: '#fff', fontWeight: 900, fontSize: 20, padding: '16px', borderRadius: 8, border: 'none', cursor: 'pointer', textAlign: 'center', letterSpacing: 1, marginBottom: 8 }}>
                  BUY NOW
                </button>
                <p style={{ textAlign: 'center', color: plan.featured ? '#94a3b8' : GRAY, fontSize: 12, margin: 0 }}>Only {plan.price} — 100% Risk-Free 30-Day Guarantee</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── GUARANTEE SECTION ─────────────────────────────────────────────────────────
function GuaranteeSection({ onCTA, t }: { onCTA: () => void; t: Timer }) {
  return (
    <section style={{ background: '#fff', padding: '60px 20px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ color: GRAY, fontSize: 14, marginBottom: 6 }}>You’re In Safe Hands With Our</p>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(22px,5vw,34px)', color: TEXT, fontFamily: 'DM Sans, sans-serif', marginBottom: 14 }}>100% Risk-FREE, Iron-Clad</h2>
        <div style={{ background: GREEN, color: '#fff', fontWeight: 900, fontSize: 18, padding: '12px 28px', borderRadius: 8, display: 'inline-block', marginBottom: 32, letterSpacing: 1 }}>30 DAYS MONEY BACK GUARANTEE</div>
        <div style={{ margin: '0 auto 32px', width: 160, height: 160, borderRadius: '50%', border: `5px solid ${GREEN}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2, boxShadow: '0 4px 24px rgba(22,163,74,0.15)' }}>
          <div style={{ fontSize: 36 }}>🛡️</div>
          <div style={{ fontWeight: 900, fontSize: 18, color: GREEN, lineHeight: 1 }}>30 DAY</div>
          <div style={{ fontWeight: 800, fontSize: 11, color: TEXT }}>MONEY BACK</div>
          <div style={{ fontWeight: 800, fontSize: 11, color: TEXT }}>GUARANTEED</div>
        </div>
        <p style={{ color: GRAY, fontSize: 15, lineHeight: 1.8, marginBottom: 12 }}>Here’s the deal: if you buy the <strong>21 Leads in 21 Days AI Lead System</strong> and don’t believe it is worth every penny — we don’t want to keep your money.</p>
        <p style={{ color: GRAY, fontSize: 15, lineHeight: 1.8, marginBottom: 12 }}>Our goal is to provide a top-notch product with absolutely no dissatisfied customers.</p>
        <p style={{ color: GRAY, fontSize: 15, lineHeight: 1.8, marginBottom: 12 }}>If we don’t live up to your expectations in any way, simply request a refund within 30 days and we’ll give you a full refund — no questions asked.</p>
        <p style={{ color: GRAY, fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>In fact, as a goodwill gesture, we’ll even send you bonus resources to supercharge your lead generation. So no matter what, you come out ahead.</p>
        <div style={{ marginBottom: 16 }}><GreenCTA onClick={onCTA} /></div>
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: TEXT, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>OFFER EXPIRES IN:</div>
          <TimerDisplay t={t} />
        </div>
      </div>
    </section>
  )
}

// ── FAQ SECTION ───────────────────────────────────────────────────────────────
function FAQSection() {
  return (
    <section style={{ background: LIGHT, padding: '60px 20px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(22px,5vw,32px)', color: TEXT, textAlign: 'center', marginBottom: 32, fontFamily: 'DM Sans, sans-serif' }}>
          Frequently Asked Questions
        </h2>
        <div>
          {FAQS.map((faq, i) => <FAQ key={i} q={faq.q} a={faq.a} />)}
        </div>
      </div>
    </section>
  )
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function OptinPage() {
  const [open, setOpen] = useState(false)
  const [tier, setTier] = useState<TierId>('basic')
  const t = useTimer()
  const scrollToPricing = () => {
    const el = document.getElementById('pricing')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  const buyNow = (selected: TierId) => { setTier(selected); setOpen(true) }
  return (
    <>
      <TopBar onCTA={scrollToPricing} t={t} />
      <main className="pt-28 md:pt-14" style={{ background: '#fff', fontFamily: 'Inter, sans-serif' }}>
        <Hero onCTA={scrollToPricing} />
        <FeatureModules onCTA={scrollToPricing} t={t} />
        <EarlyTestimonials onCTA={scrollToPricing} />
        <ConversionPanel onCTA={scrollToPricing} />
        <Stats />
        <WhatIsSection />
        <CheckAllBoxes onCTA={scrollToPricing} t={t} />
        <WhatYouGet onCTA={scrollToPricing} t={t} />
        <ExclusiveBonuses onCTA={scrollToPricing} t={t} />
        <BeforeAfter />
        <MoreTestimonials onCTA={scrollToPricing} />
        <PricingSection buyNow={buyNow} />
        <GuaranteeSection onCTA={scrollToPricing} t={t} />
        <FAQSection />
        <footer style={{ background: DARK, padding: '32px 20px', textAlign: 'center' }}>
          <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 8 }}>Admexo Viper Lead Engine | Copyright ©2026 | All Rights Reserved</p>
          <p style={{ color: '#475569', fontSize: 11, maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
            This site is not a part of the Facebook website or Facebook Inc. FACEBOOK is a trademark of FACEBOOK, Inc. Results vary. We do not guarantee you will receive any specific results.
          </p>
        </footer>
      </main>
      <OptinModal isOpen={open} onClose={() => setOpen(false)} tier={tier} />
    </>
  )
}