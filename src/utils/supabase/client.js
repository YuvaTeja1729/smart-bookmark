import { createBrowserClient } from '@supabase/ssr'
import { getSupabaseEnv } from '@/utils/supabase/env'

export function createClient() {
  const { url: supabaseUrl, anonKey: supabaseAnonKey, isConfigured } =
    getSupabaseEnv()

  if (!isConfigured) {
    throw new Error(
      'Missing Supabase environment variables!\n\n' +
      'Please create a .env.local file with:\n' +
      'NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url\n' +
      'NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key\n\n' +
      'Get these from: https://app.supabase.com/project/_/settings/api'
    )
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
