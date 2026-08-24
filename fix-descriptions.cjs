const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'lib', 'data', 'products.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Fix 1: Remove the outdated comment about CDN URLs
content = content.replace(
  '// Product images are CDN URLs — run download-images.cjs to localize',
  '// Product images are localized to /products/'
);

// Fix 2: Truncate descriptions properly — replace substring(0, 500) truncation
// The descriptions were truncated at 500 chars in fix-and-generate.cjs
// Let's re-read raw products and use full descriptions
const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf8'));

// Build a map of id -> full description (stripped HTML, no truncation)
const descMap = {};
for (const p of raw) {
  if (!p.id || !p.body_html) continue;
  let desc = p.body_html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Keep full description but cap at 1000 chars to avoid file size issues
  if (desc.length > 1000) desc = desc.substring(0, 997) + '...';
  descMap[String(p.id)] = desc;
}

// Replace truncated descriptions in products.ts
let replaceCount = 0;
for (const [id, fullDesc] of Object.entries(descMap)) {
  // Escape for JSON string
  const escaped = fullDesc.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
  // Match the pattern: "id": "xxx" ... "description": "old_desc"
  const regex = new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"description":\\s*")[^"]*(")`);
  const match = content.match(regex);
  if (match) {
    const oldDesc = match[1] ? match[1].substring(0, 50) : '?';
    content = content.replace(regex, `$1${escaped}$2`);
    replaceCount++;
  }
}

console.log('Descriptions replaced:', replaceCount);

// Fix 3: Check for descriptions < 100 chars and fix them
const shortDescRegex = /"description":\s*"([^"]{1,99})"/g;
let shortCount = 0;
let m;
while ((m = shortDescRegex.exec(content)) !== null) {
  shortCount++;
}
console.log('Short descriptions (< 100 chars) remaining:', shortCount);

fs.writeFileSync(filePath, content);
console.log('Saved products.ts');

// Verify
const verify = fs.readFileSync(filePath, 'utf8');
const cdnCount = (verify.match(/cdn\.shopify\.com/g) || []).length;
console.log('CDN references:', cdnCount);
const localCount = (verify.match(/\/products\/floressence-/g) || []).length;
console.log('Local image paths:', localCount);
