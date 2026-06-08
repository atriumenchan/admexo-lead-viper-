'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import Image from 'next/image'

type Tier = 'basic' | 'silver' | 'gold'

const TIER_DATA: Record<Tier, { name: string; price: number; normalPrice: number; offerPrice: number }> = {
  basic:  { name: 'AI Lead Gen System Basic',  price: 3,  normalPrice: 197, offerPrice: 47  },
  silver: { name: 'AI Lead Gen System Silver', price: 9,  normalPrice: 297, offerPrice: 97  },
  gold:   { name: 'AI Lead Gen System Gold',   price: 15, normalPrice: 497, offerPrice: 197 },
}

const PROFESSIONS = [
  'Coach / Consultant', 'Local Business Owner', 'Freelancer / Agency Owner',
  'E-commerce Seller', 'Real Estate Agent', 'Fitness / Health Coach',
  'Financial Advisor', 'Marketing Professional', 'Other',
]

const ORANGE = '#f97316'
const NAVY = '#1e40af'
const GREEN = '#16a34a'
const DARK = '#111827'
const GRAY = '#6b7280'
const BORDER = '#e5e7eb'

function useTimer() {
  const [secs, setSecs] = useState(29 * 60 + 54)
  useEffect(() => {
    const id = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [])
  const pad = (n: number) => String(n).padStart(2, '0')
  return {
    days: pad(0),
    hrs:  pad(Math.floor((secs % 86400) / 3600)),
    mins: pad(Math.floor((secs % 3600) / 60)),
    secs: pad(secs % 60),
  }
}

export default function CheckoutContent() {
  const params = useSearchParams()
  const rawTier = (params.get('tier') || 'basic').toLowerCase() as Tier
  const tier: Tier = ['basic', 'silver', 'gold'].includes(rawTier) ? rawTier : 'basic'

  const [bumpFunnelCopy, setBumpFunnelCopy] = useState(false)
  const [bumpAiPrompts,  setBumpAiPrompts]  = useState(false)
  const [profession, setProfession] = useState('')
  const [leadData, setLeadData] = useState({ firstName: '', email: '', mobile: '' })
  const [loading, setLoading] = useState(false)
  const t = useTimer()

  useEffect(() => {
    setLeadData({
      firstName: sessionStorage.getItem('lead_first_name') || '',
      email:     sessionStorage.getItem('lead_email')      || '',
      mobile:    sessionStorage.getItem('lead_mobile')     || '',
    })
  }, [])

  const info      = TIER_DATA[tier]
  const basePrice = info.price
  const total     = basePrice + (bumpFunnelCopy ? 12 : 0) + (bumpAiPrompts ? 17 : 0)

  const handlePay = async () => {
    const lead_id = params.get('lead_id') || sessionStorage.getItem('lead_id') || ''
    if (!lead_id) {
      toast.error('Missing lead info — please go back and fill the form.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier, lead_id, bump_funnel_copy: bumpFunnelCopy, bump_ai_prompts: bumpAiPrompts }),
      })
      const data = await res.json()
      if (!res.ok) { toast.error(data.error || 'Failed to start checkout.'); return }
      if (data.url) window.location.href = data.url
    } catch { toast.error('Network error. Please try again.') }
    finally { setLoading(false) }
  }

  const field: React.CSSProperties = {
    width: '100%', padding: '10px 12px', border: `1px solid ${BORDER}`,
    borderRadius: 8, fontSize: 14, color: DARK, background: '#f9fafb',
    outline: 'none', boxSizing: 'border-box',
  }

  const TimerBox = () => (
    <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
      {([['00','days'],[t.hrs,'hrs'],[t.mins,'min'],[t.secs,'sec']] as [string,string][]).map(([v, l]) => (
        <div key={l} style={{ textAlign: 'center' }}>
          <div style={{ background: '#fff', color: NAVY, fontWeight: 900, fontSize: 14, borderRadius: 4, padding: '2px 6px', minWidth: 30, fontFamily: 'monospace' }}>{v}</div>
          <div style={{ fontSize: 9, color: '#bfdbfe', textTransform: 'uppercase', marginTop: 1 }}>{l}</div>
        </div>
      ))}
    </div>
  )

  return (
    <div style={{ background: '#fff', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* ── TOP BAR ── */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999, background: NAVY, color: '#fff' }}>
        <div className="md:hidden">
          <div style={{ textAlign: 'center', padding: '4px 12px', fontSize: 12, fontWeight: 700, lineHeight: 1.4 }}>
            ⚠️ ATTENTION! PRICE GOES UP WHEN TIMER HITS 0!<br />+ BONUSES WORTH $2.5K EXPIRES IN...
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 12px', gap: 8 }}>
            <TimerBox />
            <button onClick={handlePay} style={{ background: GREEN, color: '#fff', fontWeight: 700, fontSize: 11, padding: '7px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', lineHeight: 1.3, flexShrink: 0 }}>
              Get AI Lead System For ${basePrice}<br /><span style={{ fontWeight: 400, fontSize: 10 }}>30 Days Money Back Guarantee</span>
            </button>
          </div>
        </div>
        <div className="hidden md:flex" style={{ alignItems: 'center', justifyContent: 'space-between', padding: '8px 24px', gap: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, flex: 1 }}>
            ⚠️ ATTENTION! PRICE GOES UP WHEN TIMER HITS 0! + BONUSES WORTH $2.5K EXPIRES IN...
          </div>
          <TimerBox />
          <button onClick={handlePay} style={{ background: GREEN, color: '#fff', fontWeight: 700, fontSize: 11, padding: '7px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', lineHeight: 1.3, flexShrink: 0 }}>
            Get AI Lead System For ${basePrice}<br /><span style={{ fontWeight: 400, fontSize: 10 }}>30 Days Money Back Guarantee</span>
          </button>
        </div>
      </div>

      {/* ── MAIN ── */}
      <main className="pt-28 md:pt-14" style={{ fontFamily: 'Inter, sans-serif' }}>
        <div style={{ maxWidth: 940, margin: '0 auto', padding: '32px 16px' }}>
          <div className="grid md:grid-cols-2 gap-8 items-start">

            {/* ════ LEFT — FORM + ORDER ════ */}
            <div>
              <h2 style={{ color: ORANGE, fontWeight: 700, fontSize: 17, marginBottom: 18 }}>
                Enter your details below and you&apos;re in...
              </h2>

              {/* Pre-filled fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                <input style={field} value={leadData.firstName} readOnly placeholder="Your Name" />
                <input style={field} value={leadData.email} readOnly type="email" placeholder="Your Email" />
                <input style={field} value={leadData.mobile} readOnly placeholder="Phone Number" />
                <select
                  style={{ ...field, color: profession ? DARK : GRAY, cursor: 'pointer' }}
                  value={profession}
                  onChange={e => setProfession(e.target.value)}
                >
                  <option value="">Select Your Profession</option>
                  {PROFESSIONS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              {/* ── BUMP 1 ── */}
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 10, border: `2px solid ${bumpFunnelCopy ? ORANGE : BORDER}`, background: bumpFunnelCopy ? '#fff7ed' : '#fff', cursor: 'pointer', marginBottom: 12, transition: 'border-color 0.15s' }}>
                <input type="checkbox" style={{ marginTop: 3, width: 16, height: 16, accentColor: ORANGE, flexShrink: 0 }} checked={bumpFunnelCopy} onChange={e => setBumpFunnelCopy(e.target.checked)} />
                <div>
                  <p style={{ fontWeight: 700, fontSize: 13, color: ORANGE, marginBottom: 6 }}>✅ Yes! I Want The AI Funnel Copy Creation Agent!</p>
                  <p style={{ fontSize: 12, color: DARK, lineHeight: 1.6, marginBottom: 6 }}>
                    Build Your Entire Funnel In Minutes: Skip weeks of staring at blank screens with the AI Agent that instantly generates your full funnel copy. Landing pages, micro-offers, order bumps, and high-ticket selling videos based on your niche and offer.
                  </p>
                  <p style={{ fontSize: 12, color: ORANGE, fontWeight: 700 }}>Special One Time Offer, Only $12!</p>
                </div>
              </label>

              {/* ── BUMP 2 ── */}
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 10, border: `2px solid ${bumpAiPrompts ? ORANGE : BORDER}`, background: bumpAiPrompts ? '#fff7ed' : '#fff', cursor: 'pointer', marginBottom: 24, transition: 'border-color 0.15s' }}>
                <input type="checkbox" style={{ marginTop: 3, width: 16, height: 16, accentColor: ORANGE, flexShrink: 0 }} checked={bumpAiPrompts} onChange={e => setBumpAiPrompts(e.target.checked)} />
                <div>
                  <p style={{ fontWeight: 700, fontSize: 13, color: ORANGE, marginBottom: 4 }}>YES! I Want The AI Prompts That Build My Offer For Me</p>
                  <p style={{ fontSize: 12, color: ORANGE, fontWeight: 700, marginBottom: 4 }}>Launch In 24 Hours:</p>
                  <p style={{ fontSize: 12, color: DARK, lineHeight: 1.6, marginBottom: 6 }}>Skip hours of overthinking and let AI do the heavy lifting for you...</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 6px', display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {['Extract a profitable $1K–$18K offer from your expertise','Turn it into a ready-to-sell Ugly Google Doc','Create your Ideal Client Profile (so your messaging hits)','Generate high-converting hooks, headlines & angles'].map(it => (
                      <li key={it} style={{ fontSize: 12, color: NAVY }}>✓ {it}</li>
                    ))}
                  </ul>
                  <p style={{ fontSize: 12, color: DARK, marginBottom: 4 }}>What normally takes days... now takes minutes.</p>
                  <p style={{ fontSize: 12 }}>
                    <span style={{ color: GRAY }}>Normally $117, today only </span>
                    <strong style={{ color: ORANGE }}>$17</strong>
                  </p>
                </div>
              </label>

              {/* ── ITEM LINE ── */}
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `1px solid ${BORDER}`, paddingTop: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: NAVY, fontWeight: 700 }}>Item</span>
                <span style={{ fontSize: 13, color: NAVY, fontWeight: 700 }}>Price</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontSize: 13, color: DARK }}>{info.name} (One Time Fee)</span>
                <span style={{ fontSize: 13, color: DARK }}>${basePrice}.00</span>
              </div>

              {/* ── ORDER SUMMARY ── */}
              <p style={{ color: NAVY, fontWeight: 700, fontSize: 15, marginBottom: 10 }}>Order Summary</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: DARK }}>
                  <span>{info.name}</span><span>${basePrice}.00</span>
                </div>
                {bumpFunnelCopy && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: DARK }}>
                    <span>AI Funnel Copy</span><span>$12.00</span>
                  </div>
                )}
                {bumpAiPrompts && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: DARK }}>
                    <span>AI Offer Prompts</span><span>$17.00</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 800, color: DARK, borderTop: `1px solid ${BORDER}`, paddingTop: 10, marginTop: 4 }}>
                  <span>Order Total</span><span>${total}.00</span>
                </div>
              </div>

              {/* ── PAY VIA ── */}
              <p style={{ color: NAVY, fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Pay via</p>
              <button onClick={handlePay} disabled={loading} style={{ width: '100%', background: '#635bff', color: '#fff', fontWeight: 900, fontSize: 16, padding: '15px', borderRadius: 8, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.75 : 1, marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                {loading ? '⏳ Processing…' : (
                  <>
                    <svg width="44" height="18" viewBox="0 0 44 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                      <path d="M2.674 7.108c0-.406.338-.563.896-.571 .757-.012 1.512.184 2.186.572V5.008A5.993 5.993 0 003.57 4.75C1.788 4.75.61 5.667.61 7.2c0 2.376 3.27 2 3.27 3.024 0 .48-.418.638-.996.638a5.4 5.4 0 01-2.386-.63v2.124a6.07 6.07 0 002.37.485c1.83 0 3.086-.904 3.086-2.46-.008-2.563-3.28-2.11-3.28-3.273zM9.896 3.26L7.68 3.726l-.007 8.2 2.21-.005V3.26H9.896zm2.65 2.49H10.33l-.003 6.176h2.213l.006-6.175zm-1.116-3.58a1.284 1.284 0 100 2.568 1.284 1.284 0 000-2.568zm7.618 3.58l-.132.83c-.42-.607-1.058-.962-1.85-.962-1.636 0-3.08 1.57-3.08 3.757 0 1.619.878 2.817 2.367 2.817.81 0 1.565-.399 2.06-1.046l-.094.914h2.075l1.25-6.31h-2.596zm-.548 4.36c-.438 0-.816-.357-.816-.904 0-.724.48-1.31 1.147-1.31.43 0 .81.35.81.897 0 .724-.47 1.317-1.14 1.317zm9.18-4.36l-.25 1.33c-.406-.858-1.165-1.46-2.15-1.46-1.924 0-3.558 1.828-3.558 4.196 0 1.824 1.056 3.088 2.764 3.088 .896 0 1.766-.465 2.35-1.22l-.15 1.088c-.24 1.225-.936 1.74-1.967 1.74-.84 0-1.646-.282-2.274-.742l-.63 1.806c.79.5 1.77.77 2.79.77 2.502 0 4.065-1.336 4.54-3.752l1.153-5.844h-2.618zm-1.077 4.36c-.44 0-.817-.356-.817-.903 0-.724.48-1.31 1.148-1.31.43 0 .81.35.81.897 0 .724-.47 1.317-1.14 1.317zm7.638-7.94H31.03l-2.012 10.756h2.244l.694-3.717.9.892 1.698-3.66h2.427l-2.96 4.24 1.623 2.245h-2.634l-1.11-1.867-.367 1.867H29.29l2.95-10.756z" fill="white"/>
                    </svg>
                    <span>Pay with Stripe</span>
                  </>
                )}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 }}>
                {['💳','🍎','G'].map((icon, i) => (
                  <span key={i} style={{ fontSize: 11, color: GRAY, background: '#f3f4f6', padding: '3px 7px', borderRadius: 4, border: `1px solid ${BORDER}` }}>{icon === 'G' ? <span style={{ fontWeight: 700 }}>G Pay</span> : icon === '🍎' ? 'Apple Pay' : 'Card'}</span>
                ))}
              </div>
              <p style={{ textAlign: 'center', fontSize: 11, color: GRAY, marginTop: 6 }}>🔒 Secured by Stripe · 256-bit SSL</p>

              {/* ── GUARANTEE ── */}
              <div style={{ textAlign: 'center', padding: '20px 0 0' }}>
                <div style={{ margin: '0 auto 8px', width: 64, height: 64, borderRadius: '50%', border: `3px solid ${GREEN}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>🛡️</div>
                <p style={{ fontSize: 13, fontWeight: 700, color: DARK }}>30 Days Money Back Guarantee</p>
                <p style={{ fontSize: 11, color: GRAY, marginTop: 4 }}>🔒 SECURE PAYMENT &amp; CHECKOUT 🔒</p>
              </div>
            </div>

            {/* ════ RIGHT — BENEFITS ════ */}
            <div>
              {/* Product Image */}
              <div style={{ borderRadius: 12, overflow: 'hidden', marginBottom: 20, background: '#111' }}>
                <Image src="/product-bundle.png" alt="AI Lead System" width={500} height={280} style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>

              <p style={{ color: ORANGE, fontWeight: 700, fontSize: 15, marginBottom: 12 }}>You can&apos;t afford to miss these...</p>

              {/* Core features */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {['4 Training Modules + Quick Setup Videos','The Complete "30 Leads In 30 Days" Blueprint','Done-For-You Funnel & Landing Page Templates','AI Follow-Up Scripts + Prompt Vault','Ad Copy + Lead Generation Framework','Lead Tracking Dashboard + Appointment Calendar','Lifetime Access — One-Time Purchase'].map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: DARK }}>
                    <span style={{ color: GREEN, flexShrink: 0 }}>✓</span>{f}
                  </li>
                ))}
              </ul>

              {/* Fast Action Bonuses */}
              <p style={{ color: ORANGE, fontWeight: 800, fontSize: 12, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>🔥 FAST ACTION BONUSES:</p>
              {[{n:'#1',t:'100+ High-Converting Lead Scripts',v:'$97'},{n:'#2',t:'AI Prompt Vault + Follow-Up Templates',v:'$197'},{n:'#3',t:'Funnel Swipe Files + Ad Copy Angles',v:'$297'}].map(b => (
                <div key={b.n} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: DARK, padding: '5px 0', borderBottom: `1px solid ${BORDER}` }}>
                  <span>BONUS {b.n}: {b.t}</span>
                  <span style={{ textDecoration: 'line-through', color: GRAY, flexShrink: 0, marginLeft: 8 }}>{b.v}</span>
                </div>
              ))}

              {/* Mega Bonuses */}
              <p style={{ color: DARK, fontWeight: 800, fontSize: 12, margin: '16px 0 8px', textTransform: 'uppercase', letterSpacing: 0.5 }}>💎 MEGA BONUSES INCLUDED:</p>
              {[
                {n:1,t:'30 Leads In 30 Days Masterclass',s:'Build Your AI Funnel & AI System in One Session',v:'$297'},
                {n:2,t:'Meta Ads Targeting Mastery Workshop',s:'Find Winning Audiences In Minutes',v:'$199'},
                {n:3,t:'n8n Lead Gen Automation Masterclass',s:'Build AI-powered automation workflows (zero code)',v:'$699'},
                {n:4,t:'Canva Ad Creative Vault',s:'Plug-and-Play ad templates you can customize in minutes',v:'$499'},
                {n:5,t:'100–150 Appointments on Automation Each Month',s:'',v:'Priceless'},
              ].map(b => (
                <div key={b.n} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 12, color: DARK, padding: '7px 0', borderBottom: `1px solid ${BORDER}` }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: NAVY, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0, fontSize: 11 }}>{b.n}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, marginBottom: 2 }}>{b.t}</p>
                    {b.s && <p style={{ color: GRAY, fontSize: 11 }}>{b.s}</p>}
                  </div>
                  <span style={{ color: ORANGE, fontWeight: 700, flexShrink: 0, marginLeft: 8 }}>{b.v}</span>
                </div>
              ))}

              {/* Total Worth */}
              <div style={{ textAlign: 'center', padding: '14px 0', borderTop: `2px dashed ${ORANGE}`, borderBottom: `2px dashed ${ORANGE}`, margin: '16px 0' }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: DARK }}>
                  🔥 Total Worth = <span style={{ color: ORANGE, fontSize: 22, fontWeight: 900 }}>$2,500</span>
                </p>
              </div>

              {/* Dynamic pricing per tier */}
              <div style={{ textAlign: 'center' }}>
                <p style={{ textDecoration: 'line-through', color: GRAY, fontSize: 14 }}>Normally: ${info.normalPrice}</p>
                <p style={{ color: ORANGE, fontWeight: 700, fontSize: 20, marginTop: 6, textDecoration: 'line-through' }}>
                  Offer Price: ${info.offerPrice}
                </p>
                <p style={{ color: GREEN, fontWeight: 900, fontSize: 30, marginTop: 6, fontFamily: 'DM Sans, sans-serif' }}>
                  Today&apos;s Price: ${info.price}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ── FINAL CALL ── */}
        <div style={{ background: GREEN, padding: '20px', textAlign: 'center' }}>
          <button onClick={handlePay} disabled={loading} style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.5)', color: '#fff', fontWeight: 900, fontSize: 22, padding: '14px 60px', borderRadius: 10, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, fontFamily: 'DM Sans, sans-serif' }}>
            Final Call →
          </button>
        </div>

        {/* ── FOOTER ── */}
        <footer style={{ padding: '24px', textAlign: 'center', background: '#111' }}>
          <p style={{ color: '#94a3b8', fontSize: 12, marginBottom: 6 }}>Admexo Viper Lead Engine | Copyright ©2026 | All Rights Reserved</p>
          <p style={{ color: '#475569', fontSize: 11, maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>
            This site is not a part of the Facebook website or Facebook Inc. FACEBOOK is a trademark of FACEBOOK, Inc. Results vary. We do not guarantee you will receive any specific results.
          </p>
        </footer>
      </main>
    </div>
  )
}
