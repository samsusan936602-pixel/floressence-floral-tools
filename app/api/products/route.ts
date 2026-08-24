import { NextResponse } from 'next/server'
import { allProducts } from '@/lib/data/products'
import { categories } from '@/config/site'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const cat = searchParams.get('category')
  const sort = searchParams.get('sort')
  const limit = searchParams.get('limit')
  const q = searchParams.get('q')

  let products = [...allProducts]

  if (id) {
    const p = products.find(p => p.id === id)
    return p ? NextResponse.json(p) : NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  if (q) {
    const ql = q.toLowerCase()
    products = products.filter(p =>
      p.title.toLowerCase().includes(ql) ||
      p.description.toLowerCase().includes(ql) ||
      p.materials.some(m => m.toLowerCase().includes(ql))
    )
  }

  if (cat) products = products.filter(p => p.categorySlug === cat)

  if (sort === 'price-low') products.sort((a, b) => a.price - b.price)
  else if (sort === 'price-high') products.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') products.sort((a, b) => b.rating - a.rating)

  if (limit) products = products.slice(0, parseInt(limit))

  return NextResponse.json({ products, categories, total: products.length })
}
