'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { UrlService } from '@/lib/api/url.service'

type User = {
  id: number
  email: string
  role: 'user' | 'admin'
  username?: string
}

type ShortUrl = {
  id: number
  original_url: string
  short_url: string
  created_at: string
  user?: {
    email: string
  }
}

export default function DashboardPage() {
  const router = useRouter()

  const [user, setUser] = useState<User | null>(null)
  const [url, setUrl] = useState('')
  const [urls, setUrls] = useState<ShortUrl[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')

    if (!storedUser || !token) {
      router.push('/login')
      return
    }

    setUser(JSON.parse(storedUser))
  }, [router])

  // Fetch URLs after user loaded
  useEffect(() => {
    if (user) {
      fetchUrls()
    }
  }, [user])

  const fetchUrls = async () => {
    try {
      const data = await UrlService.getUrls()
      setUrls(data)
    } catch (err) {
      console.error(err)
      setError('Failed to load URLs')
    }
  }

  // Create short URL
  const handleShorten = async () => {
    if (!url) return

    setLoading(true)
    setError('')

    try {
      await UrlService.createShortUrl(url)
      setUrl('')
      fetchUrls()
    } catch {
      setError('Failed to shorten URL')
    } finally {
      setLoading(false)
    }
  }

  // Logout
  const handleLogout = () => {
    document.cookie = 'token=; Max-Age=0; path=/'
    localStorage.clear()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            {user && (
              <p className="text-sm text-gray-500 mt-1">
                Logged in as{' '}
                <span className="font-medium">
                  {user.username || user.email}
                </span>
              </p>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Shorten URL */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-lg font-semibold text-gray-700">
            Shorten a URL
          </h2>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={handleShorten}
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Shorten'}
            </button>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}
        </div>

        {/* URL Table */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            {user?.role === 'admin'
              ? 'All Shortened URLs'
              : 'My Shortened URLs'}
          </h2>

          {urls.length === 0 ? (
            <p className="text-gray-500 text-sm">No URLs found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3 border">
                      Original URL
                    </th>
                    <th className="text-left px-4 py-3 border">
                      Short URL
                    </th>
                    {user?.role === 'admin' && (
                      <th className="text-left px-4 py-3 border">
                        Owner
                      </th>
                    )}
                    <th className="text-left px-4 py-3 border">
                      Created At
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {urls.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3 border break-all">
                        {item.original_url}
                      </td>

                      <td className="px-4 py-3 border">
                        <a
                          href={item.short_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {item.short_url}
                        </a>
                      </td>

                      {user?.role === 'admin' && (
                        <td className="px-4 py-3 border">
                          {item.user?.email || '-'}
                        </td>
                      )}

                      <td className="px-4 py-3 border text-gray-500">
                        {new Date(item.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
