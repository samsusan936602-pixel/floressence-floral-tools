import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shipping Policy — Floressence',
  description: 'Shipping Policy for Floressence, covering processing times, shipping methods, restrictions, and delivery information.',
}

export default function ShippingPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Shipping Policy</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Processing Time</h2>
        <p className="text-ink/80 leading-relaxed">Orders are processed within 1-2 business days of receipt, excluding weekends and federal holidays. Orders placed after 12:00 PM EST on Friday will be processed on the following Monday. During peak seasons (Valentine's Day, Mother's Day, and wedding season), processing times may extend to 3 business days. You will receive a confirmation email with tracking information once your order has shipped.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Shipping Methods</h2>
        <p className="text-ink/80 leading-relaxed">We offer the following shipping methods for deliveries within the United States:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Standard Shipping (3-7 business days):</strong> Shipped via UPS Ground or USPS Priority Mail. Flat rate of $8.95 for orders under $75. Free standard shipping on orders $75 and over.</li>
          <li><strong>Expedited Shipping (2-3 business days):</strong> Shipped via UPS 2nd Day Air. Rate calculated at checkout based on package weight and destination.</li>
          <li><strong>Overnight Shipping (1 business day):</strong> Shipped via UPS Next Day Air. Orders must be placed before 12:00 PM EST to qualify for same-day processing. Rate calculated at checkout.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Shipping Costs</h2>
        <p className="text-ink/80 leading-relaxed">Shipping costs are calculated based on the weight, dimensions, and destination of your package. The exact shipping cost will be displayed at checkout before you complete your purchase. We reserve the right to adjust shipping costs for oversized or overweight items. Free standard shipping applies only to orders shipped within the contiguous 48 states and does not apply to expedited or overnight shipping methods.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Shipping Destinations</h2>
        <p className="text-ink/80 leading-relaxed">Floressence ships exclusively within the United States. We do not offer international shipping at this time. We ship to all 50 states, including Alaska and Hawaii, subject to the surcharges described below. We do not ship to U.S. territories (Puerto Rico, Guam, U.S. Virgin Islands) at this time.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Alaska and Hawaii Surcharges</h2>
        <p className="text-ink/80 leading-relaxed">Orders shipped to Alaska or Hawaii incur an additional surcharge of $15.00 for standard shipping and $25.00 for expedited shipping. This surcharge is applied due to the increased carrier rates for shipping outside the contiguous 48 states. The surcharge will be added to the base shipping rate and displayed at checkout. Overnight shipping to Alaska and Hawaii may not be available for all items.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. PO Box Restrictions</h2>
        <p className="text-ink/80 leading-relaxed">Floressence can ship to PO Box addresses via USPS Priority Mail only. Oversized items, including large floral containers, tool kits, and bulk foam orders, cannot be shipped to PO Box addresses due to USPS size limitations. If you select a PO Box address for an oversized item, we will contact you to provide an alternative physical address or cancel the affected items from your order. UPS and FedEx shipments cannot be delivered to PO Box addresses.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. APO/FPO Military Shipping</h2>
        <p className="text-ink/80 leading-relaxed">We proudly support our military customers and ship to APO/FPO/DPO addresses via USPS Priority Mail. Shipping to APO/FPO addresses is charged at our standard flat rate and is subject to the same processing times. Delivery to APO/FPO addresses may take an additional 7-14 business days beyond standard transit times due to military postal handling. Some oversized items may not be eligible for APO/FPO shipping. Expedited and overnight shipping are not available for APO/FPO destinations.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Order Tracking</h2>
        <p className="text-ink/80 leading-relaxed">Once your order has shipped, you will receive a shipping confirmation email containing a tracking number and a link to track your package. You can also track your order by logging into your Floressence account and viewing your order history. Tracking information may take up to 24 hours to update after your order ships. If you have not received tracking information within 3 business days of placing your order, please contact us at support@floressence.com.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Shipping Delays</h2>
        <p className="text-ink/80 leading-relaxed">Floressence is not responsible for shipping delays caused by carriers, weather events, natural disasters, holidays, or other circumstances beyond our control. Estimated delivery times are not guaranteed. If your package is significantly delayed (more than 5 business days beyond the estimated delivery date), please contact us at support@floressence.com, and we will work with the carrier to locate your package. We are unable to issue refunds or replacements for packages that are still in transit according to carrier tracking.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Damaged in Transit</h2>
        <p className="text-ink/80 leading-relaxed">If your package arrives damaged, please contact us within 48 hours of delivery at support@floressence.com with your order number and photos of the damaged packaging and products. We will file a claim with the carrier and arrange for a replacement or refund at no additional cost to you. Please retain all original packaging until the claim is resolved. Do not return damaged items without first obtaining a return authorization from our customer service team.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">11. Address Accuracy</h2>
        <p className="text-ink/80 leading-relaxed">You are responsible for providing an accurate and complete shipping address at checkout. Floressence is not liable for packages that are lost, delayed, or returned due to incorrect or incomplete addresses. If a package is returned to us due to an address error, we will contact you to arrange re-shipment at your expense. If you need to change your shipping address after placing an order, please contact us immediately at support@floressence.com. Address changes may not be possible once an order has been processed and shipped.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">12. Lost Packages</h2>
        <p className="text-ink/80 leading-relaxed">If your package is marked as delivered but you have not received it, please check with household members, neighbors, and building management first. If the package cannot be located, contact us within 5 business days of the marked delivery date. We will initiate a carrier investigation and work to resolve the issue. Replacement or refund will be issued at our discretion once the investigation is complete.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">13. International Shipping</h2>
        <p className="text-ink/80 leading-relaxed">Floressence does not currently offer international shipping. We only ship within the United States, including Alaska, Hawaii, and APO/FPO addresses. We are exploring options to expand our shipping capabilities in the future and will update this policy if international shipping becomes available.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
