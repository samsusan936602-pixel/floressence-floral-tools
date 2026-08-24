'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthUser {
  email: string
  name: string
}

interface AuthState {
  user: AuthUser | null
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,
      login: async (email, _password) => {
        set({ isLoading: true, error: null })
        try {
          const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password: _password }),
          })
          const data = await res.json()
          if (data.user) {
            set({ user: data.user, isLoading: false })
            return true
          }
          set({ error: data.error || 'Login failed', isLoading: false })
          return false
        } catch {
          set({ error: 'Network error', isLoading: false })
          return false
        }
      },
      register: async (name, email, _password) => {
        set({ isLoading: true, error: null })
        try {
          const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password: _password }),
          })
          const data = await res.json()
          if (data.user) {
            set({ user: data.user, isLoading: false })
            return true
          }
          set({ error: data.error || 'Registration failed', isLoading: false })
          return false
        } catch {
          set({ error: 'Network error', isLoading: false })
          return false
        }
      },
      logout: () => {
        fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
        set({ user: null })
      },
    }),
    { name: 'floressence-auth' }
  )
)
