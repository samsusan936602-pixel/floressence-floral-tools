const fs = require('fs');
const path = require('path');

const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf8'));
console.log(`Raw products: ${raw.length}`);

// Category keywords
const CAT_KEYWORDS = {
  'floral-foam-bases': ['foam', 'floral foam', 'oasis', 'foam block', 'foam cage', 'foam disc', 'wet foam', 'pre-cut', 'floral netting', 'chicken wire', 'floral tape', 'tape'],
  'artificial-stems': ['artificial', 'faux', 'fake', 'silk', 'real touch', 'stem', 'branch', 'garland', 'wreath', 'bush', 'spray', 'pick', 'bouquet silk', 'potted plant', 'norfolk', 'eucalyptus', 'fern', 'pine', 'ivy', 'lavender stem', 'ranunculus', 'peony', 'rose stem', 'poppy', 'dahlia', 'carnation', 'sunflower', 'hydrangea', 'magnolia', 'tulip', 'lily', 'orchid', 'baby breath', 'gypsophila'],
  'vases-containers': ['vase', 'votive', 'holder', 'candle holder', 'glass', 'bottle', 'jar', 'urn', 'planter', 'pot', 'bucket', 'box', 'container', 'centerpiece vessel', 'pillar holder', 'mercury glass', 'square vase', 'cylinder', 'bud vase'],
  'diy-flower-kits': ['diy', 'kit', 'combo', 'bouquet bar', 'flower kit', 'centerpiece kit', 'pack', 'bundle', 'set of', 'small pack', 'medium pack', 'large pack', 'designer bouquet', 'ready to go', 'arrangement'],
  'decorative-botanicals': ['moss', 'dried', 'preserved', 'botanical', 'natural', 'twig', 'branch decorative', 'wheat', 'pampas', 'dried flower', 'potpourri', 'accent', 'decorative ball', 'reindeer moss', 'sheet moss', 'sola', 'wood', 'rattan', 'wicker', 'burlap', 'ribbon', 'twine', 'raffia', 'lace'],
  'wedding-floral-supplies': ['wedding', 'ceremony', 'aisle', 'pillar', 'arch', 'backdrop', 'bridal', 'boutonniere', 'corsage', 'bud vase set', 'centerpiece arrangement', 'urn arrangement', 'floral crown', 'bouquet wedding', 'reception', 'event'],
};

const BLACKLIST = ['candle', 'wax', 'wick', 'fragrance', 'perfume', 'oil', 'diffuser', 'incense', 'soap', 'lotion', 'book', 'magazine', 'journal', 'card', 'gift set', 'match', 'snuffer', 'tray', 'plate', 'napkin', 'tablecloth', 'linen', 'apron', 'tote', 'bag purse', 'clothing', 'apparel', 'jewelry', 'earring', 'necklace', 'ring', 'bracelet', 'watch', 'pillow', 'throw', 'blanket', 'curtain', 'rug', 'art print', 'poster', 'frame', 'mirror', 'clock', 'lamp', 'light', 'bulb', 'battery', 'charger', 'cable', 'phone case', 'sticker', 'decal', 'wallpaper', 'tile'];

const SIZE_PATTERNS = /(\d+["″]?\s*(?:x\s*\d+["″]?)?|small|medium|large|mini|set of \d+|\d+\s*pcs?|\d+\s*pack|\d+\s*bunch\w*|\d+\s*stems?)/i;
const MATERIAL_PATTERNS = /(glass|plastic|metal|wood|ceramic|foam|wire|polyester|silk|cement|grapevine|paper|cotton|jute|burlap|mercury|crystal|bamboo|rattan|wicker|terracotta|stoneware|porcelain)/i;

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]+>/g, ' ').replace(/&[^;]+;/g, ' ').replace(/\s+/g, ' ').trim();
}

