'use client'

import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { q: 'What exactly is the Admexo Viper Lead Engine?', a: 'The Admexo Viper Lead Engine is a complete done-for-you system of AI agents, templates, scripts, and training that automates your lead generation process. It includes everything from landing page templates to AI-powered outreach tools, so you can generate 21+ qualified leads in 21 days.' },
  { q: 'Do I need any technical skills to use this?', a: "No technical skills required. Everything is plug-and-play. We've built the systems, written the copy, and created the templates — you just need to activate them. Step-by-step video training is included for every module." },
  { q: 'What do I get for $3?', a: 'For just $3 you get the complete 21 Leads In 21 Days AI Lead Gen System including 4 training modules, done-for-you funnel & landing page templates, AI follow-up scripts + prompt vault, ad copy + lead generation framework, lead tracking dashboard, and 3 fast-action bonuses worth $591. Total value $688 — yours for $3.' },
  { q: 'Is there really a 30-day money-back guarantee?', a: "Yes, absolutely. If you go through the system, implement it, and don't see results in 30 days — email us at support@admexo.com and we'll refund every penny. No questions asked." },
  { q: 'How quickly can I see results?', a: 'Our fastest students book their first qualified calls within 72 hours of plugging in the system. Realistically, most students see significant results within 2–3 weeks of consistent implementation.' },
  { q: 'Does this work for my niche?', a: "Yes. The system is designed specifically for business owners who want consistent, qualified leads without chasing clients. The AI agents are fully customizable to your specific offer and target market." },
  { q: 'What happens after I purchase?', a: "You'll get immediate access to the member dashboard where all your content, tools, and templates live. You'll also receive a welcome email with your login details and a quick-start guide." },
  { q: 'Is the $3 price permanent?', a: "No. The $3 introductory price will increase — the countdown timer shows exactly when. Once it expires, the price goes back to the full rate. This is a real, time-limited offer." },
]

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative" style={{ background: 'linear-gradient(160deg, rgba(59,130,246,0.06) 0%, rgba(6,182,212,0.05) 100%), var(--bg-base)' }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--accent-cyan)' }}>
            Got Questions?
          </p>
          <h2 className="text-2xl md:text-4xl font-black font-display" style={{ color: 'var(--text-primary)' }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-2.5">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              className="rounded-2xl overflow-hidden transition-all duration-200"
              style={{
                background: 'var(--bg-card)',
                border: `1px solid ${open === i ? 'rgba(139,92,246,0.4)' : 'var(--bg-border)'}`,
                boxShadow: open === i ? '0 0 20px rgba(139,92,246,0.08)' : 'none',
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-semibold text-sm font-display" style={{ color: open === i ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                  {faq.q}
                </span>
                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: open === i ? 'var(--cta-primary)' : 'var(--bg-elevated)', color: 'white', transition: 'all 0.2s' }}>
                  {open === i ? <Minus size={12} /> : <Plus size={12} />}
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
