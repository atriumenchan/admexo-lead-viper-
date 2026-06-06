import { Suspense } from 'react'
import ThankYouContent from './ThankYouContent'
import { Spinner } from '@/components/ui/Spinner'

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
          <Spinner size={32} />
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  )
}
