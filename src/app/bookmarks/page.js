import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import BookmarksClient from './BookmarksClient'
import { getSupabaseEnv } from '@/utils/supabase/env'

export const dynamic = 'force-dynamic'

export default async function BookmarksPage() {
  if (!getSupabaseEnv().isConfigured) {
    redirect('/setup')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: bookmarks, error } = await supabase
    .from('bookmarks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching bookmarks:', error)
  }

  return <BookmarksClient initialBookmarks={bookmarks || []} user={user} />
}
