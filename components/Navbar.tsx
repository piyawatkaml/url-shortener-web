'use client'

import { useRouter } from 'next/navigation'

export default function Navbar() {
  const router = useRouter()

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  return (
    <div className="flex justify-between bg-gray-800 p-4 text-white">
      <span>URL Shortener</span>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
