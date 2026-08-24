# SITE-014 Floral Design Tools — Site Plan

## Brand
- **Name**: Floressence
- **Domain**: floressence.com
- **Target**: DIY女性, 婚礼从业者, 小型花艺工作室
- **Tone**: Editorial, romantic, craft-forward, botanical
- **Reference**: Hercut floral supply editorial × Afloral botanical aesthetic

## Categories (6)

| slug | name | description | target |
|------|------|-------------|--------|
| floral-foam-bases | Floral Foam & Bases | Wet foam blocks, cages, pre-cut shapes, hat box rounds | 25 |
| artificial-stems | Artificial Stems & Branches | Faux flowers, greenery, branches, seasonal stems | 25 |
| vases-containers | Vases & Containers | Glass vases, holders, bud vases, centerpiece vessels | 20 |
| diy-flower-kits | DIY Flower Kits | Bouquet kits, centerpiece kits, bouquet bar packs | 20 |
| decorative-botanicals | Decorative Botanicals | Moss, dried botanicals, accent naturals | 20 |
| wedding-floral-supplies | Wedding Floral Supplies | Ceremony arrangements, aisle markers, bud vase sets | 20 |

## Product Sources (verified Shopify)

| Store | URL | Status | Products |
|-------|-----|--------|----------|
| Floral Supplies Store | floralsupplies.com | ✅ 200 | Foam blocks, cages, shapes |
| Save on Crafts | save-on-crafts.com | ✅ 200 | Vases, moss, candle holders, decorative |
| Afloral | afloral.com | ✅ 200 | Artificial flowers, stems, garlands, wreaths |
| Flower Moxie | flowermoxie.com | ✅ 200 | DIY wedding arrangements, bud vases, ceremony |
| FiftyFlowers | fiftyflowers.com | ✅ 200 | DIY flower kits, bouquet bar kits, combo packs |
| Bunches Direct | bunchesdirect.com | ✅ 200 | Bulk flowers, chrysanthemums, greenery |

## Design System

### Color Palette: Burgundy + Ivory (NEW — not in 13 existing)
- `--burgundy`: #722F37 (deep wine red — primary brand)
- `--ivory`: #FAF6F0 (warm cream white — background)
- `--blush`: #E8D5D0 (soft blush — surface accent)
- `--sage`: #8B9A7A (muted sage — secondary accent)
- `--ink`: #2A1F1D (dark warm brown-black — text)
- `--gold`: #B8923E (antique gold — detail accent)

### Typography (verified on Google Fonts)
- **Display**: DM Serif Display (elegant high-contrast serif — NEW, not in 24 used fonts)
- **Body**: Work Sans (clean geometric sans — NEW, not in 24 used fonts)

### Design Differentiation Declaration (vs 13 existing sites)

| Dimension | Previous Sites | SITE-014 |
|-----------|---------------|----------|
| Hero | 9 types used | **Split-screen scroll** (text left + product gallery right, parallax depth) |
| Header | Sticky bar (001-012) / Floating pill (013) | **Side curtain nav** (hamburger opens full-height left curtain) |
| ProductCard | Standard (001-012) / Curved price (013) | **Tilted specimen card** (slight rotate-1, botanical specimen label with Latin-style numbering) |
| CartDrawer | Centered modal (001-012) / Bottom sheet (013) | **Right slide-in drawer** (full-height, 420px width, spring physics) |
| Categories | 8 types used | **Magazine spread layout** (editorial 2-column with large numbers) |
| Featured | 6 types used | **Herbarium grid** (specimen-style cards with numbered labels) |
| Shop switch | Link (001-012) / Button+AnimatePresence (013) | **Button+router.push+AnimatePresence** (v8.0 standard) |
| Animation | Various | **Scroll-linked parallax + Petal Veil overlay** |
| Signature 1 | — | **Botanical Specimen Numbers** — large herbarium-style numbered labels (FL-001 to FL-999) |
| Signature 2 | — | **Petal Veil Overlay** — subtle SVG floral pattern overlay at section transitions |

### Anti-AI Pattern Checklist
1. ✅ No blue-purple gradient — burgundy+ivory
2. ✅ No uniform card grids — herbarium specimen grid with tilted cards
3. ✅ No centered-everything hero — split-screen scroll
4. ✅ No Inter/Roboto — DM Serif Display + Work Sans
5. ✅ No opacity:0.8 hover — lift + rotate + shadow
6. ✅ No box-shadow generic — tinted warm shadows
7. ✅ Section variation — ivory/blush/sage backgrounds alternate
8. ✅ No border-radius:12px — organic 20-32px + sharp specimen labels
9. ✅ No stock photos — all local product images
10. ✅ No AI default palette — burgundy+ivory+gold

## Homepage Sections (8)

1. **Hero** — Split-screen: left text "Tools for the floral craft" + CTA, right product gallery carousel
2. **Trust Bar** — 4 signals (Free Shipping $75+ / 7-Day Returns / Craft-Grade Quality / Workshop Support)
3. **Categories** — Magazine spread with large specimen numbers (01-06)
4. **Featured Products** — Herbarium grid, 4 products with specimen labels
5. **Craft Guides** — 3 editorial guides (Foam Basics / Stem Wiring / Centerpiece Design)
6. **Brand Story** — "For florists, by florists" — real materials focus, no fabricated history
7. **Reviews** — 3 reviews with specific product names and locations
8. **Newsletter CTA** — Email capture with botanical illustration accent

## Technical Stack
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- next/font/google (DM Serif Display + Work Sans — verified)
- Product images localized to public/products/
- cubic-bezier(0.32, 0.72, 0, 1)
- Side curtain header (fixed + spacer)
- Right slide-in cart drawer

## Key Constraints
- returnsWindowDays: 7
- Physical address: 500 Madison Ave, Suite 20, New York, NY 10022
- No fabricated reviews — reviewCount === reviews.length (all 0)
- Checkout with credit card form (name + number + expiry + CVC)
- 9 policy pages with address
- No social media buttons
- $3.99-$6.99 low-price items included