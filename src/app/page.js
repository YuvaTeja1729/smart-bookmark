import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { getSupabaseEnv } from '@/utils/supabase/env'

export const dynamic = 'force-dynamic'

export default async function Home() {
  if (!getSupabaseEnv().isConfigured) {
    redirect('/setup')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/bookmarks')
  } else {
    redirect('/login')
  }
}
