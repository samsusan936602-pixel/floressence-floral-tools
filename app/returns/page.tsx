import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Returns Policy — Floressence',
  description: 'Returns Policy for Floressence, including return eligibility, conditions, and the return authorization process.',
}

export default function ReturnsPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Returns Policy</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Return Window</h2>
        <p className="text-ink/80 leading-relaxed">Floressence accepts returns within 7 days of the delivery date. The 7-day return window begins on the date that the carrier confirms delivery to your shipping address. Returns postmarked after the 7-day window will not be accepted and will be returned to the sender at the customer's expense. We encourage you to inspect your order immediately upon receipt and initiate a return promptly if needed.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Return Authorization Process</h2>
        <p className="text-ink/80 leading-relaxed">All returns must be authorized by Floressence before being shipped back. To request a return authorization (RA), please contact us at support@floressence.com with your order number, the item(s) you wish to return, and the reason for the return. Once your request is approved, we will issue a Return Authorization Number and provide return shipping instructions. Items returned without an RA number will not be accepted and will be returned to the sender.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Condition Requirements</h2>
        <p className="text-ink/80 leading-relaxed">Returned items must be in new, unused, and resalable condition. Products must be free from signs of use, wear, damage, or modification. All original packaging, including boxes, inserts, tags, and labels, must be intact and in their original condition. Items that have been used, altered, or damaged by the customer will not be eligible for a return and will be returned to the customer at their expense. We reserve the right to refuse returns that do not meet these condition requirements.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Original Packaging</h2>
        <p className="text-ink/80 leading-relaxed">All returned products must include their original packaging. This includes product boxes, blister packs, instruction manuals, warranty cards, and any accessories or components that came with the product. Items returned without original packaging may be subject to a restocking fee of up to 25% or may be refused entirely. If original packaging was damaged upon delivery, please contact us before initiating a return to discuss alternatives.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Non-Returnable Items</h2>
        <p className="text-ink/80 leading-relaxed">The following items are non-returnable for hygiene, safety, or customization reasons:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Consumable products that have been opened, including floral foam, adhesive tape, and floral wire</li>
          <li>Custom or personalized items, including engraved tools and custom-assembled kits</li>
          <li>Items marked as "Final Sale" or "Clearance" on the product page</li>
          <li>Gift cards and downloadable digital content</li>
          <li>Items that have been used, washed, or modified</li>
          <li>Bundled items where individual components have been opened or used</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Damaged or Defective Items</h2>
        <p className="text-ink/80 leading-relaxed">If you receive a damaged or defective item, you must report it to Floressence within 48 hours of delivery. Contact us at support@floressence.com with your order number, a description of the damage or defect, and clear photographs of the product and packaging. We will arrange for a replacement, exchange, or full refund at no cost to you. Damaged or defective items reported after the 48-hour window will be evaluated on a case-by-case basis and may be subject to our standard return process and warranty policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Exchange Policy</h2>
        <p className="text-ink/80 leading-relaxed">Floressence offers exchanges for items of equal or lesser value within the 7-day return window. If you wish to exchange for a higher-value item, the price difference must be paid at the time of the exchange request. Exchanges are subject to product availability. If the requested exchange item is out of stock, we will offer a refund or suggest an alternative product. Exchanges follow the same authorization process as returns and require an RA number before the original item is shipped back.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Return Shipping Labels</h2>
        <p className="text-ink/80 leading-relaxed">For returns due to our error (wrong item shipped, defective product, or damaged in transit), Floressence will provide a prepaid return shipping label at no cost to you. For all other returns, the customer is responsible for return shipping costs. We recommend using a trackable shipping method with insurance, as we are not responsible for packages lost in transit to us. Return shipping costs are non-refundable, except in cases where the return is due to our error.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. High-Value Items</h2>
        <p className="text-ink/80 leading-relaxed">Items valued at $500 or more require shipping insurance when returned. Floressence will provide a prepaid insured return label for high-value items returned due to our error. For customer-initiated returns of high-value items, the customer must purchase shipping insurance covering the full value of the item and provide the tracking and insurance information to us. High-value items returned without insurance will be refused. High-value items include but are not limited to professional-grade floral design tool kits, premium vase sets, and bulk wholesale orders.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Refund Processing Time</h2>
        <p className="text-ink/80 leading-relaxed">Once we receive and inspect your returned item, we will process your refund within 5-10 business days. Refunds are issued to the original payment method used for the purchase. You will receive an email notification when your refund has been processed. Depending on your bank or credit card issuer, it may take an additional 3-5 business days for the refund to appear on your statement. For details on refund eligibility and types, please review our Refund Policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">11. Contact for Returns</h2>
        <p className="text-ink/80 leading-relaxed">If you have any questions about our Returns Policy or need to initiate a return, please contact us at support@floressence.com or (212) 555-0140. Our customer service team is available Monday through Friday, 9:00 AM to 5:00 PM EST. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
