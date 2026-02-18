import { getSupabaseEnv } from '@/utils/supabase/env'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default function SetupPage() {
  const { isConfigured } = getSupabaseEnv()

  if (isConfigured) {
    redirect('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">Setup required</h1>
          <p className="mt-2 text-gray-600">
            Supabase environment variables are missing or invalid.
          </p>

          <div className="mt-6 rounded-lg bg-gray-50 p-4 text-sm">
            <p className="font-semibold text-gray-900">
              Create or update <code className="font-mono">.env.local</code> in{' '}
              <code className="font-mono">smart-bookmarks/</code>:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-md bg-black p-4 text-xs text-white">
{`NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_OR_PUBLISHABLE_KEY`}
            </pre>
            <p className="mt-3 text-gray-700">
              Get these from Supabase:{" "}
              <a
                className="underline"
                href="https://app.supabase.com/project/_/settings/api"
                target="_blank"
                rel="noopener noreferrer"
              >
                Project Settings → API
              </a>
              .
            </p>
          </div>

          <p className="mt-6 text-sm text-gray-700">
            After updating env vars, restart the dev server.
          </p>
        </div>
      </div>
    </div>
  )
}

