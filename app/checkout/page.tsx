'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cart'
import { formatPrice } from '@/lib/format'
import { siteConfig } from '@/config/site'
import { Lock, CreditCard, Truck, User } from 'lucide-react'
import { VisaIcon, MastercardIcon, AmexIcon, DiscoverIcon, PaypalIcon, ApplePayIcon } from '@/components/ui/PaymentIcons'

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore()
  const total = getTotal()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', state: '', zip: '',
    cardName: '', cardNumber: '', expiry: '', cvc: '',
  })

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\s/g, '').replace(/\D/g, '').slice(0, 16)
    v = v.match(/.{1,4}/g)?.join(' ') || ''
    setFormData({ ...formData, cardNumber: v })
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 4)
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2)
    setFormData({ ...formData, expiry: v })
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-ink mb-3">Your cart is empty</h1>
        <p className="text-ink-soft mb-8">Add items to your cart before checking out.</p>
        <Link href="/shop" className="btn-brand">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl text-ink mb-2">Checkout</h1>
      <p className="text-ink-soft text-sm mb-8 flex items-center gap-2">
        <Lock className="w-4 h-4" /> 256-bit SSL encrypted checkout
      </p>

      {/* Steps indicator */}
      <div className="flex items-center gap-4 mb-8 text-sm">
        {['Contact', 'Shipping', 'Payment'].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${step > i + 1 ? 'bg-sage text-ivory' : step === i + 1 ? 'bg-brand text-ivory' : 'bg-blush-light text-ink-soft'}`}>
              {step > i + 1 ? '✓' : i + 1}
            </span>
            <span className={step === i + 1 ? 'text-ink font-medium' : 'text-ink-soft'}>{label}</span>
            {i < 2 && <span className="text-ink-soft mx-2">—</span>}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-ink flex items-center gap-2"><User className="w-5 h-5" /> Contact Information</h2>
              <input type="email" placeholder="Email address" className="input-brand" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="First name" className="input-brand" value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} />
                <input placeholder="Last name" className="input-brand" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} />
              </div>
              <button onClick={() => setStep(2)} className="btn-brand w-full justify-center">Continue to Shipping</button>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-ink flex items-center gap-2"><Truck className="w-5 h-5" /> Shipping Address</h2>
              <input placeholder="Street address" className="input-brand" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
              <div className="grid grid-cols-3 gap-4">
                <input placeholder="City" className="input-brand" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
                <input placeholder="State" className="input-brand" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })} />
                <input placeholder="ZIP" className="input-brand" value={formData.zip} onChange={e => setFormData({ ...formData, zip: e.target.value })} />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-ghost">Back</button>
                <button onClick={() => setStep(3)} className="btn-brand flex-1 justify-center">Continue to Payment</button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-ink flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment Details</h2>
              <div className="flex gap-2 mb-4">
                <VisaIcon /><MastercardIcon /><AmexIcon /><DiscoverIcon /><PaypalIcon /><ApplePayIcon />
              </div>
              <input placeholder="Cardholder name" className="input-brand" value={formData.cardName} onChange={e => setFormData({ ...formData, cardName: e.target.value })} />
              <input placeholder="Card number" className="input-brand" value={formData.cardNumber} onChange={handleCardNumberChange} maxLength={19} inputMode="numeric" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="MM/YY" className="input-brand" value={formData.expiry} onChange={handleExpiryChange} maxLength={5} inputMode="numeric" />
                <input placeholder="CVC" className="input-brand" value={formData.cvc} onChange={e => setFormData({ ...formData, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} inputMode="numeric" />
              </div>
              <p className="text-xs text-ink-soft flex items-center gap-1"><Lock className="w-3 h-3" /> Your payment information is encrypted and secure.</p>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-ghost">Back</button>
                <button onClick={() => { clearCart(); window.location.href = '/cart'; }} className="btn-brand flex-1 justify-center">Place Order</button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-blush-light rounded-3xl p-6 h-fit">
          <h2 className="font-display text-xl text-ink mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map(item => (
              <div key={item.variantId} className="flex gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-ivory flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink line-clamp-1">{item.title}</p>
                  <p className="text-xs text-ink-soft">{item.quantity} × {formatPrice(item.price)}</p>
                </div>
                <span className="text-sm font-medium text-ink">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-soft pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-soft">Subtotal</span><span>{formatPrice(total)}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Shipping</span><span>{total >= siteConfig.freeShippingThreshold ? 'Free' : 'Calculated at next step'}</span></div>
            <div className="flex justify-between border-t border-soft pt-2">
              <span className="font-medium">Total</span>
              <span className="font-display text-2xl text-brand">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
