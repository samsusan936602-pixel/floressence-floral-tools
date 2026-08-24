import type { Metadata } from 'next'
import { DM_Serif_Display, Work_Sans } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CookieBanner } from '@/components/layout/CookieBanner'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { ToastProvider } from '@/components/ui/Toast'

const display = DM_Serif_Display({
  weight: '400',
  variable: '--font-display',
  subsets: ['latin'],
})

const body = Work_Sans({
  variable: '--font-body',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Floressence — Tools for the Floral Craft',
    template: '%s — Floressence',
  },
  description: 'Professional floral design tools, foam bases, artificial stems, and DIY flower kits for florists, weddings, and creative studios.',
  openGraph: {
    title: 'Floressence — Tools for the Floral Craft',
    description: 'Professional floral design tools, foam bases, artificial stems, and DIY flower kits.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">
        <ToastProvider>
          <div className="petal-veil fixed inset-0 z-0" />
          <Header />
          <div id="header-spacer" className="h-20" />
          <main className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  )
}
