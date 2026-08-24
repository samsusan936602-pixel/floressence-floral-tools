const http = require('http');
const fs = require('fs');
const path = require('path');

// Read products.ts to get first product ID
const productsTs = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf8');
const idMatch = productsTs.match(/"id":\s*"(\d+)"/);
const firstId = idMatch ? idMatch[1] : '';

const routes = [
  '/', '/shop', '/shop?cat=floral-foam-bases', '/shop?cat=artificial-stems',
  '/shop?cat=vases-containers', '/shop?cat=diy-flower-kits',
  '/shop?cat=decorative-botanicals', '/shop?cat=wedding-floral-supplies',
  `/product/${firstId}`, '/cart', '/checkout', '/search', '/search?q=foam',
  '/login', '/register', '/account', '/about', '/contact', '/faq',
  '/terms', '/privacy', '/shipping', '/returns', '/refund',
  '/warranty', '/cookie-policy', '/prop65', '/accessibility',
  '/api/products', '/api/categories', '/api/search?q=foam',
  '/sitemap.xml', '/robots.txt',
];

let done = 0, ok = 0, fail = 0;
const failures = [];

routes.forEach(r => {
  const req = http.get({ hostname: '127.0.0.1', port: 3214, path: r, timeout: 30000 }, res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      const code = res.statusCode;
      if (code === 200 || code === 302) { ok++; }
      else { fail++; failures.push(`${code} ${r}`); }
      done++;
      if (done === routes.length) {
        console.log(`Routes tested: ${routes.length} | OK: ${ok} | FAIL: ${fail}`);
        if (failures.length) { console.log('Failures:'); failures.forEach(f => console.log('  ' + f)); }
        process.exit(0);
      }
    });
  });
  req.on('error', e => {
    fail++; failures.push(`ERR ${r} ${e.message}`);
    done++;
    if (done === routes.length) {
      console.log(`Routes tested: ${routes.length} | OK: ${ok} | FAIL: ${fail}`);
      if (failures.length) { console.log('Failures:'); failures.forEach(f => console.log('  ' + f)); }
      process.exit(0);
    }
  });
  req.on('timeout', () => {
    req.destroy();
    fail++; failures.push(`TIMEOUT ${r}`);
    done++;
    if (done === routes.length) {
      console.log(`Routes tested: ${routes.length} | OK: ${ok} | FAIL: ${fail}`);
      if (failures.length) { console.log('Failures:'); failures.forEach(f => console.log('  ' + f)); }
      process.exit(0);
    }
  });
});
