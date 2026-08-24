'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQS = [
  { cat: 'Orders', q: 'How long does order processing take?', a: 'Orders are processed within 1 business day. You will receive a confirmation email with tracking once your order ships.' },
  { cat: 'Orders', q: 'Can I modify or cancel my order?', a: 'Yes, you can modify or cancel within 2 hours of placing your order. Contact us at support@floressence.com or (212) 555-0140.' },
  { cat: 'Orders', q: 'Do you offer bulk pricing for studios?', a: 'Yes, we offer studio pricing on orders of 20+ units. Contact us for a custom quote.' },
  { cat: 'Shipping', q: 'Do you ship internationally?', a: 'Currently we ship within the United States only, including Alaska and Hawaii with surcharges.' },
  { cat: 'Shipping', q: 'What about PO Box or APO/FPO addresses?', a: 'PO Box delivery is available for small items only. APO/FPO addresses are supported via USPS Priority Mail.' },
  { cat: 'Shipping', q: 'How much does shipping cost?', a: 'Shipping is free on orders over $75. Below that, rates are calculated at checkout based on weight and destination.' },
  { cat: 'Returns', q: 'What is your return policy?', a: 'We accept returns within 7 days of delivery. Items must be unused and in original packaging. See our Returns page for details.' },
  { cat: 'Returns', q: 'Can I return foam or consumable items?', a: 'Floral foam and consumable items are non-returnable once opened, unless defective.' },
  { cat: 'Returns', q: 'How do I get a return label?', a: 'Contact us within 7 days of delivery and we will email you a prepaid return label. The cost will be deducted from your refund.' },
  { cat: 'Products', q: 'Are your artificial stems UV-resistant?', a: 'Most of our artificial stems are suitable for indoor or sheltered outdoor use. Check the product specifications for details.' },
  { cat: 'Products', q: 'Do you carry seasonal items?', a: 'Yes, we carry seasonal stems and decorative items. Sign up for our newsletter to be notified of new arrivals.' },
  { cat: 'Products', q: 'What foam type should I use for fresh flowers?', a: 'Wet floral foam (also called Oasis) is designed for fresh flower arrangements. Dry foam is for silk or artificial stems.' },
  { cat: 'Account', q: 'Do I need an account to order?', a: 'No, you can check out as a guest. Creating an account lets you track orders and save favorites.' },
  { cat: 'Account', q: 'How do I reset my password?', a: 'Click "Sign In" then "Forgot Password." You will receive a reset link by email.' },
  { cat: 'Account', q: 'Is my payment information secure?', a: 'Yes, all payments are processed through 256-bit SSL encryption. We never store your card details.' },
  { cat: 'Wholesale', q: 'Do you offer wholesale accounts?', a: 'Yes, registered businesses can apply for a wholesale account with discounted pricing. Contact us for details.' },
  { cat: 'Wholesale', q: 'Can I pick up my order?', a: 'Local pickup is available at our New York location by appointment. Select "Local Pickup" at checkout.' },
  { cat: 'Wholesale', q: 'Do you offer event rentals?', a: 'We do not offer rentals at this time. All products are available for purchase only.' },
]

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0)
  const categories = [...new Set(FAQS.map(f => f.cat))]

  return (
    <div className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-3">FAQ</h1>
      <p className="text-ink-soft mb-12">Frequently asked questions about orders, shipping, returns, and products.</p>

      {categories.map(cat => (
        <div key={cat} className="mb-8">
          <h2 className="font-display text-xl text-brand mb-4">{cat}</h2>
          <div className="space-y-2">
            {FAQS.filter(f => f.cat === cat).map((faq, i) => {
              const idx = FAQS.indexOf(faq)
              return (
                <div key={i} className="bg-surface-elevated rounded-2xl border border-soft overflow-hidden">
                  <button
                    onClick={() => setOpen(open === idx ? null : idx)}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <span className="font-medium text-ink text-sm">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-ink-soft flex-shrink-0 transition-transform ${open === idx ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {open === idx && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-sm text-ink-soft leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
