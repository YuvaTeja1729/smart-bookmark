'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export default function BookmarksClient({ initialBookmarks, user }) {
  const router = useRouter()
  const [bookmarks, setBookmarks] = useState(initialBookmarks)
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [stars, setStars] = useState([])
  const supabase = createClient()

  // ⭐ Generate stars
  useEffect(() => {
    const generatedStars = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 2 + Math.random() * 3,
    }))
    setStars(generatedStars)
  }, [])

  // 🔄 Realtime subscription (still kept)
  useEffect(() => {
    const channel = supabase
      .channel('bookmarks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setBookmarks((prev) => [payload.new, ...prev])
          } else if (payload.eventType === 'DELETE') {
            setBookmarks((prev) =>
              prev.filter((b) => b.id !== payload.old.id)
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, user.id])

  // ➕ Add Bookmark (Instant)
  const handleAddBookmark = async (e) => {
    e.preventDefault()

    if (!url.trim() || !title.trim()) {
      toast.error('Please fill in both URL and title')
      return
    }

    try {
      setLoading(true)

      const { data, error } = await supabase
        .from('bookmarks')
        .insert([
          {
            url: url.trim(),
            title: title.trim(),
            user_id: user.id,
          },
        ])
        .select()
        .single()

      if (error) throw error

      // ✅ Instant UI update
      setBookmarks((prev) => [data, ...prev])

      setUrl('')
      setTitle('')

      toast.success('Bookmark added successfully!')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  // ❌ Delete Bookmark (Instant)
  const handleDeleteBookmark = async (id) => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return

    try {
      const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', id)

      if (error) throw error

      // ✅ Instant UI removal
      setBookmarks((prev) => prev.filter((b) => b.id !== id))

      toast.success('Bookmark deleted 🗑️')
    } catch (error) {
      toast.error(error.message)
    }
  }

  // 🚪 Sign Out
  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error

      toast.success('Signed out successfully 👋')

      router.push('/login')
      router.refresh()
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">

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
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* 🌌 Glow Effects */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-purple-700 opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-700 opacity-30 blur-3xl animate-pulse"></div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-10">

        <div className="mb-10 flex items-center justify-between animate-fadeInUp">
          <h1 className="text-3xl font-bold text-white">My Bookmarks</h1>
          <button
            onClick={handleSignOut}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            Sign Out
          </button>
        </div>

        <div className="mb-8 rounded-2xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl animate-fadeInUp">
          <h2 className="mb-6 text-xl font-semibold text-white">
            Add New Bookmark
          </h2>

          <form onSubmit={handleAddBookmark} className="space-y-5">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white placeholder-gray-400 backdrop-blur-md focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              required
            />

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Bookmark title"
              className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white placeholder-gray-400 backdrop-blur-md focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Bookmark'}
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl animate-fadeInUp">
          <div className="border-b border-white/10 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">
              Bookmarks ({bookmarks.length})
            </h2>
          </div>

          {bookmarks.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-400">
              No bookmarks yet. Add your first bookmark above!
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {bookmarks.map((bookmark) => (
                <li key={bookmark.id} className="px-6 py-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-medium text-blue-400"
                      >
                        {bookmark.title}
                      </a>
                      <p className="mt-1 text-sm text-gray-400">
                        {bookmark.url}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(bookmark.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteBookmark(bookmark.id)}
                      className="ml-4 text-sm font-medium text-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
