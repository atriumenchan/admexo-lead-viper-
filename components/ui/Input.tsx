'use client'

import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, className = '', id, ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--text-primary)]">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-[var(--bg-elevated)] border
          text-[var(--text-primary)] placeholder:text-[var(--text-muted)]
          text-sm font-body
          outline-none transition-all duration-200
          focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-transparent
          ${error
            ? 'border-[var(--status-error)] focus:ring-[var(--status-error)]'
            : 'border-[var(--bg-border)] hover:border-[var(--accent-blue)]'
          }
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-[var(--status-error)]">{error}</p>}
      {hint && !error && <p className="text-xs text-[var(--text-muted)]">{hint}</p>}
    </div>
  )
})
