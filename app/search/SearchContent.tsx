'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { ProductCard } from '@/components/product/ProductCard'
import { allProducts } from '@/lib/data/products'

export function SearchContent() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''
  const [searchTerm, setSearchTerm] = useState(q)

  const results = useMemo(() => {
    if (!searchTerm) return []
    const ql = searchTerm.toLowerCase()
    return allProducts.filter(p =>
      p.title.toLowerCase().includes(ql) ||
      p.description.toLowerCase().includes(ql) ||
      p.materials.some(m => m.toLowerCase().includes(ql)) ||
      p.sku.toLowerCase().includes(ql)
    )
  }, [searchTerm])

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl text-ink mb-6">Search</h1>
      <input
        type="text"
        placeholder="Search floral supplies..."
        className="input-brand mb-8"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        autoFocus
      />
      {searchTerm && (
        <p className="text-ink-soft mb-6">
          {results.length} {results.length === 1 ? 'result' : 'results'} for "{searchTerm}"
        </p>
      )}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : searchTerm ? (
        <div className="text-center py-20">
          <p className="text-ink-soft text-lg">No results found. Try a different search term.</p>
        </div>
      ) : null}
    </div>
  )
}
