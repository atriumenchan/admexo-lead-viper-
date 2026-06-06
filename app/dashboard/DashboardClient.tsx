'use client'

import { motion } from 'framer-motion'
import { NavBar } from '@/components/dashboard/NavBar'
import { BlockCard } from '@/components/dashboard/BlockCard'
import type { Membership } from '@/types/database'

interface DashboardClientProps {
  profile: { email: string; first_name: string; last_name: string }
  membership: Membership | null
}

const coreBlocks = [
  {
    title: '21 Leads In 21 Days AI Agent',
    description: 'The complete AI-powered system to fill your calendar with 21 qualified leads in 21 days.',
    slug: '30-leads-30-days',
    requiredTier: 'basic',
  },
  {
    title: 'Plug & Play AI Agents',
    description: 'Ready-to-display AI agents you can plug into your business today.',
    slug: 'plug-play-agents',
    requiredTier: 'basic',
  },
  {
    title: 'Sales Machine',
    description: 'Build a self-running sales machine that closes deals on autopilot.',
    slug: 'sales-machine',
    requiredTier: 'basic',
  },
]

const bonusBlocks = [
  {
    title: 'Make.com & N8N AI Agent Creation',
    description: 'Build powerful AI agents using Make.com and N8N — no coding needed.',
    slug: 'make-n8n',
    requiredTier: 'silver',
  },
  {
    title: 'Waalaxy LinkedIn Activation',
    description: 'Activate your LinkedIn presence with Waalaxy automation.',
    slug: 'waalaxy-linkedin',
    requiredTier: 'silver',
  },
]

const bumpBlocks = [
  {
    title: 'AI Funnel Copy Creation Agent',
    description: 'Generate full funnel copy — landing pages, micro-offers, order bumps, and high-ticket videos.',
    slug: 'ai-funnel-copy',
    requiredBump: 'bump_funnel_copy',
  },
  {
    title: 'AI Prompts That Build Your Offer For You',
    description: 'Extract a profitable $5K–$15K offer from your expertise in 24 hours.',
    slug: 'ai-prompts-offer',
    requiredBump: 'bump_ai_prompts',
  },
]

const vaultFolders = [
  { title: 'Landing Pages & Funnel Templates',       slug: 'landing-pages',          resourceCount: 10, requiredTier: 'basic' },
  { title: '500+ Meta Ads Editable Templates',        slug: 'meta-ads',               resourceCount: 6,  requiredTier: 'basic' },
  { title: 'Ad Copies & Creatives Vault',             slug: 'ad-copies',              resourceCount: 7,  requiredTier: 'basic' },
  { title: 'Outreach & Cold Email Scripts',           slug: 'outreach',               resourceCount: 2,  requiredTier: 'basic' },
  { title: 'Email Follow-Up Sequences',               slug: 'email-followup',         resourceCount: 2,  requiredTier: 'basic' },
  { title: 'n8n Automation Workflows',                slug: 'n8n-workflows',          resourceCount: 1,  requiredTier: 'basic' },
  { title: '1,000+ AI Ads To Model',                  slug: 'ai-ads-model',           resourceCount: 1,  requiredTier: 'silver' },
  { title: 'AI Prompt Vault Lead Gen Edition',        slug: 'ai-prompt-vault',        resourceCount: 3,  requiredTier: 'basic' },
  { title: 'CRM Tracking & Ads Targeting',            slug: 'crm-tracking',           resourceCount: 3,  requiredTier: 'silver' },
  { title: 'Tripwire Upsell & Booking Funnels',       slug: 'tripwire-funnels',       resourceCount: 3,  requiredTier: 'silver' },
  { title: 'AI Lead Scoring & Qualification Bots',    slug: 'ai-lead-scoring',        resourceCount: 2,  requiredTier: 'gold' },
  { title: 'LinkedIn Lead Hunter Chrome Extension',   slug: 'linkedin-hunter',        resourceCount: 1,  requiredTier: 'gold' },
  { title: 'Content Calendar & Sales Closing Scripts',slug: 'content-calendar',       resourceCount: 3,  requiredTier: 'silver' },
  { title: 'VIP Mastermind + Live Strategy Calls',    slug: 'vip-mastermind',         resourceCount: 2,  requiredTier: 'gold' },
]

