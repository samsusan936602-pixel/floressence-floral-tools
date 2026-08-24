import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Warranty Policy — Floressence',
  description: 'Warranty Policy for Floressence floral design tools, covering warranty periods, claim processes, and coverage details.',
}

export default function WarrantyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Warranty Policy</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Warranty Overview</h2>
        <p className="text-ink/80 leading-relaxed">Floressence stands behind the quality of our floral design tools and products. This Warranty Policy outlines the warranty coverage provided for products purchased through our website. We offer different warranty periods depending on the product category. This warranty is in addition to any rights you may have under applicable consumer protection laws, which cannot be excluded or limited by this policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Warranty Periods</h2>
        <p className="text-ink/80 leading-relaxed">Floressence offers the following warranty periods for its product categories:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Tools and Hardware (1-Year Warranty):</strong> Floral cutters, shears, scissors, wire organizers, pin holders, knife sets, and other durable hardware are covered by a 1-year limited warranty from the date of purchase.</li>
          <li><strong>Consumables (30-Day Warranty):</strong> Floral foam, adhesive tape, floral wire, ribbons, and other consumable products are covered by a 30-day limited warranty from the date of purchase, covering manufacturing defects only.</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">The warranty period begins on the original purchase date as shown on your order confirmation. Warranty coverage is not reset if the product is replaced under warranty.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. What Is Covered</h2>
        <p className="text-ink/80 leading-relaxed">This warranty covers manufacturing and material defects in products sold by Floressence. Specifically, the warranty covers:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Defective materials used in the construction of the product</li>
          <li>Manufacturing defects, including faulty assembly, poor welding, or incorrect machining</li>
          <li>Products that fail to perform their intended function due to a manufacturing flaw</li>
          <li>Rust or corrosion occurring within the warranty period under normal use conditions (tools and hardware only)</li>
          <li>Blade or edge defects in cutting tools that occur under normal use (not due to dulling from regular use)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. What Is Not Covered</h2>
        <p className="text-ink/80 leading-relaxed">This warranty does not cover damage or defects resulting from:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Normal wear and tear, including blade dulling, surface scratches, and finish wear</li>
          <li>Misuse, abuse, or improper use of the product contrary to the included instructions</li>
          <li>Improper storage, including exposure to extreme temperatures, moisture, or humidity</li>
          <li>Accidental damage, drops, or impacts</li>
          <li>Unauthorized modifications, alterations, or repairs</li>
          <li>Lack of proper maintenance, including failure to clean and oil tools as recommended</li>
          <li>Damage caused by using the product for purposes other than floral design</li>
          <li>Consumable degradation after opening, such as foam drying out or adhesive losing tackiness</li>
          <li>Cosmetic damage that does not affect the functionality of the product</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Warranty Exclusions</h2>
        <p className="text-ink/80 leading-relaxed">This warranty is non-transferable and applies only to the original purchaser of the product. Products purchased from unauthorized resellers, third-party marketplaces, or through unauthorized channels are not covered by this warranty. Warranty coverage requires proof of purchase from Floressence or an authorized retailer. Products sold "as is" or "final sale" are not covered by warranty unless the defect existed at the time of sale and was not disclosed.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Warranty Claim Process</h2>
        <p className="text-ink/80 leading-relaxed">To file a warranty claim, please follow these steps:</p>
        <ul className="list-decimal pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Contact our customer service team at support@floressence.com or (212) 555-0140 with your order number and a description of the defect.</li>
          <li>Provide clear photographs or videos showing the defect and the product condition.</li>
          <li>Our team will review your claim within 3-5 business days and respond with an approval or request for additional information.</li>
          <li>If approved, we will issue a Return Authorization Number and provide instructions for returning the defective product.</li>
          <li>Once we receive and verify the defective product, we will ship a replacement or issue a refund within 5-10 business days.</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">Do not return any product without first obtaining a Return Authorization Number. Unauthorized returns will be refused.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Return of Defective Products</h2>
        <p className="text-ink/80 leading-relaxed">Defective products must be returned to Floressence for warranty evaluation. We will provide a prepaid return shipping label for approved warranty claims. The product must be returned in its original packaging when possible. If the original packaging is no longer available, please package the product securely to prevent further damage during transit. Include a copy of your order confirmation or proof of purchase and the Return Authorization Number with the returned product.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Remedy and Resolution</h2>
        <p className="text-ink/80 leading-relaxed">If a warranty claim is approved, Floressence will, at its sole discretion, either:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Repair the defective product</li>
          <li>Replace the defective product with the same or a comparable product of equal value</li>
          <li>Issue a full refund of the original purchase price</li>
          <li>Issue store credit for the original purchase price</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">The choice of remedy is at Floressence's discretion and depends on product availability, the nature of the defect, and the age of the product. Replacement products carry the remainder of the original warranty period and do not start a new warranty term.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Limitation of Remedies</h2>
        <p className="text-ink/80 leading-relaxed">To the maximum extent permitted by law, the remedies described in this Warranty Policy are your sole and exclusive remedies for any product defect. Floressence shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of or inability to use any product. This limitation does not apply to damages caused by our gross negligence, willful misconduct, or where prohibited by applicable law. Some states do not allow limitations on consequential damages, so this limitation may not apply to you.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Statutory Rights</h2>
        <p className="text-ink/80 leading-relaxed">This warranty gives you specific legal rights, and you may also have other rights that vary from state to state. Nothing in this Warranty Policy excludes, restricts, or modifies any non-excludable statutory rights you may have under applicable federal, state, or local consumer protection laws. If any provision of this warranty is found to be unenforceable, the remaining provisions shall remain in full force and effect.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">11. Contact for Warranty Claims</h2>
        <p className="text-ink/80 leading-relaxed">For warranty claims or questions about this Warranty Policy, please contact us at support@floressence.com or (212) 555-0140. Our customer service team is available Monday through Friday, 9:00 AM to 5:00 PM EST. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
