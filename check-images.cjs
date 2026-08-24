const fs = require('fs');
const path = require('path');
const http = require('http');

const productsTs = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf8');

// Extract all image paths
const imgPaths = [];
const matches = productsTs.matchAll(/"images":\s*\[([^\]]+)\]/g);
for (const m of matches) {
  const imgs = m[1].match(/"([^"]+)"/g);
  if (imgs) {
    for (const img of imgs) {
      const p = img.replace(/"/g, '');
      imgPaths.push(p);
    }
  }
}

console.log('Total image references in products.ts:', imgPaths.length);

// Check which ones are missing on disk
const imgDir = path.join(__dirname, 'public');
const missing = [];
for (const p of imgPaths) {
  const localPath = path.join(imgDir, p.replace(/^\//, ''));
  if (!fs.existsSync(localPath)) {
    missing.push(p);
  }
}
console.log('Missing from disk:', missing.length);
if (missing.length > 0) {
  console.log('First 20 missing:');
  missing.slice(0, 20).forEach(p => console.log('  ' + p));
}

// Check first 4 featured products specifically
const allProductsMatch = productsTs.match(/"id":\s*"(\d+)"[\s\S]*?"images":\s*\[([^\]]+)\]/g);
if (allProductsMatch) {
  const featured = allProductsMatch.slice(0, 4);
  console.log('\n=== Featured Products (first 4) ===');
  for (const m of featured) {
    const idMatch = m.match(/"id":\s*"(\d+)"/);
    const imgs = m.match(/"([^"]+)"/g);
    const id = idMatch ? idMatch[1] : '?';
    console.log(`Product ${id}: ${imgs ? imgs.length : 0} images`);
    if (imgs) {
      for (const img of imgs.slice(0, 3)) {
        const p = img.replace(/"/g, '');
        const localPath = path.join(imgDir, p.replace(/^\//, ''));
        const exists = fs.existsSync(localPath);
        const size = exists ? fs.statSync(localPath).size : 0;
        console.log(`  ${exists ? 'OK' : 'MISSING'} ${p} (${size} bytes)`);
      }
    }
  }
}

// Check via HTTP
const firstIdMatch = productsTs.match(/"id":\s*"(\d+)"/);
if (firstIdMatch) {
  const firstId = firstIdMatch[1];
  // Find first image path for first product
  const firstProductMatch = productsTs.match(new RegExp(`"id":\\s*"${firstId}"[\\s\\S]*?"images":\\s*\\[([^\\]]+)\\]`));
  if (firstProductMatch) {
    const firstImg = firstProductMatch[1].match(/"([^"]+)"/);
    if (firstImg) {
      const imgPath = firstImg[1];
      console.log('\nHTTP check for:', imgPath);
      http.get({ hostname: '127.0.0.1', port: 3214, path: imgPath, timeout: 5000 }, res => {
        console.log('HTTP status:', res.statusCode);
        process.exit(0);
      }).on('error', e => {
        console.log('HTTP error:', e.message);
        process.exit(0);
      });
    }
  }
}

// Check description truncation
const descs = productsTs.matchAll(/"description":\s*"([^"]+)"/g);
let truncated = 0;
let shortCount = 0;
for (const m of descs) {
  if (m[1].endsWith('...') || m[1].endsWith('…')) truncated++;
  if (m[1].length < 100) shortCount++;
}
console.log('\n=== Description Check ===');
console.log('Descriptions ending with ...:', truncated);
console.log('Descriptions < 100 chars:', shortCount);
