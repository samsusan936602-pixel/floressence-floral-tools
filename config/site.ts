export const siteConfig = {
  name: 'Floressence',
  tagline: 'Tools for the floral craft',
  description: 'Professional floral design tools, foam bases, artificial stems, and DIY flower kits for florists, weddings, and creative studios.',
  url: 'https://floressence.com',
  email: 'support@floressence.com',
  phone: '(212) 555-0140',
  address: {
    line1: '500 Madison Ave',
    line2: 'Suite 20',
    city: 'New York',
    state: 'NY',
    zip: '10022',
    country: 'United States',
  },
  returnsWindowDays: 7,
  freeShippingThreshold: 75,
  social: [],
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
}

export const categories: Category[] = [
  { id: '1', slug: 'floral-foam-bases', name: 'Floral Foam & Bases', description: 'Wet foam blocks, cages, pre-cut shapes, and hat box rounds for secure stem placement.' },
  { id: '2', slug: 'artificial-stems', name: 'Artificial Stems & Branches', description: 'Faux flowers, greenery, branches, and seasonal stems for permanent arrangements.' },
  { id: '3', slug: 'vases-containers', name: 'Vases & Containers', description: 'Glass vases, votive holders, bud vases, and centerpiece vessels for every occasion.' },
  { id: '4', slug: 'diy-flower-kits', name: 'DIY Flower Kits', description: 'Bouquet kits, centerpiece kits, and bouquet bar packs for event floristry.' },
  { id: '5', slug: 'decorative-botanicals', name: 'Decorative Botanicals', description: 'Preserved moss, dried botanicals, and accent naturals for textured designs.' },
  { id: '6', slug: 'wedding-floral-supplies', name: 'Wedding Floral Supplies', description: 'Ceremony arrangements, aisle markers, and bud vase sets for wedding floristry.' },
]

export const navLinks = [
  { label: 'Shop All', href: '/shop' },
  ...categories.map(c => ({ label: c.name, href: `/shop?cat=${c.slug}` })),
  { label: 'About', href: '/about' },
]
