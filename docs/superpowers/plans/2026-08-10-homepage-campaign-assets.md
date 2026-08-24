# Floressence Homepage Campaign Assets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the non-catalog homepage imagery with approved local campaign assets and render six visually consistent, recognizable payment marks.

**Architecture:** Store generated campaign imagery under `public/campaign/` and reference it only from non-product editorial slots in the server-rendered home page. Use `react-icons/si` brand glyphs inside one accessible, locally styled `PaymentMark` primitive consumed by the existing footer and checkout surfaces.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind v4, `react-icons`, Node `assert` test script.

---

## File structure

- Create: `public/campaign/petal-veil-atelier-hero.png` — selected Hero campaign art.
- Create: `public/campaign/dawn-studio-guide.png` — editorial Craft Guides art.
- Create: `public/campaign/botanical-archive-story.png` — editorial Brand Story art.
- Create: `tests/campaign-assets.test.cjs` — static asset and integration acceptance test.
- Modify: `package.json` / `package-lock.json` — add `react-icons` and the deterministic test script.
- Modify: `app/page.tsx` — swap only the Hero, Guide, and Brand Story promotional slots.
- Modify: `components/ui/PaymentIcons.tsx` — shared official brand-mark tile component.
- Modify: `app/globals.css` — payment-tile layout, focus-safe colors, responsive mark sizing.

### Task 1: Add a failing static acceptance test

**Files:**
- Create: `tests/campaign-assets.test.cjs`
- Modify: `package.json`

- [ ] **Step 1: Write the failing test**

```js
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

const paymentIcons = fs.readFileSync(path.join(root, 'components/ui/PaymentIcons.tsx'), 'utf8')
assert.match(paymentIcons, /react-icons\/si/)
for (const mark of ['SiVisa', 'SiMastercard', 'SiAmericanexpress', 'SiDiscover', 'SiPaypal', 'SiApplepay']) {
  assert.match(paymentIcons, new RegExp(mark))
}

console.log('campaign assets and payment marks: PASS')
```

- [ ] **Step 2: Register and run the test to verify it fails**

Add `"test:campaign-assets": "node tests/campaign-assets.test.cjs"` to `package.json`, then run:

```powershell
npm run test:campaign-assets
```

Expected: FAIL because the campaign asset files and `react-icons/si` imports do not yet exist.

### Task 2: Localize the approved campaign art

**Files:**
- Create: `public/campaign/petal-veil-atelier-hero.png`
- Create: `public/campaign/dawn-studio-guide.png`
- Create: `public/campaign/botanical-archive-story.png`

- [ ] **Step 1: Copy the three generated images without altering their originals**

```powershell
Copy-Item 'C:\Users\app\.codex\generated_images\019fea3c-37ad-76b2-bb1d-1459e793543c\exec-0f48d099-1ab8-42b3-a922-9dd35aa7272e.png' 'public/campaign/petal-veil-atelier-hero.png'
Copy-Item 'C:\Users\app\.codex\generated_images\019fea3c-37ad-76b2-bb1d-1459e793543c\exec-815ce76e-b3b6-4af0-972b-4ea00b91522b.png' 'public/campaign/dawn-studio-guide.png'
Copy-Item 'C:\Users\app\.codex\generated_images\019fea3c-37ad-76b2-bb1d-1459e793543c\exec-ee0ea920-8ff7-4866-8931-54ca8a3a3c9f.png' 'public/campaign/botanical-archive-story.png'
```

- [ ] **Step 2: Verify each local asset is substantial and decodable by the dev server**

```powershell
Get-Item public/campaign/*.png | Select-Object Name,Length
```

Expected: exactly three PNG files, each larger than 100 KB.

### Task 3: Replace the editorial homepage image slots

**Files:**
- Modify: `app/page.tsx:39-50,151-180,184-203`

- [ ] **Step 1: Use the Hero image as an atmospheric visual, not a product listing**

Replace the `featured[0]` conditional image and `Featured` product label with one static image:

```tsx
<div className="absolute inset-0">
  <img
    src="/campaign/petal-veil-atelier-hero.png"
    alt="Burgundy botanicals behind a translucent veil in a floral studio"
    className="h-full w-full object-cover object-[68%_center]"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/35 via-transparent to-ivory/10" />
</div>
<p className="absolute bottom-8 right-8 specimen-label rounded-full bg-ivory/85 px-4 py-3 shadow-sm">
  FL-001 · Petal Veil
</p>
```

