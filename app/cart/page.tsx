'use client'

import Link from 'next/link'
import { useCartStore } from '@/lib/store/cart'
import { formatPrice } from '@/lib/format'
import { Trash2, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore()
  const total = getTotal()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <ShoppingBag className="w-16 h-16 text-blush mx-auto mb-6" strokeWidth={1} />
        <h1 className="font-display text-3xl text-ink mb-3">Your cart is empty</h1>
        <p className="text-ink-soft mb-8">Browse our floral supplies and start crafting.</p>
        <Link href="/shop" className="btn-brand">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl text-ink mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.variantId} className="flex gap-4 bg-surface-elevated p-4 rounded-2xl border border-soft">
              <Link href={`/product/${item.productId}`} className="w-24 h-24 rounded-xl overflow-hidden bg-blush-light flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1">
                <Link href={`/product/${item.productId}`} className="font-medium text-ink hover:text-brand">
                  {item.title}
                </Link>
                <p className="text-sm text-ink-soft mt-1">{item.material} · {item.size}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-8 h-8 rounded-full bg-blush-light flex items-center justify-center" aria-label="Decrease">−</button>
                    <span className="font-medium w-8 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-8 h-8 rounded-full bg-blush-light flex items-center justify-center" aria-label="Increase">+</button>
                  </div>
                  <span className="font-display text-lg text-brand">{formatPrice(item.price * item.quantity)}</span>
                </div>
              </div>
              <button onClick={() => removeItem(item.variantId)} className="p-2 hover:bg-red-50 rounded-lg self-start" aria-label="Remove item">
                <Trash2 className="w-4 h-4 text-ink-soft hover:text-red-600" />
              </button>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-ink-soft hover:text-red-600">Clear cart</button>
        </div>

        <div className="bg-blush-light rounded-3xl p-6 h-fit">
          <h2 className="font-display text-xl text-ink mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-soft">Subtotal</span><span className="font-medium">{formatPrice(total)}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Shipping</span><span className="text-ink-soft">Calculated at checkout</span></div>
            <div className="flex justify-between border-t border-soft pt-2 mt-2">
              <span className="font-medium">Total</span>
              <span className="font-display text-2xl text-brand">{formatPrice(total)}</span>
            </div>
          </div>
          <Link href="/checkout" className="btn-brand w-full justify-center mt-6">Proceed to Checkout</Link>
          <Link href="/shop" className="btn-ghost w-full justify-center mt-2">Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}
