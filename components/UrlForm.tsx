'use client'

import { useState } from 'react'

export default function UrlForm({
  onSubmit,
}: {
  onSubmit: (url: string) => void
}) {
  const [url, setUrl] = useState('')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(url)
        setUrl('')
      }}
      className="flex gap-2"
    >
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        className="flex-1 border p-2"
      />
      <button className="bg-blue-600 px-4 text-white">
        Shorten
      </button>
    </form>
  )
}
