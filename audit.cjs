const fs = require('fs');
const path = require('path');

const productsTs = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf8');
const productsMatch = productsTs.match(/"id":\s*"(\d+)"/g);
const productCount = productsMatch ? productsMatch.length : 0;

const cdnCount = (productsTs.match(/cdn\.shopify\.com/g) || []).length;
const localCount = (productsTs.match(/\/products\/floressence-/g) || []).length;

const cats = {};
const catMatches = productsTs.matchAll(/"categorySlug":\s*"([^"]+)"/g);
for (const m of catMatches) cats[m[1]] = (cats[m[1]] || 0) + 1;

const imgDir = path.join(__dirname, 'public', 'products');
const imgCount = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).length : 0;

const hasPostcss = fs.existsSync(path.join(__dirname, 'postcss.config.mjs'));
const hasNextConfig = fs.existsSync(path.join(__dirname, 'next.config.ts'));
const hasTsConfig = fs.existsSync(path.join(__dirname, 'tsconfig.json'));

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
const nextVersion = pkg.dependencies?.next || 'N/A';

console.log('=== SITE-014 AUDIT ===');
console.log('Product count:', productCount);
console.log('Category counts:', JSON.stringify(cats, null, 2));
console.log('CDN references:', cdnCount);
console.log('Local image paths:', localCount);
console.log('Downloaded image files:', imgCount);
console.log('postcss.config.mjs:', hasPostcss ? 'EXISTS' : 'MISSING');
console.log('next.config.ts:', hasNextConfig ? 'EXISTS' : 'MISSING');
console.log('tsconfig.json:', hasTsConfig ? 'EXISTS' : 'MISSING');
console.log('next version:', nextVersion);

// Check fonts
const layoutTs = fs.readFileSync(path.join(__dirname, 'app', 'layout.tsx'), 'utf8');
const hasDM = layoutTs.includes('DM_Serif_Display');
const hasWorkSans = layoutTs.includes('Work_Sans');
console.log('Font DM Serif Display:', hasDM ? 'OK' : 'MISSING');
console.log('Font Work Sans:', hasWorkSans ? 'OK' : 'MISSING');

// Check output:export
const nextConfig = fs.readFileSync(path.join(__dirname, 'next.config.ts'), 'utf8');
const hasExport = nextConfig.includes("output: 'export'");
console.log('output:export:', hasExport ? 'WARNING - should not have' : 'OK (not present)');

// Check policy pages
const policyPages = ['terms', 'privacy', 'shipping', 'returns', 'refund', 'warranty', 'cookie-policy', 'prop65', 'accessibility'];
for (const p of policyPages) {
  const exists = fs.existsSync(path.join(__dirname, 'app', p, 'page.tsx'));
  console.log(`Policy /${p}:`, exists ? 'OK' : 'MISSING');
}

// Check low price items
const lowPrice = productsTs.match(/"price":\s*([0-9.]+)/g);
const lowItems = lowPrice ? lowPrice.map(m => parseFloat(m.match(/[\d.]+/)[0])).filter(p => p >= 3.99 && p <= 6.99) : [];
console.log('Low-price items ($3.99-$6.99):', lowItems.length);

console.log('\n=== AUDIT COMPLETE ===');
