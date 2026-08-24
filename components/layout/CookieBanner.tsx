'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useUIStore } from '@/lib/store/ui'

export function CookieBanner() {
  const [show, setShow] = useState(false)
  const { cookieConsent, setCookieConsent } = useUIStore()

  useEffect(() => {
    if (cookieConsent === null) {
      const timer = setTimeout(() => setShow(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [cookieConsent])

  const handleAccept = () => {
    setCookieConsent(true)
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && cookieConsent === null && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-soft p-4 lg:p-6"
        >
          <div className="mx-auto max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-sm text-ink-soft flex-1">
              We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies are used at this time.
            </p>
            <button onClick={handleAccept} className="btn-brand whitespace-nowrap">
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