- [ ] **Step 2: Give each Craft Guide a campaign-image header**

Extend each guide object with the exact `image` field below and render it before the icon using the guide title as alt text:

```ts
image: '/campaign/dawn-studio-guide.png'
```

```tsx
<div className="relative -mx-8 -mt-8 mb-6 aspect-[16/9] overflow-hidden">
  <img src={guide.image} alt="" className="h-full w-full object-cover" />
</div>
```

Use the same source image for this editorial series; it is decorative and must have `alt=""` because title and description already convey each guide's content.

- [ ] **Step 3: Replace the Brand Story product image with archive campaign art**

```tsx
<img
  src="/campaign/botanical-archive-story.png"
  alt="Botanical study papers with burgundy and ivory flowers"
  className="h-full w-full object-cover object-center"
/>
```

- [ ] **Step 4: Run the test and verify the home page reference contract passes**

```powershell
npm run test:campaign-assets
```

Expected: PASS for the three campaign files and their three homepage references; payment import assertions continue to fail until Task 4.

### Task 4: Rebuild the shared payment-mark primitive

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `components/ui/PaymentIcons.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Install maintained payment brand glyphs**

```powershell
npm install react-icons
```

- [ ] **Step 2: Replace CSS/text logo approximations with the shared tile component**

Use exactly these imports and a typed configuration list:

```tsx
import type { IconType } from 'react-icons'
import { SiAmericanexpress, SiApplepay, SiDiscover, SiMastercard, SiPaypal, SiVisa } from 'react-icons/si'

type PaymentMarkProps = { icon: IconType; label: string; className?: string }

function PaymentMark({ icon: Icon, label, className = '' }: PaymentMarkProps) {
  return <span className={`payment-mark ${className}`} role="img" aria-label={label}><Icon aria-hidden="true" /></span>
}
```

Export the six existing named icon components as thin wrappers around `PaymentMark`, preserving the checkout import API. `PaymentIcons` must render its children in a labelled `<div aria-label="Accepted payment methods" role="group">`.

- [ ] **Step 3: Add the one shared visual tile system**

Append these exact CSS rules to `app/globals.css`:

```css
.payment-mark {
  align-items: center;
  background: var(--ivory);
  border: 1px solid color-mix(in srgb, var(--burgundy) 24%, transparent);
  border-radius: 8px;
  color: var(--burgundy);
  display: inline-flex;
  flex: 0 0 52px;
  height: 34px;
  justify-content: center;
  padding: 7px;
}
.payment-mark svg { height: 100%; max-width: 100%; width: auto; }
.payment-mark--mastercard { color: #eb001b; }
.payment-mark--amex { color: #1f72cd; }
.payment-mark--discover { color: #e76f00; }
.payment-mark--paypal { color: #003087; }
.payment-mark--apple-pay { color: #171717; }
```

- [ ] **Step 4: Run the static contract test to verify it passes**

```powershell
npm run test:campaign-assets
```

Expected: `campaign assets and payment marks: PASS`.

### Task 5: Verify the production surface

**Files:**
- Verify: `app/page.tsx`, `components/layout/Footer.tsx`, `app/checkout/page.tsx`

- [ ] **Step 1: Run automated checks**

```powershell
npm run lint
npm run build
node check-routes.cjs
```

Expected: all commands exit 0 and routes report `OK: 33 | FAIL: 0`.

- [ ] **Step 2: Inspect three visual states at desktop and mobile widths**

At 1440 px and 375 px, inspect the homepage Hero, Craft Guides, Brand Story, footer payment group, and checkout Payment step. Confirm that the Hero copy remains independent of generated art, campaign images are never in product cards, the shared payment tiles have no clipping, and no horizontal overflow appears.

- [ ] **Step 3: Commit the focused change if Git becomes available**

```powershell
git add app/page.tsx app/globals.css components/ui/PaymentIcons.tsx package.json package-lock.json public/campaign tests/campaign-assets.test.cjs docs/superpowers
git commit -m "feat: refresh Floressence campaign imagery"
```

Expected: skip this step only while the project remains outside a Git working tree.

## Self-review

- Spec coverage: Tasks 2-3 implement three local non-catalog image replacements; Task 4 implements the six payment marks; Task 5 covers lint, build, route and visual checks.
- Completeness scan: no incomplete directives or undefined implementation choices remain.
- Type consistency: `PaymentMarkProps`, `IconType`, `PaymentMark`, existing named payment exports, and `PaymentIcons` are defined in the same component module.
