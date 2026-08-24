import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy — Floressence',
  description: 'Cookie Policy for Floressence, explaining how we use necessary cookies to operate our website.',
}

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Cookie Policy</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Introduction</h2>
        <p className="text-ink/80 leading-relaxed">This Cookie Policy explains how Floressence ("we," "us," "our") uses cookies on our website at floressence.com (the "Site"). Cookies are small text files placed on your device when you visit a website. They help the website function properly and provide a better user experience. By using our Site, you consent to the use of cookies as described in this policy. This Cookie Policy should be read in conjunction with our Privacy Policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Types of Cookies</h2>
        <p className="text-ink/80 leading-relaxed">Cookies can be categorized by their purpose and duration. The main types of cookies include:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Necessary Cookies:</strong> Essential cookies that enable core site functionality such as shopping cart management, user authentication, and security. The Site cannot function properly without these cookies.</li>
          <li><strong>Preference Cookies:</strong> Cookies that remember your preferences, such as language and display settings. These enhance your experience but are not strictly necessary for site operation.</li>
          <li><strong>Analytics Cookies:</strong> Cookies that collect information about how visitors use the Site. Floressence does not use analytics cookies.</li>
          <li><strong>Marketing Cookies:</strong> Cookies used to deliver targeted advertising. Floressence does not use marketing or advertising cookies.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Cookies We Use</h2>
        <p className="text-ink/80 leading-relaxed">Floressence uses only necessary cookies on the Site. We do not use analytics, advertising, tracking, or third-party marketing cookies. The necessary cookies we use are:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Session Cookie:</strong> Maintains your shopping cart and login session while you browse the Site. This cookie is deleted when you close your browser.</li>
          <li><strong>Authentication Cookie:</strong> Keeps you logged into your account during your visit. This cookie expires when you log out or close your browser.</li>
          <li><strong>Security Cookie:</strong> Helps protect against cross-site request forgery (CSRF) attacks and other security threats. This cookie is essential for safe operation.</li>
          <li><strong>Cart Cookie:</strong> Temporarily stores items in your shopping cart across page navigation. Deleted after 24 hours or upon checkout.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Cookie Duration</h2>
        <p className="text-ink/80 leading-relaxed">The cookies used on our Site have the following durations:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li><strong>Session cookies:</strong> These are temporary cookies that expire when you close your browser. They include the session, authentication, and security cookies.</li>
          <li><strong>Persistent cookies:</strong> These remain on your device after your browsing session ends. Floressence uses a minimal number of persistent cookies, such as the cart cookie, which expires after 24 hours. We do not use long-term persistent cookies that last for months or years.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Third-Party Cookies</h2>
        <p className="text-ink/80 leading-relaxed">Floressence does not use any third-party cookies. We do not embed third-party analytics tools (such as Google Analytics), advertising networks (such as Google Ads or Facebook Pixel), or social media plugins that set cookies on your device. Our payment processor may set temporary session cookies during the checkout process, but these are strictly necessary for processing your payment securely and are not used for tracking or advertising. All payment processing occurs within the processor's PCI DSS-compliant environment.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Managing Cookies</h2>
        <p className="text-ink/80 leading-relaxed">Because Floressence only uses necessary cookies, there is no need to manage or disable cookies for privacy purposes. However, you can control and delete cookies through your browser settings at any time. Most browsers allow you to refuse cookies or alert you when cookies are being sent. Please note that disabling necessary cookies may prevent the Site from functioning correctly — you may not be able to add items to your cart, log into your account, or complete a purchase.</p>
        <p className="text-ink/80 leading-relaxed">For instructions on managing cookies in your specific browser, please refer to the following resources:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Google Chrome: Settings &gt; Privacy and security &gt; Cookies and other site data</li>
          <li>Mozilla Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
          <li>Apple Safari: Preferences &gt; Privacy &gt; Cookies and website data</li>
          <li>Microsoft Edge: Settings &gt; Cookies and site permissions</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. CCPA Reference</h2>
        <p className="text-ink/80 leading-relaxed">Under the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA), California residents have the right to know what personal information is collected about them and to request its deletion. Since Floressence only uses necessary cookies and does not engage in the sale or sharing of personal information, our cookie practices are already fully compliant with CCPA/CPRA requirements. For more information about your privacy rights, please review our Privacy Policy. You may also contact us at support@floressence.com to exercise any rights you may have.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Cookie Policy Updates</h2>
        <p className="text-ink/80 leading-relaxed">Floressence may update this Cookie Policy from time to time to reflect changes in our practices or legal requirements. Any changes will be posted on this page with an updated "Last updated" date. We recommend that you review this policy periodically to stay informed about our cookie practices. If we begin using additional types of cookies in the future, we will update this policy and provide appropriate notice on the Site.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Contact Information</h2>
        <p className="text-ink/80 leading-relaxed">If you have any questions about this Cookie Policy or our use of cookies, please contact us at support@floressence.com or (212) 555-0140. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
