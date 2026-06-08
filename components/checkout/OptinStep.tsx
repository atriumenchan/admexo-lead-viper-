'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import { toast } from 'sonner'
import { leadSchema, type LeadInput } from '@/lib/validations'
import { Input } from '@/components/ui/Input'

interface OptinModalProps {
  isOpen: boolean
  onClose: () => void
  tier?: string
}

export function OptinModal({ isOpen, onClose, tier = 'basic' }: OptinModalProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    resolver: zodResolver(leadSchema),
    defaultValues: { country_code: '+1' },
  })

  const onSubmit = async (data: Record<string, unknown>) => {
    setLoading(true)
    try {
      const leadData = data as LeadInput
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...leadData,
          utm_source: new URLSearchParams(window.location.search).get('utm_source') || undefined,
          utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || undefined,
          utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || undefined,
        }),
      })

      const json = await res.json()
      if (!res.ok) { toast.error(json.error || 'Something went wrong.'); return }

      sessionStorage.setItem('lead_id', json.lead_id)
      sessionStorage.setItem('lead_first_name', leadData.first_name)
      if (leadData.last_name) sessionStorage.setItem('lead_last_name', leadData.last_name)
      sessionStorage.setItem('lead_email', leadData.email)
      sessionStorage.setItem('lead_mobile', leadData.mobile)

      router.push(`/checkout?tier=${tier}&lead_id=${json.lead_id}`)
    } catch { toast.error('Network error. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 340 }}
            className="relative w-full max-w-sm rounded-3xl overflow-hidden"
            style={{
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              boxShadow: '0 8px 40px rgba(0,0,0,0.18), 0 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            {/* Top gradient bar */}
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #8B5CF6, #3B82F6, #06B6D4)' }} />

            {/* Header */}
            <div className="px-5 pt-5 pb-0 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-black font-display flex items-center gap-2" style={{ color: '#111827' }}>
                  🔓 Get Instant Access
                </h2>
                <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
                  Enter your details below to proceed to checkout
                </p>
              </div>
              <button onClick={onClose}
                className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors hover:bg-gray-100 flex-shrink-0"
                style={{ color: '#9ca3af', background: 'none', border: 'none' }}
                aria-label="Close">
                <X size={14} />
              </button>
            </div>

            {/* Form — CSS vars overridden for white background context */}
            <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-4 flex flex-col gap-3"
              style={{
                '--bg-elevated': '#f9fafb',
                '--bg-border': '#d1d5db',
                '--text-primary': '#111827',
                '--text-muted': '#9ca3af',
                '--accent-blue': '#3b82f6',
                '--status-error': '#ef4444',
              } as React.CSSProperties}>
              <Input placeholder="Your First Name" error={errors.first_name?.message as string} {...register('first_name')} />

              <Input type="email" placeholder="Your Email" error={errors.email?.message as string} {...register('email')} />

              <div className="flex flex-col gap-1">
                <div className="flex items-center rounded-xl overflow-hidden border transition-all duration-200"
                  style={{ background: '#f9fafb', borderColor: errors.mobile ? '#ef4444' : '#d1d5db' }}>
                  <Controller name="mobile" control={control}
                    render={({ field }) => (
                      <PhoneInput international defaultCountry="US" value={field.value as string}
                        onChange={field.onChange} className="w-full px-3 py-3"
                        style={{ background: 'transparent', color: '#111827' }} />
                    )} />
                </div>
                {errors.mobile && <p className="text-xs" style={{ color: 'var(--status-error)' }}>{errors.mobile.message as string}</p>}
              </div>

              <button type="submit" disabled={loading}
                style={{ width: '100%', background: '#16a34a', color: '#fff', fontWeight: 800, fontSize: 16, padding: '14px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                {loading ? '⏳ Processing…' : 'Continue to Checkout →'}
              </button>

              <p className="text-center text-xs" style={{ color: '#9ca3af' }}>
                🔒 Your information is 100% secure and will never be shared.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
