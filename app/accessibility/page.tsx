import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Accessibility Statement — Floressence',
  description: 'Accessibility Statement for Floressence, describing our commitment to WCAG 2.1 AA compliance and ADA accessibility.',
}

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Accessibility Statement</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Our Commitment to Accessibility</h2>
        <p className="text-ink/80 leading-relaxed">Floressence is committed to making our website accessible to all users, including those with disabilities. We believe that everyone should have equal access to our products, services, and online experience. We are dedicated to complying with the Americans with Disabilities Act (ADA) and ensuring that our website meets or exceeds the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. Our team works continuously to improve the accessibility of our Site and to remove barriers that may prevent users from accessing our content and services.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. WCAG 2.1 AA Compliance</h2>
        <p className="text-ink/80 leading-relaxed">Floressence strives to conform to WCAG 2.1 Level AA, which provides guidelines for making web content more accessible to people with a wide range of disabilities, including visual, auditory, physical, speech, cognitive, language, learning, and neurological disabilities. WCAG 2.1 AA compliance involves meeting the four core principles of accessibility: content must be perceivable, operable, understandable, and robust. We conduct regular accessibility audits and remediation efforts to identify and address accessibility barriers on our Site.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. ADA Compliance</h2>
        <p className="text-ink/80 leading-relaxed">In accordance with the Americans with Disabilities Act (ADA), Floressence is committed to ensuring that individuals with disabilities have full and equal enjoyment of our website's goods, services, facilities, privileges, advantages, and accommodations. We follow ADA best practices for web accessibility, including providing text alternatives for non-text content, ensuring keyboard navigation, maintaining proper heading structure, and using sufficient color contrast throughout the Site.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Assistive Technology Support</h2>
        <p className="text-ink/80 leading-relaxed">Our website is designed to be compatible with commonly used assistive technologies, including but not limited to:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Screen readers such as JAWS, NVDA, and VoiceOver</li>
          <li>Screen magnification software such as ZoomText</li>
          <li>Voice recognition software such as Dragon NaturallySpeaking</li>
          <li>Keyboard-only navigation and switch devices</li>
          <li>Browser-based accessibility extensions and tools</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">We test our Site with these technologies to ensure compatibility and a seamless experience for users who rely on them. If you encounter any issues with assistive technology while using our Site, please let us know.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Accessibility Features</h2>
        <p className="text-ink/80 leading-relaxed">Floressence has implemented the following accessibility features on our Site:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Semantic HTML structure with proper heading hierarchy for screen reader navigation</li>
          <li>Alt text for all product images and meaningful imagery</li>
          <li>Keyboard-accessible navigation, forms, and interactive elements</li>
          <li>Visible focus indicators for keyboard navigation</li>
          <li>Sufficient color contrast ratios meeting WCAG 2.1 AA standards</li>
          <li>Responsive design that adapts to various screen sizes and orientations</li>
          <li>Form labels and error messages that are clearly associated with their inputs</li>
          <li>Skip-to-content links for efficient keyboard navigation</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Known Limitations</h2>
        <p className="text-ink/80 leading-relaxed">While we strive for full accessibility, we acknowledge that certain areas of the Site may have limitations. Known limitations include:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Some older product images may lack descriptive alt text; we are in the process of updating these</li>
          <li>Third-party product videos may not have closed captions or audio descriptions</li>
          <li>Some interactive product configurators may have limited keyboard navigation support</li>
          <li>Dynamic content updates may not always announce changes to screen readers immediately</li>
          <li>PDF documents linked from the Site may not be fully tagged for screen reader access</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">If you encounter an accessibility barrier on our Site, please report it to us so we can address it as quickly as possible.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Third-Party Content</h2>
        <p className="text-ink/80 leading-relaxed">Our Site may include content or functionality provided by third parties, such as payment gateways, shipping calculators, and embedded videos. While we select third-party providers that share our commitment to accessibility, we cannot guarantee that all third-party content is fully accessible. If you experience difficulty accessing third-party content on our Site, please contact us, and we will work with the third party to improve accessibility or provide an alternative means of access to the information.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Feedback Mechanism</h2>
        <p className="text-ink/80 leading-relaxed">Floressence welcomes your feedback on the accessibility of our Site. If you have difficulty accessing any part of our website, have suggestions for improvement, or wish to report an accessibility issue, please contact us at:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Email: support@floressence.com</li>
          <li>Phone: (212) 555-0140</li>
          <li>Mail: 500 Madison Ave, Suite 20, New York, NY 10022</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">Please include the page URL, a description of the issue, and the assistive technology you are using (if applicable). We will respond to your feedback within 5 business days and work to resolve the issue as promptly as possible. If you need assistance placing an order or accessing a product, our customer service team is happy to help you by phone or email.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Ongoing Improvements</h2>
        <p className="text-ink/80 leading-relaxed">Accessibility is an ongoing effort at Floressence. We regularly audit our Site using both automated tools and manual testing with assistive technologies. We are committed to incorporating accessibility into our development process from the outset, training our team on accessibility best practices, and staying current with evolving accessibility standards. As WCAG guidelines are updated, we will review and update our Site accordingly. We value the input of our community and use feedback to drive continuous improvement.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Contact Information</h2>
        <p className="text-ink/80 leading-relaxed">For any accessibility-related questions, concerns, or assistance, please contact us at support@floressence.com or (212) 555-0140. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
