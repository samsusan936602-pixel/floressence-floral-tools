'use client'

import { Suspense, useState, useMemo } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ProductCard } from '@/components/product/ProductCard'
import { allProducts } from '@/lib/data/products'
import { categories } from '@/config/site'
import { RevealOnScroll } from '@/components/animations/RevealOnScroll'
import { ChevronDown } from 'lucide-react'

function ShopContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const currentCat = searchParams.get('cat') || ''
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    let products = currentCat
      ? allProducts.filter(p => p.categorySlug === currentCat)
      : [...allProducts]
    if (sort === 'price-low') products.sort((a, b) => a.price - b.price)
    else if (sort === 'price-high') products.sort((a, b) => b.price - a.price)
    return products
  }, [currentCat, sort])

  const currentCatName = categories.find(c => c.slug === currentCat)?.name || 'All Products'
  const currentCatDesc = categories.find(c => c.slug === currentCat)?.description || 'Browse our full collection of floral design tools and supplies.'

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-ink-soft mb-6">
        <span>Home</span> <span className="mx-2">/</span> <span className="text-ink">{currentCatName}</span>
      </nav>

      <RevealOnScroll>
        <h1 className="font-display text-4xl lg:text-5xl text-ink mb-2">{currentCatName}</h1>
        <p className="text-ink-soft mb-8">{currentCatDesc}</p>
      </RevealOnScroll>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => router.push('/shop')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!currentCat ? 'bg-brand text-ivory' : 'bg-blush-light text-ink hover:bg-blush'}`}
        >
          All Products
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => router.push(`/shop?cat=${cat.slug}`)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentCat === cat.slug ? 'bg-brand text-ivory' : 'bg-blush-light text-ink hover:bg-blush'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Sort + count */}
      <div className="flex items-center justify-between mb-8">
        <p className="text-sm text-ink-soft">{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-ink-soft">Sort:</span>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="input-brand py-1.5 text-sm w-auto"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCat || 'all'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-ink-soft text-lg mb-4">No products found in this category.</p>
          <button onClick={() => router.push('/shop')} className="btn-brand">View All Products</button>
        </div>
      )}
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-ink-soft">Loading...</div>}>
      <ShopContent />
    </Suspense>
  )
}
