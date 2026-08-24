import { NextResponse } from 'next/server'
import { allProducts } from '@/lib/data/products'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q') || ''
  const cat = searchParams.get('cat')
  const ql = q.toLowerCase()

  let results = allProducts.filter(p =>
    p.title.toLowerCase().includes(ql) ||
    p.description.toLowerCase().includes(ql) ||
    p.materials.some(m => m.toLowerCase().includes(ql)) ||
    p.sku.toLowerCase().includes(ql)
  )

  if (cat) results = results.filter(p => p.categorySlug === cat)

  return NextResponse.json({ results, total: results.length, query: q })
}
