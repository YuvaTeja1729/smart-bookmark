'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [stars, setStars] = useState([])

  let supabase
  try {
    supabase = createClient()
  } catch (err) {}

  // Generate random stars
  useEffect(() => {
    const generatedStars = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3,
      top: Math.random() * 100,
      left: Math.random() * 100,
      animationDuration: 2 + Math.random() * 3,
    }))
    setStars(generatedStars)
  }, [])

  const handleGoogleLogin = async () => {
    if (!supabase) {
      setError(
        'Supabase configuration missing! Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local'
      )
      return
    }

    try {
      setLoading(true)
      setError(null)
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    } catch (error) {
      setError('Error logging in: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">

      {/* ⭐ Star Background */}
      <div className="absolute inset-0 z-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white opacity-80 animate-pulse"
            style={{
              width: star.size,
              height: star.size,
              top: `${star.top}%`,
              left: `${star.left}%`,
              animationDuration: `${star.animationDuration}s`,
            }}
          />
        ))}
      </div>

      {/* 🌌 Glow Effect */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-purple-700 opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-700 opacity-30 blur-3xl animate-pulse"></div>

      {/* 🧊 Glass Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white/10 p-10 shadow-2xl backdrop-blur-xl animate-fadeInUp">

        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white tracking-wide">
            Smart Bookmarks
          </h1>
          <p className="mt-3 text-gray-300">
            Explore your digital universe
          </p>
        </div>

        {error && (
          <div className="mt-6 rounded-lg bg-red-500/20 p-4 text-sm text-red-300 border border-red-500/30">
            {error}
          </div>
        )}

        {/* 💎 Apple-Style Google Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="group mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-white/90 px-6 py-3 text-sm font-semibold text-gray-800 shadow-xl transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl hover:bg-white active:scale-95 disabled:opacity-50"
        >
          {loading ? (
            'Signing in...'
          ) : (
            <>
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.6h5.1c-.2 1.3-1.5 3.8-5.1 3.8-3.1 0-5.6-2.6-5.6-5.8s2.5-5.8 5.6-5.8c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.7 3.7 14.6 3 12 3 6.9 3 2.8 7.2 2.8 12s4.1 9 9.2 9c5.3 0 8.8-3.7 8.8-8.9 0-.6-.1-1.1-.2-1.6H12z"
                />
              </svg>
              Continue with Google
            </>
          )}
        </button>

        <p className="mt-6 text-center text-xs text-gray-400">
          Powered by Supabase Auth
        </p>
      </div>

      {/* 🎬 Animation Style */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
