import { Suspense } from 'react'
import LoginContent from './LoginContent'
import { Spinner } from '@/components/ui/Spinner'

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
          <Spinner size={32} />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
