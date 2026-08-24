import { notFound } from 'next/navigation'
import { allProducts, getProductById, getProductsByCategory } from '@/lib/data/products'
import { ProductDetailClient } from './ProductDetailClient'

export function generateStaticParams() {
  return allProducts.map(p => ({ id: p.id }))
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(p => {
    const product = getProductById(p.id)
    if (!product) return { title: 'Product Not Found' }
    return {
      title: product.title,
      description: product.description.substring(0, 160),
    }
  })
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()

  const related = getProductsByCategory(product.categorySlug).filter(p => p.id !== product.id).slice(0, 4)

  return <ProductDetailClient product={product} related={related} />
}
