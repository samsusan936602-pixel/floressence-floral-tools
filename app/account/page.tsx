'use client'

import Link from 'next/link'
import { useAuthStore } from '@/lib/store/auth'

export default function AccountPage() {
  const { user, logout } = useAuthStore()

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="font-display text-4xl text-ink mb-3">Not Signed In</h1>
        <p className="text-ink-soft mb-8">Sign in to view your account.</p>
        <Link href="/login" className="btn-brand">Sign In</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl text-ink">Welcome, {user.name}</h1>
          <p className="text-ink-soft">{user.email}</p>
        </div>
        <button onClick={logout} className="btn-ghost">Sign Out</button>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <Link href="/shop" className="card-brand p-6 hover:shadow-lg transition-shadow">
          <h2 className="font-display text-xl text-ink mb-2">Orders</h2>
          <p className="text-sm text-ink-soft">View your order history and track shipments.</p>
        </Link>
        <Link href="/shop" className="card-brand p-6 hover:shadow-lg transition-shadow">
          <h2 className="font-display text-xl text-ink mb-2">Saved Items</h2>
          <p className="text-sm text-ink-soft">Items you've saved for later.</p>
        </Link>
        <Link href="/contact" className="card-brand p-6 hover:shadow-lg transition-shadow">
          <h2 className="font-display text-xl text-ink mb-2">Support</h2>
          <p className="text-sm text-ink-soft">Contact our team with any questions.</p>
        </Link>
      </div>
    </div>
  )
}
