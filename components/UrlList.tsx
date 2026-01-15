'use client'

import { ShortUrl } from '@/lib/api/url.service'

export default function UrlList({
  urls,
}: {
  urls: ShortUrl[]
}) {
  return (
    <ul className="mt-4 space-y-2">
      {urls.map((u) => (
        <li key={u.id} className="border p-2">
          <div>{u.original_url}</div>
          <div className="text-blue-600">{u.short_url}</div>
        </li>
      ))}
    </ul>
  )
}
