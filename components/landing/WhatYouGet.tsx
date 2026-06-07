'use client'

import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Cpu, BarChart3, Zap, Users, FileText, Phone, CheckCircle2 } from 'lucide-react'

const modules = [
  { icon: <Target className="w-5 h-5" />,    title: '21 Leads In 21 Days AI Agent',        desc: 'The complete AI-powered system to fill your calendar with $5K–$15K qualified leads in 21 days or less.',     tag: 'CORE MODULE',  color: '#3B82F6' },
  { icon: <Cpu className="w-5 h-5" />,        title: 'Plug & Play AI Agents',               desc: 'Ready-to-deploy AI agents you can plug into your business today for instant lead generation automation.',      tag: 'CORE MODULE',  color: '#8B5CF6' },
  { icon: <BarChart3 className="w-5 h-5" />,  title: 'Sales Machine System',                desc: 'Build a self-running sales machine that closes deals on autopilot while you focus on delivery.',               tag: 'CORE MODULE',  color: '#06B6D4' },
  { icon: <Zap className="w-5 h-5" />,        title: 'Make.com & N8N AI Agent Creation',    desc: 'Build powerful AI automation workflows using Make.com and N8N — zero coding required.',                        tag: 'BONUS',        color: '#10B981' },
  { icon: <Users className="w-5 h-5" />,      title: 'Waalaxy LinkedIn Activation',         desc: 'Activate your LinkedIn presence with Waalaxy automation to generate consistent B2B leads.',                    tag: 'BONUS',        color: '#F59E0B' },
  { icon: <FileText className="w-5 h-5" />,   title: 'Done-For-You Funnel Templates',       desc: '500+ ready-made landing pages, funnel templates, ad creatives and email sequences ready to deploy.',           tag: 'VAULT',        color: '#EC4899' },
  { icon: <Phone className="w-5 h-5" />,      title: 'Cold Outreach & Email Scripts',       desc: 'Battle-tested outreach scripts that have generated millions in pipeline across multiple niches.',              tag: 'VAULT',        color: '#A78BFA' },
  { icon: <CheckCircle2 className="w-5 h-5" />, title: 'Lead Tracking Dashboard',           desc: 'Full CRM tracking system + appointment calendar integration to never lose a lead again.',                      tag: 'BONUS',        color: '#34D399' },
]

export function WhatYouGet() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-12 md:py-24 px-4 md:px-6 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, rgba(59,130,246,0.07) 0%, rgba(139,92,246,0.04) 100%), var(--bg-surface)' }}>
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.05) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-8 md:mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--cta-primary)' }}>
            Inside This AI Agent Bundle
          </p>
          <h2 className="text-2xl md:text-4xl font-black font-display mb-4" style={{ color: 'var(--text-primary)' }}>
            Here&apos;s <span className="gradient-text">Everything You Get</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            A complete done-for-you lead generation system — from finding prospects to closing sales, on autopilot.
          </p>
        </motion.div>

        {/* Dashboard preview image */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8 md:mb-14"
        >
          <div className="absolute -inset-4 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)', filter: 'blur(24px)' }} />
          <Image
            src="/dashboard-mockup.png"
            alt="Admexo Viper Lead Engine — Live Dashboard Preview"
            width={1024}
            height={640}
            className="relative w-full h-auto rounded-2xl mx-auto"
            style={{
              maxWidth: '820px',
              display: 'block',
              margin: '0 auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(59,130,246,0.12)',
            }}
          />
          <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
            📊 Your live dashboard — track every lead, follow-up, and booked appointment
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="card-hover p-5 rounded-2xl flex flex-col gap-3.5"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bg-border)',
              }}
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${mod.color}15`, color: mod.color, border: `1px solid ${mod.color}25` }}>
                  {mod.icon}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
                  style={{ background: `${mod.color}15`, color: mod.color }}>
                  {mod.tag}
                </span>
              </div>
              <h3 className="text-sm font-bold font-display leading-snug" style={{ color: 'var(--text-primary)' }}>
                {mod.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {mod.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
