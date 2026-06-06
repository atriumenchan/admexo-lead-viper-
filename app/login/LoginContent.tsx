'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { loginSchema, signupSchema, type LoginInput, type SignupInput } from '@/lib/validations'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

type Tab = 'login' | 'signup'

export default function LoginContent() {
  const [tab, setTab] = useState<Tab>('login')
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirectTo') || '/dashboard'

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg-base)' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 65%)' }} />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="relative w-full max-w-md">
        <div className="rounded-3xl p-8"
          style={{ background: 'var(--bg-surface)', border: '1px solid rgba(139,92,246,0.2)', boxShadow: '0 0 80px rgba(139,92,246,0.08), 0 32px 80px rgba(0,0,0,0.4)' }}>

          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}>
              <Lock className="w-7 h-7" style={{ color: 'var(--cta-primary)' }} />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center mb-1 font-display" style={{ color: 'var(--text-primary)' }}>
            Member Access
          </h1>
          <p className="text-center text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            Log in to your Admexo Viper Lead Engine account
          </p>

          <div className="flex rounded-xl p-1 mb-6" style={{ background: 'var(--bg-elevated)' }}>
            {(['login', 'signup'] as Tab[]).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer"
                style={{ background: tab === t ? 'var(--cta-primary)' : 'transparent', color: tab === t ? 'white' : 'var(--text-secondary)' }}>
                {t === 'login' ? 'Log In' : 'Create Account'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === 'login' ? (
              <motion.div key="login" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }}>
                <LoginForm redirectTo={redirectTo} />
              </motion.div>
            ) : (
              <motion.div key="signup" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
                <SignupForm onSuccess={() => setTab('login')} />
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-center text-xs mt-6" style={{ color: 'var(--text-muted)' }}>
            Reach out to us for more support{' '}
            <a href="mailto:support@admexo.com" className="font-medium" style={{ color: 'var(--cta-primary)' }}>
              support@admexo.com
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password })
      if (error) { toast.error(error.message); return }
      router.push(redirectTo)
      router.refresh()
    } catch { toast.error('Something went wrong. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Password</label>
          <a href="#" className="text-xs font-medium" style={{ color: 'var(--cta-primary)' }} onClick={e => e.preventDefault()}>Forgot password?</a>
        </div>
        <div className="relative">
          <input type={showPassword ? 'text' : 'password'} placeholder="Your password"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 focus:ring-2 focus:border-transparent pr-12"
            style={{ background: 'var(--bg-elevated)', border: errors.password ? '1px solid var(--status-error)' : '1px solid var(--bg-border)', color: 'var(--text-primary)' }}
            {...register('password')} />
          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            style={{ color: 'var(--text-muted)', background: 'none', border: 'none' }}
            onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && <p className="text-xs" style={{ color: 'var(--status-error)' }}>{errors.password.message}</p>}
      </div>
      <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} className="mt-2">Sign In</Button>
    </form>
  )
}

function SignupForm({ onSuccess }: { onSuccess: () => void }) {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const { register, handleSubmit, formState: { errors } } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupInput) => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email, password: data.password,
        options: { data: { first_name: data.first_name, last_name: data.last_name } },
      })
      if (error) { toast.error(error.message); return }
      toast.success('Account created! Please check your email to verify.')
      onSuccess()
    } catch { toast.error('Something went wrong. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <Input label="First Name" placeholder="John" error={errors.first_name?.message} {...register('first_name')} />
        <Input label="Last Name" placeholder="Doe" error={errors.last_name?.message} {...register('last_name')} />
      </div>
      <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <Input label="Password" type="password" placeholder="Min. 6 characters" error={errors.password?.message} {...register('password')} />
      <Input label="Confirm Password" type="password" placeholder="Repeat password" error={errors.confirm_password?.message} {...register('confirm_password')} />
      <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} className="mt-2">Create Account</Button>
    </form>
  )
}
