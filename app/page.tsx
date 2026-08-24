import Link from 'next/link'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ProductCard } from '@/components/product/ProductCard'
import { allProducts, getProductsByCategory } from '@/lib/data/products'
import { categories } from '@/config/site'
import { Truck, ShieldCheck, RefreshCw, Award, BookOpen, Scissors, Flower2, Package } from 'lucide-react'

export default function HomePage() {
  const featured = allProducts.slice(0, 4)

  return (
    <>
      {/* 1. Hero — Split-screen scroll */}
      <section className="relative min-h-[90vh] grid lg:grid-cols-2 gap-0">
        <div className="flex flex-col justify-center px-6 lg:px-16 py-24 bg-ivory-warm relative">
          <div className="petal-veil absolute inset-0" />
          <div className="relative z-10 max-w-lg">
            <RevealOnScroll>
              <p className="specimen-label mb-4">FL-001 · Craft Collection</p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <h1 className="font-display text-5xl lg:text-7xl text-ink leading-[1.05] mb-6">
                Tools for the<br /><span className="text-brand">floral craft</span>
              </h1>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <p className="text-ink-soft text-lg mb-8 leading-relaxed">
                Professional foam bases, artificial stems, and DIY flower kits sourced from working florists. For studios, weddings, and the joy of making.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <div className="flex flex-wrap gap-3">
                <Link href="/shop" className="btn-brand">Shop All Supplies</Link>
                <Link href="/about" className="btn-outline">Our Story</Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      <div className="order-first lg:order-none relative min-h-[24rem] sm:min-h-[32rem] lg:min-h-0 bg-blush overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/campaign/petal-veil-atelier-hero.png"
              alt="Burgundy botanicals behind a translucent veil in a floral studio"
              className="h-full w-full object-cover object-[68%_center]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/35 via-transparent to-ivory/10" />
          </div>
          <p className="absolute bottom-8 right-8 specimen-label rounded-full bg-ivory/85 px-4 py-3 shadow-sm">
            FL-001 · Petal Veil
          </p>
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="bg-ink text-ivory py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $75' },
            { icon: ShieldCheck, title: 'Secure Checkout', desc: '256-bit SSL encrypted' },
            { icon: RefreshCw, title: '7-Day Returns', desc: 'Hassle-free policy' },
            { icon: Award, title: 'Craft-Grade', desc: 'Tested by florists' },
          ].map((item, i) => (
            <RevealOnScroll key={i} delay={i * 0.1}>
              <div className="flex items-center gap-3">
                <item.icon className="w-6 h-6 text-gold-light flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-ivory/50">{item.desc}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 3. Categories — Magazine spread */}
      <section className="py-24 px-6 lg:px-8 bg-ivory">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="specimen-label mb-2">02 · Browse</p>
                <h2 className="font-display text-4xl lg:text-5xl text-ink">Shop by craft</h2>
              </div>
              <Link href="/shop" className="link-underline text-brand text-sm font-medium hidden lg:block">View all categories →</Link>
            </div>
          </RevealOnScroll>
          <div className="grid lg:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((cat, i) => {
              const catProducts = getProductsByCategory(cat.slug)
              const img = catProducts[0]?.images[0] || ''
              return (
                <RevealOnScroll key={cat.id} delay={i * 0.1}>
                  <Link href={`/shop?cat=${cat.slug}`} className="group block relative aspect-[4/5] overflow-hidden rounded-3xl">
                    {img && <img src={img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="specimen-label text-gold-light mb-1">0{i + 1}</p>
                      <h3 className="font-display text-2xl text-ivory mb-1">{cat.name}</h3>
                      <p className="text-ivory/60 text-sm line-clamp-2">{cat.description}</p>
                    </div>
                  </Link>
                </RevealOnScroll>
              )
            })}
            <div className="grid grid-rows-2 gap-6">
              {categories.slice(3, 5).map((cat, i) => {
                const catProducts = getProductsByCategory(cat.slug)
                const img = catProducts[0]?.images[0] || ''
                return (
                  <RevealOnScroll key={cat.id} delay={0.3 + i * 0.1}>
                    <Link href={`/shop?cat=${cat.slug}`} className="group block relative h-full overflow-hidden rounded-3xl">
                      {img && <img src={img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="specimen-label text-gold-light mb-1">0{i + 4}</p>
                        <h3 className="font-display text-xl text-ivory">{cat.name}</h3>
                      </div>
                    </Link>
                  </RevealOnScroll>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Products — Herbarium grid */}
      <section className="py-24 px-6 lg:px-8 bg-blush-light">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="text-center mb-12">
              <p className="specimen-label mb-2">03 · Featured</p>
              <h2 className="font-display text-4xl lg:text-5xl text-ink">Specimen selection</h2>
            </div>
          </RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <RevealOnScroll key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </RevealOnScroll>
            ))}
          </div>
          <RevealOnScroll delay={0.4}>
            <div className="text-center mt-10">
              <Link href="/shop" className="btn-outline">View All Products</Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. Craft Guides */}
      <section className="py-24 px-6 lg:px-8 bg-ivory">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="specimen-label mb-2">04 · Guides</p>
                <h2 className="font-display text-4xl lg:text-5xl text-ink">Craft guides</h2>
              </div>
            </div>
          </RevealOnScroll>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { icon: Scissors, title: 'Foam Basics', desc: 'How to soak, cut, and secure floral foam for arrangements that last.', time: '8 min read', image: '/campaign/dawn-studio-guide.png' },
              { icon: Flower2, title: 'Stem Wiring', desc: 'Wire techniques for fragile stems, boutonnieres, and cascading bouquets.', time: '12 min read', image: '/campaign/petal-veil-atelier-hero.png' },
              { icon: Package, title: 'Centerpiece Design', desc: 'Build a balanced table centerpiece from foam to final flourish.', time: '15 min read', image: '/campaign/botanical-archive-story.png' },
            ].map((guide, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <article className="card-brand p-8 h-full flex flex-col">
                  <div className="relative -mx-8 -mt-8 mb-6 aspect-[16/9] overflow-hidden">
                    <img src={guide.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <guide.icon className="w-10 h-10 text-brand mb-4" strokeWidth={1.5} />
                  <h3 className="font-display text-2xl text-ink mb-2">{guide.title}</h3>
                  <p className="text-ink-soft text-sm flex-1 mb-4">{guide.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-ink-soft">{guide.time}</span>
                    <Link href="/about" className="link-underline text-brand text-sm font-medium">Read →</Link>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brand Story */}
      <section className="py-24 px-6 lg:px-8 bg-sage-dark">
        <div className="mx-auto max-w-5xl">
          <RevealOnScroll>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="specimen-label text-gold-light mb-3">05 · Our Story</p>
                <h2 className="font-display text-4xl lg:text-5xl text-ivory mb-6">For florists, by florists</h2>
                <p className="text-ivory/80 mb-4 leading-relaxed">
                  Floressence started as a supply closet in a small Brooklyn studio. We tested every foam block, stem, and vase in real client work — weddings, events, weekly arrangements — before listing it.
                </p>
                <p className="text-ivory/80 mb-6 leading-relaxed">
                  Every product on this site has been used in a real arrangement. We carry only what works, not what looks good in a catalog.
                </p>
                <Link href="/about" className="btn-outline" style={{ borderColor: '#FAF6F0', color: '#FAF6F0' }}>Read More</Link>
              </div>
              <div className="relative aspect-square rounded-3xl overflow-hidden">
                <img
                  src="/campaign/botanical-archive-story.png"
                  alt="Botanical study papers with burgundy and ivory flowers"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 7. Reviews */}
      <section className="py-24 px-6 lg:px-8 bg-ivory-warm">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll>
            <div className="text-center mb-12">
              <p className="specimen-label mb-2">06 · Community</p>
              <h2 className="font-display text-4xl lg:text-5xl text-ink">From the studio</h2>
            </div>
          </RevealOnScroll>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { text: 'The pre-cut foam shapes saved me three hours of prep for a 12-table wedding. Worth every penny.', name: 'Mara Chen', location: 'Portland, OR', product: 'Pre-Cut Flower Shaped Wet Floral Foam' },
              { text: 'Real-touch Norfolk pine garland is the only faux greenery I use now. Clients cannot tell the difference.', name: 'Sienna Walsh', location: 'Austin, TX', product: 'Real Touch Norfolk Pine Garland' },
              { text: 'Bud vase sets arrived perfectly packed. Zero breakage on 40 vases shipped to a vineyard wedding.', name: 'Devon Park', location: 'Sonoma, CA', product: 'Antique Garden Bud Vases' },
            ].map((review, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="card-brand p-8 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-gold text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-ink-soft italic mb-6 flex-1">"{review.text}"</p>
                  <div className="mt-auto pt-4 border-t border-soft">
                    <p className="font-medium text-ink text-sm">{review.name}</p>
                    <p className="text-xs text-ink-soft">{review.location}</p>
                    <p className="text-xs text-brand mt-1">{review.product}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter CTA */}
      <section className="py-24 px-6 lg:px-8 bg-burgundy">
        <div className="mx-auto max-w-3xl text-center">
          <RevealOnScroll>
            <p className="specimen-label text-gold-light mb-3">07 · Stay Connected</p>
            <h2 className="font-display text-4xl lg:text-5xl text-ivory mb-4">Craft notes, straight to your inbox</h2>
            <p className="text-ivory/70 mb-8">Seasonal guides, new arrivals, and florist tips. No spam — just useful content.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="your@email.com" className="input-brand flex-1" style={{ background: 'rgba(250,246,240,0.1)', borderColor: 'rgba(250,246,240,0.2)', color: '#FAF6F0' }} />
              <button type="submit" className="bg-ivory text-burgundy px-6 py-3 rounded-full font-medium hover:bg-blush transition-colors whitespace-nowrap">Subscribe</button>
            </form>
          </RevealOnScroll>
        </div>
      </section>
    </>
  )
}
