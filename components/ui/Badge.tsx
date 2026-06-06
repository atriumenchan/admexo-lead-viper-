type BadgeVariant = 'blue' | 'orange' | 'green' | 'muted' | 'cyan'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  blue:   'bg-[var(--accent-blue)] text-white',
  orange: 'bg-[var(--cta-orange)] text-white',
  green:  'bg-[var(--status-success)] text-white',
  muted:  'bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--bg-border)]',
  cyan:   'bg-[var(--accent-cyan)] text-[var(--bg-base)]',
}

export function Badge({ variant = 'blue', children, className = '' }: BadgeProps) {
  return (
    <span className={`
      inline-flex items-center gap-1 px-2.5 py-1 rounded-full
      text-xs font-semibold font-display uppercase tracking-wide
      ${variantStyles[variant]}
      ${className}
    `}>
      {children}
    </span>
  )
}
