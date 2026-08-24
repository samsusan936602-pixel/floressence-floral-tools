import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Floressence',
  description: 'Privacy Policy for Floressence, detailing how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Privacy Policy</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Introduction</h2>
        <p className="text-ink/80 leading-relaxed">Floressence ("we," "us," "our," or "the Company") is committed to protecting the privacy of our customers and website visitors. This Privacy Policy describes the types of personal information we collect, how we use it, with whom we share it, and the rights you have over your data. This policy applies to our website at floressence.com (the "Site") and all services offered through the Site. By using the Site, you consent to the data practices described in this Privacy Policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Data Collection</h2>
        <p className="text-ink/80 leading-relaxed">We collect the following categories of personal information:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Account Information:</strong> Name, email address, password, and phone number when you create an account.</li>
          <li><strong>Order Information:</strong> Shipping address, billing address, payment method details (processed via PCI DSS-compliant gateways), and order history.</li>
          <li><strong>Communication Data:</strong> Emails, messages, reviews, and other correspondence you send to us.</li>
          <li><strong>Usage Data:</strong> IP address, browser type, device information, pages visited, referring URLs, and timestamps of your visits.</li>
          <li><strong>Location Data:</strong> General geographic location derived from your IP address, not precise GPS coordinates.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Data Use</h2>
        <p className="text-ink/80 leading-relaxed">We use the personal information we collect for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Processing and fulfilling orders, including shipping and delivery</li>
          <li>Processing payments and preventing fraud</li>
          <li>Communicating with you about your orders, account, and customer service inquiries</li>
          <li>Sending promotional emails and newsletters (only if you have opted in)</li>
          <li>Improving the Site's functionality, content, and user experience</li>
          <li>Complying with legal obligations and enforcing our Terms of Service</li>
          <li>Managing returns, refunds, and warranty claims</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Legal Basis for Processing</h2>
        <p className="text-ink/80 leading-relaxed">We process your personal information under the following legal bases: (a) to fulfill our contractual obligations to you, such as processing your orders; (b) to comply with our legal obligations, including tax and record-keeping requirements; (c) to pursue our legitimate business interests, such as fraud prevention and site improvement; and (d) with your consent, for marketing communications and optional features.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Third-Party Sharing</h2>
        <p className="text-ink/80 leading-relaxed">We do not sell your personal information. We share your information with the following categories of third parties only as necessary to operate our business:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Payment Processors:</strong> PCI DSS-compliant gateways that securely process your payments. We do not store full credit card numbers.</li>
          <li><strong>Shipping Carriers:</strong> UPS, FedEx, and USPS receive your name, shipping address, and order details to deliver your package.</li>
          <li><strong>Service Providers:</strong> Email service providers, hosting providers, and customer support platforms that help us operate the Site.</li>
          <li><strong>Legal Authorities:</strong> When required by law, court order, or to protect our rights, safety, or property.</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">All third-party service providers are contractually obligated to protect your personal information and may only use it for the purposes for which we have engaged them.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Cookie Usage</h2>
        <p className="text-ink/80 leading-relaxed">We use only necessary cookies on the Site. These cookies are essential for the Site to function properly and enable core functionality such as shopping cart management, user authentication, and security. We do not use analytics, advertising, or tracking cookies. For detailed information about our cookie practices, please review our Cookie Policy. You can manage or disable non-essential cookies through your browser settings, though doing so may affect site functionality.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Data Retention</h2>
        <p className="text-ink/80 leading-relaxed">We retain your personal information for as long as your account is active and for a reasonable period thereafter as necessary to comply with our legal obligations, resolve disputes, and enforce our agreements. Order information is retained for a minimum of 7 years to comply with tax and accounting regulations. Marketing preferences are retained until you opt out. You may request deletion of your account and associated data at any time, subject to our legal retention obligations.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Data Security</h2>
        <p className="text-ink/80 leading-relaxed">We implement industry-standard security measures to protect your personal information, including SSL/TLS encryption for data transmitted between your browser and our servers, secure data storage with access controls, and regular security assessments. Payment information is processed through PCI DSS-compliant payment gateways, and we never store full credit card numbers or CVV codes. Despite our efforts, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. PCI DSS Compliance</h2>
        <p className="text-ink/80 leading-relaxed">Floressence is committed to maintaining Payment Card Industry Data Security Standard (PCI DSS) compliance. All payment card transactions are processed through certified third-party payment gateways that meet or exceed PCI DSS requirements. We do not store, process, or transmit raw cardholder data on our own systems. Our payment processors handle all aspects of card data security in accordance with the latest PCI DSS standards.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Breach Notification</h2>
        <p className="text-ink/80 leading-relaxed">In the event of a data breach that compromises your personal information, Floressence will notify affected users within 72 hours of becoming aware of the breach, in accordance with applicable state and federal notification laws. Notifications will be sent via email and may include a prominent notice on the Site. The notification will describe the nature of the breach, the types of data involved, the steps we are taking to mitigate the breach, and recommended actions you should take to protect yourself.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">11. Your Rights Under CCPA and CPRA</h2>
        <p className="text-ink/80 leading-relaxed">If you are a California resident, the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA) grants you the following rights:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Right to Know:</strong> You may request disclosure of the categories and specific pieces of personal information we have collected about you.</li>
          <li><strong>Right to Delete:</strong> You may request deletion of your personal information, subject to certain legal exceptions.</li>
          <li><strong>Right to Correct:</strong> You may request correction of inaccurate personal information.</li>
          <li><strong>Right to Opt-Out of Sale or Sharing:</strong> We do not sell or share your personal information for targeted advertising. You may still exercise this right at any time.</li>
          <li><strong>Right to Limit Use of Sensitive Personal Information:</strong> You may request that we limit our use of sensitive personal information to purposes authorized by law.</li>
          <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of your privacy rights.</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">To exercise these rights, please contact us at support@floressence.com or (212) 555-0140. We will verify your identity before processing your request and respond within 45 days.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">12. Do Not Sell or Share My Personal Information</h2>
        <p className="text-ink/80 leading-relaxed">Floressence does not sell, rent, or share your personal information with third parties for their direct marketing purposes or for cross-context behavioral advertising. We do not engage in the sale or sharing of personal information as defined under the CCPA/CPRA. If our practices change in the future, we will update this policy and provide a prominent "Do Not Sell or Share My Personal Information" link on our homepage, as required by law.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">13. Children's Privacy (COPPA)</h2>
        <p className="text-ink/80 leading-relaxed">The Site is not directed to children under 13 years of age, and we do not knowingly collect personal information from children under 13, in compliance with the Children's Online Privacy Protection Act (COPPA). If you believe a child under 13 has provided us with personal information, please contact us immediately at support@floressence.com, and we will take steps to delete such information. We do not knowingly market our products to children under 13.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">14. CAN-SPAM Compliance</h2>
        <p className="text-ink/80 leading-relaxed">Floressence complies with the CAN-SPAM Act in all commercial email communications. Our marketing emails include a clear identification of the sender, a valid physical postal address, and a conspicuous unsubscribe link. If you wish to unsubscribe from our email communications, you may click the unsubscribe link in any marketing email or contact us at support@floressence.com. We process unsubscribe requests within 10 business days. We do not sell or transfer your email address to third parties for marketing purposes.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">15. Data Transfers</h2>
        <p className="text-ink/80 leading-relaxed">Since we operate exclusively within the United States and only ship to U.S. addresses, your personal information is primarily stored and processed in the United States. We do not intentionally transfer personal information to countries outside the United States. If our service providers store data outside the U.S., they do so under contractual safeguards that ensure a comparable level of data protection.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">16. Your Rights (Non-California Residents)</h2>
        <p className="text-ink/80 leading-relaxed">Residents of states other than California may also have privacy rights under their respective state laws. These may include the right to access, correct, or delete your personal information, and to opt out of certain data processing activities. To exercise any available rights, please contact us at support@floressence.com. We will respond to your request in accordance with applicable state law.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">17. Changes to This Privacy Policy</h2>
        <p className="text-ink/80 leading-relaxed">We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, or legal requirements. We will post the updated policy on this page with a revised "Last updated" date. If we make material changes, we will provide a prominent notice on the Site. Your continued use of the Site after any changes constitutes acceptance of the updated Privacy Policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">18. Do Not Track Signals</h2>
        <p className="text-ink/80 leading-relaxed">Some browsers offer a "Do Not Track" (DNT) signal. Because we only use necessary cookies and do not engage in cross-site tracking or behavioral advertising, our practices are already consistent with DNT preferences. We do not currently respond to DNT signals in a specific manner, but our data collection practices do not include the types of tracking that DNT signals are designed to prevent.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">19. Contact Information</h2>
        <p className="text-ink/80 leading-relaxed">If you have any questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact us at support@floressence.com or (212) 555-0140. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
