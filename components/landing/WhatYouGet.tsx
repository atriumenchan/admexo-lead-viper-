'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const boxes = [
  {
    title: 'Funnel Builder Blueprint',
    color: '#F97316',
    items: [
      'AI Funnel Architect (Lead Magnet + VSL + Call Funnel)',
      'Landing Page Copy Generator GPT',
      'Offer Positioning Optimizer',
      'Funnel Flow Visual Planner',
      'Done-For-You Copy Planner',
    ],
  },
  {
    title: 'Meta Ads Strategy Builder',
    color: '#8B5CF6',
    items: [
      '3 Proven Meta Ad Copy Frameworks',
      'Audience Targeting + Lookalike Generator GPT',
      'Ad Budget Split Testing System',
      'Retargeting Ad Builder',
      'Creative Direction & Hook Prompts',
      'Campaign Tracking Dashboard',
    ],
  },
  {
    title: 'Lead Nurture & Closing System',
    color: '#06B6D4',
    items: [
      'Follow-Up Email + DM Writer',
      'Warm Lead Revenue Script Generator',
      'Objection Handling GPT',
      'Appointment Reminder & Booking Bot',
      'Sales Call Script Generator',
      'CRM + Automation Workflow Planner',
    ],
  },
  {
    title: 'Sales & Monetization Agents',
    color: '#10B981',
    items: [
      'Sales Call Script GPT',
      'Offer Builder GPT (Various Models)',
      'Multi-Funnel Client Script GPT',
      'Proposal & Pricing GPT',
      'Follow-Up Email + DM Bot',
    ],
  },
]

export function WhatYouGet() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-black font-display mb-3" style={{ color: 'var(--text-primary)' }}>
            Inside This{' '}
            <span className="gradient-text">AI Agent Bundle</span>
            {' '}— Here&apos;s Everything You Get
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {boxes.map((box, i) => (
            <motion.div
              key={box.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-5 md:p-6 rounded-2xl"
              style={{ background: 'var(--bg-card)', border: `1px solid ${box.color}30` }}
            >
              <h3 className="text-base md:text-lg font-black font-display mb-4" style={{ color: box.color }}>
                {box.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {box.items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: box.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
