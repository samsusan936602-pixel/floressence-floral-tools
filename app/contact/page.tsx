'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { useToast } from '@/components/ui/Toast'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    toast('Message sent! We\'ll get back to you within 24 hours.')
  }

  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-4">Contact Us</h1>
      <p className="text-ink-soft mb-12">Questions about an order, a product, or a bulk purchase? We're here to help.</p>

      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-brand" />
              <div>
                <p className="font-medium text-ink">Address</p>
                <p className="text-sm text-ink-soft">500 Madison Ave, Suite 20, New York, NY 10022</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand" />
              <div>
                <p className="font-medium text-ink">Phone</p>
                <p className="text-sm text-ink-soft">{siteConfig.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand" />
              <div>
                <p className="font-medium text-ink">Email</p>
                <p className="text-sm text-ink-soft">{siteConfig.email}</p>
              </div>
            </div>
          </div>
          <div className="bg-blush-light rounded-2xl p-6">
            <h3 className="font-display text-lg text-ink mb-2">Hours</h3>
            <p className="text-sm text-ink-soft">Monday–Friday: 9am–6pm EST</p>
            <p className="text-sm text-ink-soft">Saturday: 10am–4pm EST</p>
            <p className="text-sm text-ink-soft">Sunday: Closed</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input placeholder="Your name" className="input-brand" required />
          <input type="email" placeholder="Your email" className="input-brand" required />
          <input placeholder="Subject" className="input-brand" />
          <textarea placeholder="Your message" className="input-brand min-h-[150px] resize-y" required />
          <button type="submit" className="btn-brand w-full justify-center">Send Message</button>
          {submitted && <p className="text-sage-dark text-sm text-center">Thank you! We'll respond within 24 hours.</p>}
        </form>
      </div>
    </div>
  )
}
