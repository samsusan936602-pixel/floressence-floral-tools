'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Check } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart'
import { useToast } from '@/components/ui/Toast'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/lib/data/products'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [added, setAdded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const img2Ref = useRef<HTMLImageElement>(null)
  const addItem = useCartStore(s => s.addItem)
  const { toast } = useToast()

  useEffect(() => {
    if (imgRef.current?.complete) setImgLoaded(true)
    if (img2Ref.current?.complete) setImgLoaded(true)
  }, [])

  const availableVariant = product.variants.find(v => v.available) || product.variants[0]

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!availableVariant?.available) return
    addItem({
      productId: product.id,
      variantId: availableVariant.id,
      title: product.title,
      price: availableVariant.price,
      image: product.images[0],
      material: availableVariant.material,
      size: availableVariant.size,
    })
    setAdded(true)
    toast(`${product.title} added to cart`)
    setTimeout(() => setAdded(false), 1500)
  }

  const showSecondImage = hovered && product.images.length > 1

  return (
    <motion.div
      className="group relative"
      whileHover={{ rotate: -1, y: -4 }}
      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/product/${product.id}`} className="block h-full">
        <div className="card-brand h-full flex flex-col overflow-hidden" style={{ transform: 'rotate(1deg)' }}>
          {/* Specimen number — signature element */}
          <div className="absolute top-3 left-3 z-20 specimen-label">
            {product.sku}
          </div>

          {/* Image area */}
          <div className="relative aspect-square overflow-hidden bg-blush-light">
            {/* Skeleton — below image (z-0) so image covers it when loaded */}
            {!imgLoaded && (
              <div className="absolute inset-0 z-0 skeleton-shimmer" />
            )}
            {/* Primary image — above skeleton (z-10) */}
            <img
              ref={imgRef}
              src={product.images[0]}
              alt={product.title}
              loading="eager"
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-300 z-10",
                showSecondImage ? 'opacity-0' : 'opacity-100'
              )}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgLoaded(true)}
            />
            {/* Second image on hover */}
            {product.images.length > 1 && (
              <img
                ref={img2Ref}
                src={product.images[1]}
                alt={`${product.title} alternate view`}
                loading="eager"
                className={cn(
                  "absolute inset-0 w-full h-full object-cover transition-opacity duration-300 z-10",
                  showSecondImage ? 'opacity-100' : 'opacity-0'
                )}
              />
            )}
            {/* Material badge — spec card style */}
            <div className="absolute bottom-3 right-3 bg-ivory/90 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-xs font-medium text-ink-soft">{product.materials[0]}</span>
            </div>
            {/* Quick add */}
            {availableVariant?.available && (
              <button
                onClick={handleQuickAdd}
                className={cn(
                  "absolute bottom-3 left-3 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  added ? "bg-sage text-ivory" : "bg-brand text-ivory hover:bg-brand-dark opacity-0 group-hover:opacity-100"
                )}
                aria-label="Quick add to cart"
              >
                {added ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
            )}
            {!availableVariant?.available && (
              <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
                <span className="bg-ivory text-ink px-4 py-2 rounded-full text-sm font-medium">Sold Out</span>
              </div>
            )}
          </div>

          {/* Info area */}
          <div className="p-4 flex flex-col flex-1">
            <h3 className="font-body text-sm font-semibold text-ink line-clamp-2 mb-1 min-h-[2.5rem]">
              {product.title}
            </h3>
            <p className="text-xs text-ink-soft line-clamp-2 mb-3 flex-1">
              {product.description}
            </p>
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-lg text-brand">{formatPrice(availableVariant?.price || product.price)}</span>
                {product.compareAtPrice && product.compareAtPrice > (availableVariant?.price || product.price) && (
                  <span className="text-xs text-ink-soft line-through">{formatPrice(product.compareAtPrice)}</span>
                )}
              </div>
              <span className="text-xs text-ink-soft">{availableVariant?.size}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
