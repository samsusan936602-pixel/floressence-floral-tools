# Floressence homepage campaign assets and payment marks

## Scope

Refresh only non-catalog promotional imagery on the Floressence homepage and replace the current handcrafted payment-wordmark approximations with a consistent brand-mark system. Product-card and product-detail images remain authentic, locally hosted product photography.

## Selected visual direction

Use the selected **Petal Veil Atelier** image as the Hero’s right-side split-screen background. Its deep burgundy field, translucent textile, dried botanicals, and left-side negative space extend the existing Botanical Specimen Numbers and Petal Veil signature without competing with the Hero copy.

## Asset placement

- **Hero:** selected Petal Veil Atelier image, cropped with `object-position` preserving the burgundy field and botanical veil.
- **Craft Guides:** use the quieter dawn-studio campaign image as editorial artwork, not a product image.
- **Brand Story:** use the archive-table campaign image; it suggests process and material study without inventing a company history or presenting generated products as merchandise.
- **Catalog surfaces:** no generated images. Continue using `public/products/` only.

All campaign images are local static assets under `public/campaign/`, are decorative/promotional, have intentional alt text, and contain no visible logo, price, claim, or product label.

## Payment mark system

- Use maintained, recognizable brand glyphs for Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay rather than CSS/text approximations.
- Present each mark in the same 52 × 34 px ivory tile with a subtle burgundy-tinted border, 8 px radius, and equal optical padding.
- Preserve brand colors inside the marks; the shared tile system provides visual consistency in the footer and checkout.
- Keep accessible labels for the icon group and each payment method; avoid handcrafted inline SVG and `dangerouslySetInnerHTML`.

## Acceptance criteria

1. Hero, Guide, and Brand Story use three local campaign assets and no generated asset is used as a product image.
2. The Hero crop remains legible and balanced at mobile and desktop breakpoints.
3. All six payment methods are recognizable, optically aligned, keyboard-neutral decorative marks with accessible group labeling.
4. No broken asset paths, product-image regressions, or layout shifts.
5. Lint, production build, and route checks pass; visually inspect the homepage, footer, and checkout afterward.

## Out of scope

No product-data changes, payment processing integration, authentication work, checkout-flow behavior changes, or deployment.
