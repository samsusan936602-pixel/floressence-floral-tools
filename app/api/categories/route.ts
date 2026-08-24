import { NextResponse } from 'next/server'
import { categories } from '@/config/site'
import { allProducts } from '@/lib/data/products'

export async function GET() {
  const catsWithCounts = categories.map(c => ({
    ...c,
    count: allProducts.filter(p => p.categorySlug === c.slug).length,
  }))
  return NextResponse.json({ categories: catsWithCounts })
}
