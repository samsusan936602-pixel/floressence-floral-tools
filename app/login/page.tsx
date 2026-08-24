'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/lib/store/auth'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, isLoading, error } = useAuthStore()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const ok = await login(email, password)
    if (ok) router.push('/account')
  }

  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <h1 className="font-display text-4xl text-ink mb-2">Sign In</h1>
      <p className="text-ink-soft mb-8">Welcome back to Floressence.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" className="input-brand" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="input-brand" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" disabled={isLoading} className="btn-brand w-full justify-center">
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      <p className="text-center text-sm text-ink-soft mt-6">
        New here? <Link href="/register" className="link-underline text-brand">Create an account</Link>
      </p>
    </div>
  )
}
