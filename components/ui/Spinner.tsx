import { Loader2 } from 'lucide-react'

interface SpinnerProps {
  size?: number
  className?: string
}

export function Spinner({ size = 20, className = '' }: SpinnerProps) {
  return (
    <Loader2
      style={{ width: size, height: size }}
      className={`animate-spin text-[var(--accent-blue)] ${className}`}
    />
  )
}
