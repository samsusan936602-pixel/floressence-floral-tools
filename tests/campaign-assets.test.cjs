const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const campaignAssets = [
  'public/campaign/petal-veil-atelier-hero.png',
  'public/campaign/dawn-studio-guide.png',
  'public/campaign/botanical-archive-story.png',
]

for (const asset of campaignAssets) {
  assert.equal(fs.existsSync(path.join(root, asset)), true, `${asset} must exist`)
}

const home = fs.readFileSync(path.join(root, 'app/page.tsx'), 'utf8')
assert.match(home, /\/campaign\/petal-veil-atelier-hero\.png/)
assert.match(home, /\/campaign\/dawn-studio-guide\.png/)
assert.match(home, /\/campaign\/botanical-archive-story\.png/)
assert.match(home, /order-first lg:order-none relative min-h-\[24rem\] sm:min-h-\[32rem\] lg:min-h-0 bg-blush overflow-hidden/)

const paymentIcons = fs.readFileSync(path.join(root, 'components/ui/PaymentIcons.tsx'), 'utf8')
assert.match(paymentIcons, /react-icons\/si/)
for (const mark of ['SiVisa', 'SiMastercard', 'SiAmericanexpress', 'SiDiscover', 'SiPaypal', 'SiApplepay']) {
  assert.match(paymentIcons, new RegExp(mark))
}

console.log('campaign assets and payment marks: PASS')
