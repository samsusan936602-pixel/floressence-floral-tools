'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cart'
import { formatPrice } from '@/lib/format'
import { siteConfig } from '@/config/site'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal } = useCartStore()
  const total = getTotal()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-ivory z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-soft">
              <h2 className="font-display text-xl text-ink">Your Cart</h2>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-blush-light rounded-full"
                aria-label="Close cart"
              >
                <X className="w-5 h-5 text-ink" />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8">
                <ShoppingBag className="w-16 h-16 text-blush mb-4" strokeWidth={1} />
                <p className="text-ink-soft text-lg mb-2">Your cart is empty</p>
                <p className="text-ink-soft text-sm mb-6 text-center">Browse our floral supplies and start crafting.</p>
                <Link href="/shop" onClick={closeCart} className="btn-brand">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {items.map(item => (
                    <div key={item.variantId} className="flex gap-3 bg-surface-elevated p-3 rounded-2xl border border-soft">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-blush-light flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-ink line-clamp-1">{item.title}</h3>
                        <p className="text-xs text-ink-soft mt-0.5">{item.material} · {item.size}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="w-7 h-7 rounded-full bg-blush-light flex items-center justify-center hover:bg-blush"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3 text-ink" />
                            </button>
                            <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="w-7 h-7 rounded-full bg-blush-light flex items-center justify-center hover:bg-blush"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3 text-ink" />
                            </button>
                          </div>
                          <span className="font-display text-base text-brand">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="p-1.5 hover:bg-red-50 rounded-lg self-start"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4 text-ink-soft hover:text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-soft p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-ink-soft">Subtotal</span>
                    <span className="font-display text-2xl text-brand">{formatPrice(total)}</span>
                  </div>
                  <p className="text-xs text-ink-soft">
                    {total >= siteConfig.freeShippingThreshold
                      ? 'You qualify for free shipping!'
                      : `Add ${formatPrice(siteConfig.freeShippingThreshold - total)} more for free shipping`}
                  </p>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="btn-brand w-full justify-center"
                  >
                    Checkout
                  </Link>
                  <button onClick={closeCart} className="btn-ghost w-full justify-center">
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
