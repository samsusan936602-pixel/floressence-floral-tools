'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Check, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart'
import { useToast } from '@/components/ui/Toast'
import { formatPrice } from '@/lib/format'
import { ProductCard } from '@/components/product/ProductCard'
import type { Product } from '@/lib/data/products'

export function ProductDetailClient({ product, related }: { product: Product; related: Product[] }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    Math.max(0, product.variants.findIndex(v => v.available))
  )
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCartStore()
  const { toast } = useToast()

  const variant = product.variants[selectedVariantIdx] || product.variants[0]
  const isAvailable = variant?.available

  const handleAddToCart = () => {
    if (!isAvailable) return
    addItem({
      productId: product.id,
      variantId: variant.id,
      title: product.title,
      price: variant.price,
      image: product.images[0],
      material: variant.material,
      size: variant.size,
    })
    toast(`${product.title} added to cart`)
  }

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-blush-light mb-4">
            <img src={product.images[selectedImage]} alt={product.title} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 specimen-label bg-ivory/90 px-3 py-1 rounded-full">
              {product.sku}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${i === selectedImage ? 'border-brand' : 'border-soft'}`}
                >
                  <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="specimen-label mb-2">{product.sku}</p>
          <h1 className="font-display text-3xl lg:text-4xl text-ink mb-3">{product.title}</h1>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-3xl text-brand">{formatPrice(variant?.price || product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > (variant?.price || product.price) && (
              <span className="text-ink-soft line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>
          <p className="text-ink-soft leading-relaxed mb-6">{product.description}</p>

          {/* Specs */}
          <div className="bg-blush-light rounded-2xl p-4 mb-6">
            <h3 className="font-medium text-ink mb-3 text-sm">Specifications</h3>
            <dl className="grid grid-cols-2 gap-2">
              {product.specs.map((spec, i) => (
                <div key={i}>
                  <dt className="text-xs text-ink-soft">{spec.label}</dt>
                  <dd className="text-sm font-medium text-ink">{spec.value}</dd>
                </div>
              ))}
              <div>
                <dt className="text-xs text-ink-soft">SKU</dt>
                <dd className="text-sm font-medium text-ink">{product.sku}</dd>
              </div>
            </dl>
          </div>

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="mb-6">
              <label className="text-sm font-medium text-ink mb-2 block">Select Option</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantIdx(i)}
                    disabled={!v.available}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${i === selectedVariantIdx ? 'bg-brand text-ivory border-brand' : v.available ? 'bg-ivory text-ink border-soft hover:border-brand' : 'bg-blush-light text-ink-soft opacity-50 cursor-not-allowed'}`}
                  >
                    {v.title} — {formatPrice(v.price)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add */}
          <div className="flex gap-3 mb-6">
            <div className="flex items-center border border-soft rounded-full">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 hover:bg-blush-light rounded-l-full" aria-label="Decrease quantity">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="p-3 hover:bg-blush-light rounded-r-full" aria-label="Increase quantity">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!isAvailable}
              className="btn-brand flex-1 justify-center disabled:opacity-50"
            >
              {isAvailable ? (<><ShoppingBag className="w-5 h-5" /> Add to Cart</>) : 'Sold Out'}
            </button>
          </div>

          <div className="text-xs text-ink-soft space-y-1">
            <p>• 7-day return window — see our <Link href="/returns" className="link-underline text-brand">Returns Policy</Link></p>
            <p>• Free shipping on orders over $75</p>
            <p>• Craft-grade quality, tested by florists</p>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-3xl text-ink mb-8">Related products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  )
}
