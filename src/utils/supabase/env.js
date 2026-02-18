function normalizeEnv(value) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/^['"]|['"]$/g, '')
}

function normalizeSupabaseUrl(value) {
  const v = normalizeEnv(value)
  if (!v) return ''
  if (!/^https?:\/\//i.test(v)) return ''
  try {
    return new URL(v).toString().replace(/\/$/, '')
  } catch {
    return ''
  }
}

export function getSupabaseEnv() {
  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL)
  const anonKey = normalizeEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  return { url, anonKey, isConfigured: Boolean(url && anonKey) }
}

