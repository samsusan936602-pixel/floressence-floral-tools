'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/lib/store/auth'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [matchError, setMatchError] = useState('')
  const { register, isLoading, error } = useAuthStore()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) { setMatchError('Passwords do not match'); return }
    if (password.length < 6) { setMatchError('Password must be at least 6 characters'); return }
    setMatchError('')
    const ok = await register(name, email, password)
    if (ok) router.push('/account')
  }

  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <h1 className="font-display text-4xl text-ink mb-2">Create Account</h1>
      <p className="text-ink-soft mb-8">Join the Floressence community.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Full name" className="input-brand" value={name} onChange={e => setName(e.target.value)} required />
        <input type="email" placeholder="Email" className="input-brand" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password (min 6 characters)" className="input-brand" value={password} onChange={e => setPassword(e.target.value)} required />
        <input type="password" placeholder="Confirm password" className="input-brand" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        {matchError && <p className="text-red-600 text-sm">{matchError}</p>}
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" disabled={isLoading} className="btn-brand w-full justify-center">
          {isLoading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
      <p className="text-center text-sm text-ink-soft mt-6">
        Already have an account? <Link href="/login" className="link-underline text-brand">Sign in</Link>
      </p>
    </div>
  )
}
