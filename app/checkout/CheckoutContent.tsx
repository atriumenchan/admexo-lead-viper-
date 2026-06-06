'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, Lock } from 'lucide-react'
import { toast } from 'sonner'
import { CountdownTimer, TIMER_BAR_HEIGHT } from '@/components/landing/CountdownTimer'
import { Button } from '@/components/ui/Button'

type Tier = 'basic' | 'silver' | 'gold'

const tierData: Record<Tier, { name: string; price: number; label: string }> = {
  basic:  { name: 'Admexo Viper Lead Engine', price: 3,  label: 'Basic' },
  silver: { name: 'Admexo Viper Lead Engine', price: 9,  label: 'Silver' },
  gold:   { name: 'Admexo Viper Lead Engine', price: 15, label: 'Gold' },
}

export default function CheckoutContent() {
  const params = useSearchParams()
  const rawTier = (params.get('tier') || 'basic').toLowerCase() as Tier
  const tier: Tier = ['basic', 'silver', 'gold'].includes(rawTier) ? rawTier : 'basic'
  const leadId = params.get('lead_id') || ''

  const [bumpFunnelCopy, setBumpFunnelCopy] = useState(false)
  const [bumpAiPrompts, setBumpAiPrompts] = useState(false)
  const [loading, setLoading] = useState(false)

  const [leadData, setLeadData] = useState({ firstName: '', lastName: '', email: '', mobile: '' })

  useEffect(() => {
    setLeadData({
      firstName: sessionStorage.getItem('lead_first_name') || '',
      lastName:  sessionStorage.getItem('lead_last_name')  || '',
      email:     sessionStorage.getItem('lead_email')      || '',
      mobile:    sessionStorage.getItem('lead_mobile')     || '',
    })
  }, [])

  const basePrice = tierData[tier]?.price ?? 3
  const total = basePrice + (bumpFunnelCopy ? 12 : 0) + (bumpAiPrompts ? 17 : 0)

  const handleCheckout = useCallback(async () => {
    const lead_id = leadId || sessionStorage.getItem('lead_id') || ''
    if (!lead_id) {
      toast.error('Missing lead info. Please go back and fill the form again.')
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
  }, [tier, leadId, bumpFunnelCopy, bumpAiPrompts])

  return (
    <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
      <CountdownTimer />
      <div style={{ paddingTop: TIMER_BAR_HEIGHT }}>
        {/* Header */}
        <div className="text-center py-6 px-4" style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--bg-border)' }}>
          <h1 className="text-xl md:text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
            Admexo Viper Lead Engine: Complete DFY AI Agent
          </h1>
          <div className="flex items-center justify-center gap-3 mt-2 flex-wrap">
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
              style={{ background: 'rgba(139,92,246,0.12)', color: 'var(--cta-primary)', border: '1px solid rgba(139,92,246,0.3)' }}>
              🔒 INSTANT ACCESS
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>|</span>
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-cyan)' }}>
              ♾️ LIFETIME UPDATES
            </span>
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>Get Started Today | Implementation Support Included</p>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Order Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '2px solid var(--cta-orange)', boxShadow: '0 0 30px rgba(249,115,22,0.1)' }}>

              {leadData.email && (
                <div className="rounded-xl p-3 mb-5 text-xs" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', color: 'var(--text-secondary)' }}>
                  ✓ Details pre-filled for <strong style={{ color: 'var(--text-primary)' }}>{leadData.firstName} {leadData.lastName}</strong> ({leadData.email})
                </div>
              )}

              {/* Order Bumps */}
              <div className="mb-5 flex flex-col gap-3">
                <label className="flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200"
                  style={{ background: bumpFunnelCopy ? 'rgba(249,115,22,0.1)' : 'var(--bg-elevated)', border: bumpFunnelCopy ? '2px solid var(--cta-orange)' : '2px solid var(--bg-border)' }}>
                  <input type="checkbox" className="mt-0.5 cursor-pointer" checked={bumpFunnelCopy} onChange={e => setBumpFunnelCopy(e.target.checked)} />
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--cta-orange)' }}>✅ Yes! I Want The AI Funnel Copy Creation Agent!</p>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      Build Your Entire Funnel In Minutes: Skip weeks of staring at blank screens with the AI agent that instantly generates your full funnel copy.
                      Landing pages, micro-offers, order bumps, and high-ticket selling videos based on your niche and offer.
                    </p>
                    <p className="text-xs mt-2">
                      <span style={{ color: 'var(--text-muted)' }}>Special One Time Offer, </span>
                      <span className="font-bold" style={{ color: 'var(--cta-orange)' }}>Only $12!</span>
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200"
                  style={{ background: bumpAiPrompts ? 'rgba(249,115,22,0.1)' : 'var(--bg-elevated)', border: bumpAiPrompts ? '2px solid var(--cta-orange)' : '2px solid var(--bg-border)' }}>
                  <input type="checkbox" className="mt-0.5 cursor-pointer" checked={bumpAiPrompts} onChange={e => setBumpAiPrompts(e.target.checked)} />
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--cta-orange)' }}>YES! I Want The AI Prompts That Build My Offer For Me</p>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      In 24 Hours: Skip months of overthinking and let AI do the heavy lifting for you…
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {['Extract a profitable $1K–$18K offer from your expertise','Turn it into a ready-to-sell Ugly Google Doc','Create your Ideal Client Profile (so your messaging hits)','Generate high-converting hooks, headlines & angles'].map((item,i) => (
                        <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: 'var(--text-secondary)' }}><span style={{ color: 'var(--status-success)' }}>✓</span> {item}</li>
                      ))}
                    </ul>
                    <p className="text-xs mt-2">
                      <span className="line-through" style={{ color: 'var(--text-muted)' }}>Normally $117, </span>
                      <span className="font-bold" style={{ color: 'var(--cta-orange)' }}>today only $17</span>
                    </p>
                  </div>
                </label>
              </div>

              {/* Order Summary */}
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>Order Summary</h3>
                <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--bg-border)' }}>
                  {[
                    { label: `Admexo Viper Lead Engine (${tierData[tier]?.label})`, price: basePrice },
                    ...(bumpFunnelCopy ? [{ label: 'AI Funnel Copy Agent', price: 12 }] : []),
                    ...(bumpAiPrompts  ? [{ label: 'AI Offer Prompts',      price: 17 }] : []),
                  ].map((row, i, arr) => (
                    <div key={row.label} className="flex items-center justify-between px-4 py-3 text-sm"
                      style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--bg-border)' : 'none', color: 'var(--text-secondary)', background: 'var(--bg-elevated)' }}>
                      <span>{row.label}</span>
                      <span style={{ color: 'var(--text-primary)' }}>${row.price}.00</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between px-4 py-3 font-bold text-sm"
                    style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--bg-border)' }}>
                    <span style={{ color: 'var(--text-primary)' }}>Order Total</span>
                    <span style={{ color: 'var(--cta-orange)' }}>${total}.00</span>
                  </div>
                </div>
              </div>

              {/* Pay Buttons */}
              <div className="flex flex-col gap-3">
                <button onClick={handleCheckout} disabled={loading}
                  className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer disabled:opacity-60"
                  style={{ background: '#FFC439', color: '#003087', boxShadow: loading ? 'none' : '0 4px 16px rgba(255,196,57,0.4)' }}>
                  {loading ? '⏳ Processing…' : '🅿 Pay with PayPal'}
                </button>
                <button onClick={handleCheckout} disabled={loading}
                  className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer disabled:opacity-60"
                  style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--bg-border)' }}>
                  {loading ? '⏳ Processing…' : '💳 Debit or Credit Card'}
                </button>
                <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>Powered by PayPal</p>
              </div>

              <div className="mt-5 flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-base"
                    style={{ background: 'rgba(22,163,74,0.12)', border: '1px solid rgba(22,163,74,0.3)' }}>🛡️</div>
                  <span className="font-semibold">30 Days Money Back Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <Lock size={14} /> SECURE PAYMENT & CHECKOUT
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Benefits */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-col gap-5">
            <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--bg-border)' }}>
              <h2 className="text-lg font-bold font-display mb-4" style={{ color: 'var(--cta-orange)' }}>
                You can&apos;t afford to miss these…
              </h2>
              <ul className="flex flex-col gap-2.5 mb-6">
                {['4 Training Modules + Quick Setup Videos', 'The Complete "30 Leads In 30 Days" Blueprint', 'Done-For-You Funnel & Landing Page Templates', 'AI Follow-Up Scripts + Prompt Vault', 'Ad Copy + Lead Generation Framework', 'Lead Tracking Dashboard + Appointment Calendar', 'Lifetime Access — One-Time Purchase'].map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--status-success)' }} /> {f}
                  </li>
                ))}
              </ul>

              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--cta-orange)' }}>🎁 FAST ACTION BONUSES:</p>
                {[{num:'#1',text:'100+ High-Converting Lead Scripts',val:'$97'},{num:'#2',text:'AI Prompt Vault + Follow-Up Templates',val:'$197'},{num:'#3',text:'Funnel Swipe Files + Ad Copy Angles',val:'$297'}].map(b => (
                  <div key={b.num} className="flex items-center justify-between text-xs py-1.5" style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--bg-border)' }}>
                    <span>BONUS {b.num}: {b.text}</span>
                    <span className="line-through" style={{ color: 'var(--text-muted)' }}>{b.val}</span>
                  </div>
                ))}
              </div>

              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>💎 MEGA BONUSES INCLUDED:</p>
                {[{num:'1',text:'30 Leads In 30 Days Masterclass',val:'$297'},{num:'2',text:'Meta Ads Targeting Mastery Workshop',val:'$199'},{num:'3',text:'n8n Lead Gen Automation Masterclass',val:'$699'},{num:'4',text:'Canva Ad Creative Vault',val:'$499'},{num:'5',text:'100–150 Appointments on Automation Each Month',val:'Priceless'}].map(b => (
                  <div key={b.num} className="flex items-center gap-3 text-xs py-1.5" style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--bg-border)' }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: 'var(--cta-orange)', color: 'white' }}>{b.num}</span>
                    <span className="flex-1">{b.text}</span>
                    <span className="line-through" style={{ color: 'var(--text-muted)' }}>{b.val}</span>
                  </div>
                ))}
              </div>

              <div className="text-center py-4 rounded-xl mb-5" style={{ background: 'rgba(249,115,22,0.08)', border: '1px dashed rgba(249,115,22,0.4)' }}>
                <p className="text-sm font-bold" style={{ color: 'var(--text-secondary)' }}>
                  🔥 Total Worth = <span className="text-2xl font-bold font-display" style={{ color: 'var(--cta-orange)' }}>$2,500</span>
                </p>
              </div>

              <div className="text-center">
                <p className="text-sm line-through" style={{ color: 'var(--text-muted)' }}>Normally: $450</p>
                <p className="text-xl font-bold line-through" style={{ color: 'var(--status-error)' }}>
                  Offer Price: <span className="text-2xl">${tier === 'basic' ? 97 : tier === 'silver' ? 197 : 450}</span>
                </p>
                <p className="text-3xl font-bold font-display mt-1" style={{ color: 'var(--status-success)' }}>
                  Today&apos;s Price: <span style={{ color: 'var(--cta-orange)' }}>${basePrice}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Final Call */}
        <div className="py-6 px-4" style={{ background: 'var(--cta-green)' }}>
          <div className="max-w-4xl mx-auto text-center">
            <Button variant="green" size="xl" onClick={handleCheckout} loading={loading}
              className="font-display text-xl px-12 py-5"
              style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.4)', boxShadow: 'none' }}>
              Final Call →
            </Button>
          </div>
        </div>

        <footer className="py-8 px-4 text-center" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--bg-border)' }}>
          <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Admexo Viper Lead Engine | Copyright ©2026 | All Rights Reserved</p>
          <p className="text-xs leading-relaxed max-w-3xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            This site is not a part of the Facebook website or Facebook Inc. FACEBOOK is a trademark of FACEBOOK, Inc. Results vary.
          </p>
        </footer>
      </div>
    </div>
  )
}
