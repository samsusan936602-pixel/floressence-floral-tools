import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Refund Policy — Floressence',
  description: 'Refund Policy for Floressence, covering refund methods, processing times, and eligibility.',
}

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Refund Policy</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Original Payment Method Refund</h2>
        <p className="text-ink/80 leading-relaxed">All refunds are issued to the original payment method used for the purchase. If you paid by credit card, the refund will be credited to the same card. If you paid via PayPal or another digital payment method, the refund will be issued to the same account. We cannot refund to a different payment method or issue cash refunds. If your original payment method has expired or been cancelled, please contact us at support@floressence.com to arrange an alternative refund method.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Refund Approval</h2>
        <p className="text-ink/80 leading-relaxed">Refunds are subject to approval after inspection of the returned item. Once we receive your returned item, our team will inspect it within 2-3 business days to verify that it meets our return condition requirements. You will receive an email notification informing you whether your refund has been approved or denied. If approved, the refund will be processed within 5-10 business days. If denied, we will provide an explanation and return the item to you at your expense.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Refund Processing Time</h2>
        <p className="text-ink/80 leading-relaxed">Approved refunds are processed within 5-10 business days. After processing, your bank or credit card issuer may take an additional 3-5 business days to post the refund to your account. PayPal refunds typically appear within 1-2 business days. If you have not received your refund after 15 business days from approval, please contact your bank first, then contact us at support@floressence.com if the refund still cannot be located.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Partial Refunds</h2>
        <p className="text-ink/80 leading-relaxed">Floressence may issue partial refunds in the following circumstances:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Items returned with missing original packaging or accessories</li>
          <li>Items that show signs of light use but are still resalable</li>
          <li>Orders where only some items are being returned</li>
          <li>Products that were received with minor cosmetic defects that do not affect functionality</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">The amount of the partial refund will be determined at our discretion based on the condition of the returned item. We will communicate the partial refund amount before processing it.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Restocking Fees</h2>
        <p className="text-ink/80 leading-relaxed">A restocking fee of 15% may be applied to returns of non-defective items. Restocking fees are assessed on a case-by-case basis and are typically applied when items are returned without original packaging, have been opened from sealed packaging, or are part of a bulk or wholesale order. Restocking fees are deducted from the refund amount before the refund is processed. Items returned due to our error (wrong item shipped, defective product, or damage in transit) are not subject to restocking fees.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Non-Refundable Items</h2>
        <p className="text-ink/80 leading-relaxed">The following items are non-refundable:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Consumable products that have been opened (floral foam, tape, wire, adhesive)</li>
          <li>Custom, personalized, or engraved items</li>
          <li>Items marked as "Final Sale" or "Clearance"</li>
          <li>Gift cards</li>
          <li>Shipping charges for customer-initiated returns (unless the return is due to our error)</li>
          <li>Items returned after the 7-day return window</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Exchange Price Differences</h2>
        <p className="text-ink/80 leading-relaxed">When exchanging an item for a higher-priced product, the price difference must be paid at the time of the exchange request. When exchanging for a lower-priced product, the difference will be refunded to your original payment method within 5-10 business days of the exchange being processed. If the exchanged item is of equal value, no additional charge or refund applies. Exchange price differences do not include shipping charges, which are calculated separately.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Gift Card Refunds</h2>
        <p className="text-ink/80 leading-relaxed">If an order paid for with a gift card is returned and approved for a refund, the refund will be issued as store credit in the form of a new gift card or credit to your Floressence account. Gift card refunds are processed within 5-10 business days. Original gift card numbers cannot be reloaded. The new gift card or account credit will have the same expiration terms as the original gift card. Gift cards purchased directly are non-refundable and cannot be redeemed for cash.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Promotional Item Refunds</h2>
        <p className="text-ink/80 leading-relaxed">If you return an item that was purchased using a promotional code or discount, the refund will reflect the discounted price paid, not the full retail price. If a promotional item (free gift with purchase) is included in your order and you return the qualifying item, the free gift must also be returned in its original condition. If the free gift is not returned, its retail value will be deducted from your refund. Bundle discounts will be recalculated if individual items from the bundle are returned.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Cancellation Refunds</h2>
        <p className="text-ink/80 leading-relaxed">Orders may be cancelled before they have been processed and shipped. To request a cancellation, contact us immediately at support@floressence.com or (212) 555-0140. If the cancellation request is received before the order has been processed (within 1-2 business days), a full refund will be issued to your original payment method within 5-10 business days. If the order has already been shipped, it cannot be cancelled and must be returned following our standard Returns Policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">11. Contact for Refunds</h2>
        <p className="text-ink/80 leading-relaxed">If you have any questions about refunds or need to check the status of a refund, please contact us at support@floressence.com or (212) 555-0140. Our customer service team is available Monday through Friday, 9:00 AM to 5:00 PM EST. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
