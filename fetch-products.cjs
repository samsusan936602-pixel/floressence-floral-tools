const fs = require('fs');
const path = require('path');
const https = require('https');

const STORES = [
  { name: 'floralsupplies', url: 'https://www.floralsupplies.com/products.json?limit=250&page=1', cats: ['floral-foam-bases','vases-containers'] },
  { name: 'save-on-crafts', url: 'https://www.save-on-crafts.com/products.json?limit=250&page=1', cats: ['decorative-botanicals','vases-containers'] },
  { name: 'afloral', url: 'https://www.afloral.com/products.json?limit=250&page=1', cats: ['artificial-stems'] },
  { name: 'flowermoxie', url: 'https://flowermoxie.com/products.json?limit=250&page=1', cats: ['wedding-floral-supplies'] },
  { name: 'fiftyflowers', url: 'https://www.fiftyflowers.com/products.json?limit=250&page=1', cats: ['diy-flower-kits'] },
  { name: 'bunchesdirect', url: 'https://www.bunchesdirect.com/products.json?limit=250&page=1', cats: ['decorative-botanicals'] },
  { name: 'afloral-p2', url: 'https://www.afloral.com/products.json?limit=250&page=2', cats: ['artificial-stems'] },
  { name: 'save-on-crafts-p2', url: 'https://www.save-on-crafts.com/products.json?limit=250&page=2', cats: ['decorative-botanicals','vases-containers'] },
  { name: 'floralsupplies-p2', url: 'https://www.floralsupplies.com/products.json?limit=250&page=2', cats: ['floral-foam-bases'] },
  { name: 'flowermoxie-p2', url: 'https://flowermoxie.com/products.json?limit=250&page=2', cats: ['wedding-floral-supplies'] },
  { name: 'fiftyflowers-p2', url: 'https://www.fiftyflowers.com/products.json?limit=250&page=2', cats: ['diy-flower-kits'] },
  { name: 'bunchesdirect-p2', url: 'https://www.bunchesdirect.com/products.json?limit=250&page=2', cats: ['decorative-botanicals'] },
];

const OUTFILE = path.join(__dirname, 'raw-products.json');

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.setTimeout(15000, () => { req.destroy(); reject(new Error('timeout')); });
  });
}

async function main() {
  let allRaw = [];
  if (fs.existsSync(OUTFILE)) {
    allRaw = JSON.parse(fs.readFileSync(OUTFILE, 'utf8'));
    console.log(`Resuming with ${allRaw.length} existing products`);
  }
  const done = new Set(allRaw.map(p => p._store));
  for (const store of STORES) {
    if (done.has(store.name)) { console.log(`Skip ${store.name} (done)`); continue; }
    try {
      console.log(`Fetching ${store.name}...`);
      const json = await fetchJSON(store.url);
      const products = json.products || [];
      console.log(`  Got ${products.length} products`);
      for (const p of products) {
        allRaw.push({ ...p, _store: store.name, _possibleCats: store.cats });
      }
    } catch (e) {
      console.error(`  Error: ${e.message}`);
    }
    fs.writeFileSync(OUTFILE, JSON.stringify(allRaw, null, 2));
    console.log(`  Saved (${allRaw.length} total)`);
  }
  console.log(`\nTotal raw products: ${allRaw.length}`);
}

main().catch(console.error);