import { Suspense } from 'react'
import CheckoutContent from './CheckoutContent'
import { Spinner } from '@/components/ui/Spinner'

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
          <Spinner size={32} />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  )
}