const TIER_RANK: Record<string, number> = { basic: 1, silver: 2, gold: 3 }

function userTierRank(tier: string | undefined): number {
  return TIER_RANK[tier || 'none'] || 0
}

export function DashboardClient({ profile, membership }: DashboardClientProps) {
  const tier = membership?.tier
  const rank = userTierRank(tier)
  const hasBumpFunnel = membership?.bump_funnel_copy
  const hasBumpPrompts = membership?.bump_ai_prompts
  const hasAccess = !!membership?.is_active

  const canAccess = (requiredTier: string) => hasAccess && rank >= (TIER_RANK[requiredTier] || 1)

  return (
    <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
      <NavBar email={profile.email} />

      <div className="pt-16 max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold font-display flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            Welcome back 👋
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Pick a block below and start learning.
          </p>
        </motion.div>

        {/* ── CORE BLOCKS ── */}
        <Section title="CORE BLOCKS">
          <HorizontalScroll>
            {coreBlocks.map((block, i) => (
              <BlockCard
                key={block.slug}
                title={block.title}
                description={block.description}
                slug={block.slug}
                isLocked={!canAccess(block.requiredTier)}
              />
            ))}
          </HorizontalScroll>
        </Section>

        {/* ── BONUSES ── */}
        <Section title="BONUSES">
          <HorizontalScroll>
            {bonusBlocks.map((block) => (
              <BlockCard
                key={block.slug}
                title={block.title}
                description={block.description}
                slug={block.slug}
                isLocked={!canAccess(block.requiredTier)}
              />
            ))}
          </HorizontalScroll>
        </Section>

        {/* ── ORDER BUMPS ── */}
        <Section title="ORDER BUMPS">
          <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
            Premium upsell tools. Unlocked instantly for buyers — or grab them now for the same one-time price you paid at checkout.
          </p>
          <HorizontalScroll>
            {bumpBlocks.map((block) => {
              const unlocked = hasAccess && (
                block.requiredBump === 'bump_funnel_copy' ? hasBumpFunnel :
                block.requiredBump === 'bump_ai_prompts'  ? hasBumpPrompts : false
              )
              return (
                <BlockCard
                  key={block.slug}
                  title={block.title}
                  description={block.description}
                  slug={block.slug}
                  isLocked={!unlocked}
                  isUnlocked={!!unlocked}
                  isBump={true}
                />
              )
            })}
          </HorizontalScroll>
        </Section>

        {/* ── VAULT ── */}
        <Section
          title="DONE-FOR-YOU LEAD GEN VAULT"
          badge={
            hasAccess ? (
              <span
                className="text-xs font-bold px-3 py-1 rounded-full uppercase ml-2"
                style={{ background: 'rgba(22,163,74,0.15)', color: 'var(--status-success)', border: '1px solid rgba(22,163,74,0.3)' }}
              >
                VAULT UNLOCKED
              </span>
            ) : null
          }
        >
          <p className="text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
            42 ready-to-deploy assets grouped into 14 folders — landing pages, ad copies, automations, AI prompts, bots and more. All folders are unlocked for you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vaultFolders.map((folder) => (
              <BlockCard
                key={folder.slug}
                title={folder.title}
                description={`${folder.resourceCount} ready-to-deploy ${folder.resourceCount === 1 ? 'resource' : 'resources'} inside`}
                slug={folder.slug}
                resourceCount={folder.resourceCount}
                isLocked={!canAccess(folder.requiredTier)}
                isUnlocked={canAccess(folder.requiredTier)}
              />
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}

function Section({
  title,
  children,
  badge,
}: {
  title: string
  children: React.ReactNode
  badge?: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-12"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 rounded-full" style={{ background: 'var(--cta-primary)' }} />
        <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
          {title}
        </h2>
        {badge}
      </div>
      {children}
    </motion.div>
  )
}

function HorizontalScroll({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex gap-4 overflow-x-auto pb-4"
      style={{ scrollbarWidth: 'thin' }}
    >
      {children}
    </div>
  )
}
