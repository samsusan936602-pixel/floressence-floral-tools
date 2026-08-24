'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Search, User, ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/lib/store/cart'
import { useAuthStore } from '@/lib/store/auth'
import { siteConfig, navLinks } from '@/config/site'
import { cn } from '@/lib/utils'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const pathname = usePathname()
  const cartCount = useCartStore(s => s.getCount())
  const openCart = useCartStore(s => s.openCart)
  const user = useAuthStore(s => s.user)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand-dark text-ivory text-xs py-2 px-4 text-center relative z-50">
        Free shipping on orders over ${siteConfig.freeShippingThreshold} — Craft-grade floral supplies
      </div>

      {/* Fixed header */}
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-soft" style={{ top: '28px' }}>
        <div className="mx-auto max-w-7xl px-4 lg:px-8 h-20 flex items-center justify-between">
          {/* Left: hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 hover:bg-blush-light rounded-full transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 text-ink" />
          </button>

          {/* Center: logo */}
          <Link href="/" className="font-display text-2xl text-brand tracking-tight">
            Floressence
          </Link>

          {/* Right: actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-blush-light rounded-full transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-ink" />
            </button>
            <Link
              href={user ? '/account' : '/login'}
              className="p-2 hover:bg-blush-light rounded-full transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5 text-ink" />
            </Link>
            <button
              onClick={openCart}
              className="p-2 hover:bg-blush-light rounded-full transition-colors relative"
              aria-label={`Cart (${cartCount} items)`}
            >
              <ShoppingBag className="w-5 h-5 text-ink" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand text-ivory text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-soft"
            >
              <form onSubmit={handleSearch} className="mx-auto max-w-2xl px-4 py-4 flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search floral supplies..."
                  className="input-brand"
                  autoFocus
                />
                <button type="submit" className="btn-brand whitespace-nowrap">
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Side curtain nav */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50"
            />
            <motion.nav
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 w-[320px] bg-ivory z-50 overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-soft">
                <span className="font-display text-xl text-brand">Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 hover:bg-blush-light rounded-full"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-ink" />
                </button>
              </div>
              <div className="p-6 space-y-1">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block py-3 px-4 rounded-xl text-lg font-medium transition-colors",
                    pathname === '/' ? 'bg-blush text-brand' : 'text-ink hover:bg-blush-light'
                  )}
                >
                  Home
                </Link>
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block py-3 px-4 rounded-xl font-medium transition-colors",
                      pathname === link.href ? 'bg-blush text-brand' : 'text-ink hover:bg-blush-light'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="p-6 border-t border-soft">
                <Link href="/shop" onClick={() => setMenuOpen(false)} className="btn-brand w-full justify-center mb-3">
                  Shop All Supplies
                </Link>
                <Link href="/contact" onClick={() => setMenuOpen(false)} className="btn-outline w-full justify-center">
                  Contact Us
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
