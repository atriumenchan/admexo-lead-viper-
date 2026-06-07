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
import { Button } from '@/components/ui/Button'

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
              background: 'var(--bg-overlay)',
              border: '1px solid rgba(139,92,246,0.35)',
              boxShadow: '0 0 60px rgba(139,92,246,0.18), 0 24px 60px rgba(0,0,0,0.6)',
            }}
          >
            {/* Top gradient bar */}
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #8B5CF6, #3B82F6, #06B6D4)' }} />

            {/* Header */}
            <div className="px-5 pt-5 pb-0 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-black font-display flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  🔓 Get Instant Access
                </h2>
                <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Enter your details below to proceed to checkout
                </p>
              </div>
              <button onClick={onClose}
                className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-colors hover:bg-white/10 flex-shrink-0"
                style={{ color: 'var(--text-muted)', background: 'none', border: 'none' }}
                aria-label="Close">
                <X size={14} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-4 flex flex-col gap-3">
              <Input placeholder="Your First Name" error={errors.first_name?.message as string} {...register('first_name')} />

              <Input type="email" placeholder="Your Email" error={errors.email?.message as string} {...register('email')} />

              <div className="flex flex-col gap-1">
                <div className="flex items-center rounded-xl overflow-hidden border transition-all duration-200"
                  style={{ background: 'var(--bg-elevated)', borderColor: errors.mobile ? 'var(--status-error)' : 'var(--bg-border)' }}>
                  <Controller name="mobile" control={control}
                    render={({ field }) => (
                      <PhoneInput international defaultCountry="US" value={field.value as string}
                        onChange={field.onChange} className="w-full px-3 py-3"
                        style={{ background: 'transparent', color: 'var(--text-primary)' }} />
                    )} />
                </div>
                {errors.mobile && <p className="text-xs" style={{ color: 'var(--status-error)' }}>{errors.mobile.message as string}</p>}
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} className="mt-1 font-display text-base">
                {loading ? 'Processing…' : 'Continue to Checkout →'}
              </Button>

              <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                🔒 Your information is 100% secure and will never be shared.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
