import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { siteConfig, categories } from '@/config/site'
import { PaymentIcons } from '@/components/ui/PaymentIcons'

export function Footer() {
  return (
    <footer className="bg-ink text-ivory mt-24 relative z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl mb-4">Floressence</h3>
            <p className="text-ivory/60 text-sm leading-relaxed mb-4 max-w-xs">
              {siteConfig.description}
            </p>
            <div className="space-y-2 text-sm text-ivory/60">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 500 Madison Ave, Suite 20, New York, NY 10022</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> {siteConfig.phone}</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> {siteConfig.email}</p>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-medium text-ivory mb-4">Shop</h4>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-ivory/60 text-sm hover:text-ivory transition-colors">All Products</Link></li>
              {categories.map(c => (
                <li key={c.id}><Link href={`/shop?cat=${c.slug}`} className="text-ivory/60 text-sm hover:text-ivory transition-colors">{c.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-ivory mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-ivory/60 text-sm hover:text-ivory transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-ivory/60 text-sm hover:text-ivory transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-medium text-ivory mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Privacy Policy</Link></li>
              <li><Link href="/shipping" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Shipping Policy</Link></li>
              <li><Link href="/returns" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Returns</Link></li>
              <li><Link href="/refund" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Refund Policy</Link></li>
              <li><Link href="/warranty" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Warranty</Link></li>
              <li><Link href="/cookie-policy" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Cookie Policy</Link></li>
              <li><Link href="/accessibility" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Accessibility</Link></li>
              <li><Link href="/prop65" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/privacy" className="text-ivory/60 text-sm hover:text-ivory transition-colors">Do Not Sell My Info</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ivory/10 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-ivory/40 text-xs">
            © {new Date().getFullYear()} Floressence. All rights reserved.
          </p>
          <PaymentIcons />
        </div>
      </div>
    </footer>
  )
}