function guessCategory(title, body, possibleCats) {
  const text = (title + ' ' + body).toLowerCase();
  // Check blacklist first
  for (const bl of BLACKLIST) {
    if (text.includes(bl) && !text.includes('floral') && !text.includes('foam') && !text.includes('vase') && !text.includes('stem')) return null;
  }
  // Try possible cats first
  for (const cat of possibleCats) {
    const kws = CAT_KEYWORDS[cat] || [];
    for (const kw of kws) {
      if (text.includes(kw)) return cat;
    }
  }
  // Then all cats
  let bestCat = null, bestScore = 0;
  for (const [cat, kws] of Object.entries(CAT_KEYWORDS)) {
    let score = 0;
    for (const kw of kws) {
      if (text.includes(kw)) score++;
    }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestScore > 0 ? bestCat : null;
}

function guessMaterial(title, body) {
  const text = (title + ' ' + body).toLowerCase();
  const m = text.match(MATERIAL_PATTERNS);
  if (m) return m[1].charAt(0).toUpperCase() + m[1].slice(1);
  // Infer from title
  if (text.includes('foam')) return 'Floral Foam';
  if (text.includes('glass') || text.includes('vase') || text.includes('votive')) return 'Glass';
  if (text.includes('wire') || text.includes('cage')) return 'Metal Wire';
  return 'Mixed Materials';
}

function guessSize(title) {
  const m = title.match(SIZE_PATTERNS);
  if (m) return m[1];
  if (title.toLowerCase().includes('set')) {
    const sm = title.match(/set of (\d+)/i);
    if (sm) return `Set of ${sm[1]}`;
  }
  return 'One Size';
}

function generateSpecs(title, body, cat) {
  const text = (title + ' ' + body).toLowerCase();
  const specs = [];
  // Material
  const mat = guessMaterial(title, body);
  specs.push({ label: 'Material', value: mat });
  // Size
  const size = guessSize(title);
  specs.push({ label: 'Size', value: size });
  // Category-specific
  if (cat === 'floral-foam-bases') {
    specs.push({ label: 'Type', value: text.includes('cage') ? 'Cage' : text.includes('disc') || text.includes('round') ? 'Disc' : text.includes('pre-cut') ? 'Pre-Cut' : 'Block' });
    specs.push({ label: 'Use', value: 'Wet Floral Foam' });
  } else if (cat === 'artificial-stems') {
    specs.push({ label: 'Type', value: text.includes('garland') ? 'Garland' : text.includes('wreath') ? 'Wreath' : text.includes('branch') ? 'Branch' : text.includes('bush') ? 'Bush' : 'Stem' });
    specs.push({ label: 'Real Touch', value: text.includes('real touch') ? 'Yes' : 'No' });
  } else if (cat === 'vases-containers') {
    specs.push({ label: 'Type', value: text.includes('votive') ? 'Votive Holder' : text.includes('bud vase') ? 'Bud Vase' : text.includes('urn') ? 'Urns' : text.includes('pillar') ? 'Pillar Holder' : 'Vase' });
    specs.push({ label: 'Finish', value: text.includes('mercury') ? 'Mercury Glass' : text.includes('clear') ? 'Clear Glass' : 'Mixed' });
  } else if (cat === 'diy-flower-kits') {
    specs.push({ label: 'Includes', value: text.includes('centerpiece') ? 'Centerpiece Materials' : text.includes('bouquet') ? 'Bouquet Materials' : 'Mixed Flower Kit' });
    specs.push({ label: 'Pack Size', value: size });
  } else if (cat === 'decorative-botanicals') {
    specs.push({ label: 'Type', value: text.includes('moss') ? 'Preserved Moss' : text.includes('dried') ? 'Dried Botanical' : text.includes('wood') || text.includes('twig') ? 'Wood/Twig' : 'Decorative Accent' });
    specs.push({ label: 'Preserved', value: text.includes('preserved') || text.includes('moss') ? 'Yes' : 'No' });
  } else if (cat === 'wedding-floral-supplies') {
    specs.push({ label: 'Use', value: text.includes('ceremony') ? 'Ceremony' : text.includes('aisle') ? 'Aisle Marker' : text.includes('bud vase') ? 'Reception Tables' : 'Wedding Arrangement' });
    specs.push({ label: 'Type', value: text.includes('urn') ? 'Urns Arrangement' : text.includes('pillar') ? 'Pillar Arrangement' : 'Floral Arrangement' });
  }
  return specs;
}

function generateSKU(cat, idx) {
  const prefix = {
    'floral-foam-bases': 'FB',
    'artificial-stems': 'AS',
    'vases-containers': 'VC',
    'diy-flower-kits': 'DK',
    'decorative-botanicals': 'DB',
    'wedding-floral-supplies': 'WS',
  }[cat] || 'FL';
  return `FL-${prefix}-${String(idx).padStart(4, '0')}`;
}

// Process
const seen = new Set();
const processed = [];
const catCounts = {};
let skuIdx = 1;

for (const p of raw) {
  // Dedup by handle
  if (seen.has(p.handle)) continue;
  
  // Must have variants
  if (!p.variants || p.variants.length === 0) continue;
  
  // Filter sold out (all variants unavailable)
  const allUnavailable = p.variants.every(v => !v.available);
  if (allUnavailable) continue;
  
  // Must have images
  if (!p.images || p.images.length === 0) continue;
  
  // Filter "Default Title" only products with no real content
  const title = (p.title || '').trim();
  if (!title || title === 'Default Title') continue;
  
  // Strip HTML from body
  const body = stripHtml(p.body_html || '');
  
  // Must have description > 30 chars
  if (body.length < 30) continue;
  
  // Categorize
  const cat = guessCategory(title, body, p._possibleCats || []);
  if (!cat) continue;
  
  // Price > 0
  const availableVariants = p.variants.filter(v => v.available && parseFloat(v.price) > 0);
  if (availableVariants.length === 0) continue;
  
  // Images: unique URLs
  const images = [...new Set(p.images.map(img => img.src))].slice(0, 4);
  if (images.length < 1) continue;
  
  // Build variants
  const variants = availableVariants.map(v => {
    const vTitle = (v.title || 'One Size').replace('Default Title', 'One Size');
    const material = guessMaterial(title + ' ' + vTitle, body);
    const sizeMatch = vTitle.match(SIZE_PATTERNS);
    const size = sizeMatch ? sizeMatch[1] : 'One Size';
    return {
      id: String(v.id),
      title: vTitle,
      price: parseFloat(v.price),
      available: v.available,
      material,
      size,
    };
  });
  
  // Build product
  const product = {
    id: String(p.id),
    title,
    handle: p.handle,
    description: body.substring(0, 500),
    price: parseFloat(availableVariants[0].price),
    compareAtPrice: availableVariants[0].compare_at_price ? parseFloat(availableVariants[0].compare_at_price) : null,
    images, // CDN URLs - will be replaced after download
    categorySlug: cat,
    rating: 0,
    reviewCount: 0,
    reviews: [],
    variants,
    sku: generateSKU(cat, skuIdx),
    materials: [guessMaterial(title, body)],
    specs: generateSpecs(title, body, cat),
  };
  
  // Cap per category at 30
  if ((catCounts[cat] || 0) >= 30) continue;

  // Image dedup across products
  const hasUniqueImg = images.some(img => !seen.has('img_' + img));
  if (!hasUniqueImg) continue;
  images.forEach(img => seen.add('img_' + img));
  seen.add(p.handle);

  processed.push(product);
  catCounts[cat] = (catCounts[cat] || 0) + 1;
  skuIdx++;
}

console.log('\nProcessed products:', processed.length);
console.log('Category counts:', catCounts);

// Ensure we have $3.99-$6.99 items
const lowPrice = processed.filter(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Low-price items ($3.99-$6.99):', lowPrice.length);
if (lowPrice.length < 3) {
  console.log('WARNING: Need more low-price items. Check bunchesdirect products.');
}

// Generate products.ts
const ts = `// AUTO-GENERATED — do not edit manually
// Generated from raw-products.json via fix-and-generate.cjs
// Product images are CDN URLs — run download-images.cjs to localize

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  material: string;
  size: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  categorySlug: string;
  rating: number;
  reviewCount: number;
  reviews: never[];
  variants: ProductVariant[];
  sku: string;
  materials: string[];
  specs: ProductSpec[];
}

export const allProducts: Product[] = ${JSON.stringify(processed, null, 2)};

export const getProductById = (id: string) => allProducts.find(p => p.id === id);
export const getProductsByCategory = (slug: string) => allProducts.filter(p => p.categorySlug === slug);
export const getFeaturedProducts = (limit = 4) => allProducts.slice(0, limit);
`;

fs.writeFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), ts);
console.log('\nWrote lib/data/products.ts with', processed.length, 'products');

// Also save CDN URLs for download
const imageUrls = [];
for (const p of processed) {
  for (let i = 0; i < p.images.length; i++) {
    imageUrls.push({ productId: p.id, index: i, url: p.images[i] });
  }
}
fs.writeFileSync(path.join(__dirname, 'image-urls.json'), JSON.stringify(imageUrls, null, 2));
console.log('Wrote image-urls.json with', imageUrls.length, 'image URLs');
