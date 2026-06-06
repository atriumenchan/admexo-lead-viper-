import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DashboardClient } from './DashboardClient'

export default async function DashboardPage() {
  let user = null
  let membership = null

  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    user = data.user

    if (!user) {
      redirect('/login')
    }

    // Fetch membership
    const { data: membershipData } = await supabase
      .from('memberships')
      .select('*')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    membership = membershipData
  } catch {
    redirect('/login')
  }

  if (!user) redirect('/login')

  const profile = {
    email: user!.email || '',
    first_name: user!.user_metadata?.first_name || '',
    last_name:  user!.user_metadata?.last_name  || '',
  }

  return (
    <DashboardClient
      profile={profile}
      membership={membership}
    />
  )
}
