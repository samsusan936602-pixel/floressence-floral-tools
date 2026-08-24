import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { allProducts } from '@/lib/data/products'
import { Scissors, Flower2, Package, Truck } from 'lucide-react'

export const metadata = {
  title: 'About — Floressence',
  description: 'Floressence provides craft-grade floral design tools tested by working florists.',
}

export default function AboutPage() {
  const heroImg = allProducts[5]?.images[0] || ''
  const studioImg = allProducts[10]?.images[0] || ''

  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-8 py-16">
      <RevealOnScroll>
        <p className="specimen-label mb-3">Our Story</p>
        <h1 className="font-display text-5xl lg:text-6xl text-ink mb-6">For florists, by florists</h1>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        {heroImg && (
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-12">
            <img src={heroImg} alt="Floral arrangement" className="w-full h-full object-cover" />
          </div>
        )}
      </RevealOnScroll>

      <RevealOnScroll delay={0.2}>
        <div className="prose-legal max-w-3xl">
          <p className="text-lg text-ink-soft leading-relaxed mb-6">
            Floressence started as a supply closet in a small Brooklyn floral studio. We tested every foam block, stem, and vase in real client work — weddings, events, weekly arrangements — before listing it on our shelves.
          </p>
          <p className="text-ink-soft leading-relaxed mb-6">
            We carry only what works. Not what looks good in a catalog, not what's cheapest to source, not what trends on social media. Every product here has been used in a real arrangement by a working florist.
          </p>
          <p className="text-ink-soft leading-relaxed mb-12">
            Our customers include DIY hobbyists planning their first wedding arrangement, professional florists running weekly delivery routes, and studio artists creating installation pieces. We serve them all with the same commitment: real products, honest descriptions, and craft-grade quality.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.3}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Scissors, title: 'Tested Tools', desc: 'Every product used in real arrangements' },
            { icon: Flower2, title: '180+ Products', desc: 'Curated, not catalog-dumped' },
            { icon: Package, title: 'Careful Packing', desc: 'Zero breakage on fragile shipments' },
            { icon: Truck, title: 'Fast Shipping', desc: 'Orders ship within 1 business day' },
          ].map((item, i) => (
            <div key={i} className="card-brand p-6">
              <item.icon className="w-8 h-8 text-brand mb-3" strokeWidth={1.5} />
              <h3 className="font-display text-lg text-ink mb-1">{item.title}</h3>
              <p className="text-sm text-ink-soft">{item.desc}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.4}>
        {studioImg && (
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden">
            <img src={studioImg} alt="Studio work" className="w-full h-full object-cover" />
          </div>
        )}
      </RevealOnScroll>
    </div>
  )
}
