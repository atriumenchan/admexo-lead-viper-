'use client'

import { motion } from 'framer-motion'
import { Lock, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface BlockCardProps {
  title: string
  description: string
  slug: string
  resourceCount?: number
  isLocked?: boolean
  isUnlocked?: boolean
  isBump?: boolean
  thumbnailGradient?: string
}

const gradients = [
  'linear-gradient(135deg, #1a0533, #3B0764)',
  'linear-gradient(135deg, #0c1445, #1e3a8a)',
  'linear-gradient(135deg, #051a14, #065f46)',
  'linear-gradient(135deg, #2d1100, #7c2d12)',
  'linear-gradient(135deg, #1a1a2e, #16213e)',
  'linear-gradient(135deg, #0d1b2a, #1b2838)',
]

const thumbnailIcons: Record<string, string> = {
  '30 leads in 30 days': '📊',
  'plug & play': '🤖',
  'sales machine': '🚀',
  'make.com': '⚡',
  'waalaxy': '💼',
  'ai funnel copy': '✍️',
  'ai prompts': '🧠',
  'landing pages': '📄',
  '500+ meta ads': '📱',
  'ad copies': '🎨',
  'outreach': '📧',
  'email follow': '📮',
  'n8n': '🔄',
  '1,000+': '📸',
  'ai prompt vault': '💡',
  'crm': '📊',
  'tripwire': '🎯',
  'ai lead scoring': '🤖',
  'linkedin': '🔗',
  'content calendar': '📅',
  'vip mastermind': '👑',
  'default': '📦',
}

function getThumbnailIcon(title: string): string {
  const lower = title.toLowerCase()
  for (const [key, emoji] of Object.entries(thumbnailIcons)) {
    if (lower.includes(key)) return emoji
  }
  return thumbnailIcons['default']
}

function getThumbnailGradient(index: number): string {
  return gradients[index % gradients.length]
}

export function BlockCard({ title, description, slug, resourceCount, isLocked = false, isUnlocked = false, isBump = false, thumbnailGradient }: BlockCardProps) {
  const icon = getThumbnailIcon(title)

  return (
    <motion.div
      whileHover={!isLocked ? { y: -2 } : {}}
      className={`relative rounded-2xl overflow-hidden flex flex-col ${isLocked ? 'opacity-75' : ''}`}
      style={{
        background: 'var(--gradient-card)',
        border: '1px solid var(--bg-border)',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        minWidth: '260px',
        maxWidth: '320px',
        width: '100%',
      }}
      onMouseEnter={e => {
        if (!isLocked) {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-cyan)'
          ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px var(--accent-cyan-dim)'
        }
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--bg-border)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
      }}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-20 flex gap-1.5 flex-wrap">
        {isBump && (
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full uppercase"
              style={{ background: 'var(--cta-primary)', color: 'white' }}
          >
            BUMP
          </span>
        )}
        {isUnlocked && (
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full uppercase"
            style={{ background: 'var(--status-success)', color: 'white' }}
          >
            UNLOCKED
          </span>
        )}
      </div>

      {/* Thumbnail */}
      <div
        className="relative h-40 flex items-center justify-center"
        style={{ background: thumbnailGradient || getThumbnailGradient(slug.length) }}
      >
        {isLocked && (
          <div
            className="absolute inset-0 flex items-center justify-center z-10"
            style={{ background: 'rgba(0,0,0,0.6)' }}
          >
            <Lock size={32} style={{ color: 'var(--text-muted)' }} />
          </div>
        )}
        <span className="text-5xl">{icon}</span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold font-display leading-snug" style={{ color: 'var(--text-primary)' }}>
          {title}
        </h3>
        <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--text-secondary)' }}>
          {description}
        </p>
        {resourceCount !== undefined && (
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {resourceCount} {resourceCount === 1 ? 'resource' : 'resources'}
          </p>
        )}
        {!isLocked && (
          <a
            href={`#${slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold mt-1 transition-colors"
              style={{ color: 'var(--cta-primary)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--cta-orange-hover)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--cta-orange)')}
          >
            {resourceCount !== undefined ? 'Open folder' : 'Open block'} →
            <ExternalLink size={12} />
          </a>
        )}
        {isLocked && (
          <span className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            🔒 Upgrade to unlock
          </span>
        )}
      </div>
    </motion.div>
  )
}
