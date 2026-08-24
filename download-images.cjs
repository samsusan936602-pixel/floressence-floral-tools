const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const imageUrls = JSON.parse(fs.readFileSync(path.join(__dirname, 'image-urls.json'), 'utf8'));
const productsDir = path.join(__dirname, 'public', 'products');
const prefix = 'floressence';

if (!fs.existsSync(productsDir)) fs.mkdirSync(productsDir, { recursive: true });

function download(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
      resolve('skip');
      return;
    }
    const mod = url.startsWith('https') ? https : http;
    const req = mod.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        if (res.headers.location) {
          download(res.headers.location, dest).then(resolve).catch(reject);
          return;
        }
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (buf.length < 1000) { reject(new Error('too small')); return; }
        fs.writeFileSync(dest, buf);
        resolve('ok');
      });
    });
    req.on('error', reject);
    req.setTimeout(20000, () => { req.destroy(); reject(new Error('timeout')); });
  });
}

async function main() {
  let ok = 0, fail = 0, skip = 0;
  const BATCH = 8;
  for (let i = 0; i < imageUrls.length; i += BATCH) {
    const batch = imageUrls.slice(i, i + BATCH);
    const results = await Promise.allSettled(batch.map(async (item) => {
      const filename = `${prefix}-${item.productId}-${item.index}.jpg`;
      const dest = path.join(productsDir, filename);
      const r = await download(item.url, dest);
      if (r === 'skip') skip++;
      else ok++;
      return { ...item, localPath: `/products/${filename}` };
    }));
    for (let j = 0; j < results.length; j++) {
      if (results[j].status === 'rejected') {
        console.error(`FAIL [${i + j}]: ${batch[j].url.substring(0, 80)} — ${results[j].reason.message}`);
        fail++;
      }
    }
    if ((i + BATCH) % 80 === 0 || i + BATCH >= imageUrls.length) {
      console.log(`Progress: ${Math.min(i + BATCH, imageUrls.length)}/${imageUrls.length} | ok=${ok} skip=${skip} fail=${fail}`);
    }
  }
  console.log(`\nDone: ok=${ok} skip=${skip} fail=${fail} total=${imageUrls.length}`);

  // Rewrite products.ts with local paths
  const productsTs = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf8');
  let updated = productsTs;
  for (const item of imageUrls) {
    const filename = `${prefix}-${item.productId}-${item.index}.jpg`;
    const localPath = `/products/${filename}`;
    // Replace CDN URL with local path
    updated = updated.split(item.url).join(localPath);
  }
  fs.writeFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), updated);
  
  // Verify 0 CDN references
  const cdnCount = (updated.match(/cdn\.shopify\.com/g) || []).length;
  console.log(`CDN references remaining: ${cdnCount}`);
  if (cdnCount > 0) console.log('WARNING: Some CDN URLs remain in products.ts');
}

main().catch(console.error);