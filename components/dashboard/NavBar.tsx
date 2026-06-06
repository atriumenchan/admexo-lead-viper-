'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LogOut, User } from 'lucide-react'

interface NavBarProps {
  email?: string
}

export function NavBar({ email }: NavBarProps) {
  const router = useRouter()
  const supabase = createClient()
  const initials = email ? email.slice(0, 2).toUpperCase() : 'AI'

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-8 py-3"
      style={{
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--bg-border)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
          style={{ background: 'var(--gradient-violet-cta)', color: 'white' }}
        >
          AI
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold font-display text-sm" style={{ color: 'var(--text-primary)' }}>
            Admexo Viper Lead Engine
          </span>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full uppercase"
            style={{ background: 'rgba(139,92,246,0.15)', color: 'var(--cta-primary)', border: '1px solid rgba(139,92,246,0.3)' }}
          >
            MEMBER LMS
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: 'var(--gradient-blue-accent)', color: 'white' }}
        >
          {initials}
        </div>
        <User size={16} style={{ color: 'var(--text-muted)' }} />
        <button
          onClick={handleSignOut}
          className="flex items-center gap-1.5 text-xs cursor-pointer transition-colors hover:text-white"
          style={{ color: 'var(--text-secondary)', background: 'none', border: 'none' }}
          aria-label="Sign out"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </nav>
  )
}
