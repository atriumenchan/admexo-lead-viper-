'use client'

import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

type Variant = 'primary' | 'blue' | 'green' | 'ghost' | 'outline' | 'danger'
type Size = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: 'btn-primary text-white',
  blue:    'btn-blue text-white',
  green:   'btn-green text-white',
  ghost:   'btn-ghost',
  outline: 'bg-transparent border border-[var(--accent-blue)] text-[var(--text-accent)] hover:bg-[var(--bg-elevated)] transition-all duration-200',
  danger:  'bg-[var(--status-error)] text-white hover:opacity-90 transition-all duration-200',
}

const sizeClasses: Record<Size, string> = {
  sm:  'px-4 py-2 text-xs rounded-xl gap-1.5',
  md:  'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg:  'px-6 py-3.5 text-sm rounded-2xl gap-2',
  xl:  'px-8 py-4 text-base rounded-2xl gap-2.5',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading = false, fullWidth = false, children, className = '', disabled, style, ...props },
  ref
) {
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      whileHover={!disabled && !loading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.97 } : {}}
      className={`
        inline-flex items-center justify-center font-semibold font-display
        transition-all duration-200 cursor-pointer select-none
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      style={style}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </motion.button>
  )
})
