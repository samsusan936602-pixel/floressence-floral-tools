import type { MetadataRoute } from 'next'
import { allProducts } from '@/lib/data/products'
import { siteConfig } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: '', priority: 1, changeFrequency: 'daily' as const },
    { url: '/shop', priority: 0.9, changeFrequency: 'daily' as const },
    { url: '/about', priority: 0.5, changeFrequency: 'monthly' as const },
    { url: '/contact', priority: 0.5, changeFrequency: 'monthly' as const },
    { url: '/faq', priority: 0.5, changeFrequency: 'monthly' as const },
    { url: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/shipping', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/returns', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/refund', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/warranty', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/cookie-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/accessibility', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/prop65', priority: 0.3, changeFrequency: 'yearly' as const },
  ]

  const productPages = allProducts.map(p => ({
    url: `/product/${p.id}`,
    priority: 0.7,
    changeFrequency: 'weekly' as const,
  }))

  return [...staticPages, ...productPages].map(p => ({
    url: `${siteConfig.url}${p.url}`,
    lastModified: new Date(),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
}
