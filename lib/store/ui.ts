'use client'

import { create } from 'zustand'

interface UIState {
  cookieConsent: boolean | null
  setCookieConsent: (v: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  cookieConsent: null,
  setCookieConsent: (v) => set({ cookieConsent: v }),
}))
