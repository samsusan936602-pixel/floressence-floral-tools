import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — Floressence',
  description: 'Terms of Service for Floressence, governing your use of our floral design tools e-commerce website and purchases.',
}

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Terms of Service</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. Acceptance of Terms</h2>
        <p className="text-ink/80 leading-relaxed">Welcome to Floressence ("we," "us," "our," or "the Company"). By accessing, browsing, or purchasing from our website at floressence.com (the "Site"), you ("you," "user," or "customer") agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms in their entirety, you must not access or use the Site. These Terms constitute a legally binding agreement between you and Floressence.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Eligibility and Account Registration</h2>
        <p className="text-ink/80 leading-relaxed">You must be at least 18 years of age and legally capable of entering into binding contracts to use this Site. By creating an account, you represent and warrant that all information provided is accurate, current, and complete. You are responsible for safeguarding your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account. Floressence reserves the right to suspend or terminate accounts that are found to be in violation of these Terms.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Use of the Site</h2>
        <p className="text-ink/80 leading-relaxed">You may use the Site solely for lawful purposes and in accordance with these Terms. You agree not to use the Site in any manner that could damage, disable, overload, or impair the Site or interfere with any other party's use. You shall not attempt to gain unauthorized access to any portion of the Site, other accounts, computer systems, or networks connected to the Site through hacking, password mining, or any other means.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Prohibited Uses</h2>
        <p className="text-ink/80 leading-relaxed">You agree not to engage in any of the following prohibited activities:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Using the Site for any unlawful purpose, including fraud, money laundering, or terrorist financing</li>
          <li>Impersonating another person or entity or falsely stating or misrepresenting your affiliation</li>
          <li>Engaging in automated data collection (scraping, crawling, or data extraction) without prior written consent</li>
          <li>Uploading, posting, or transmitting viruses, malware, or any other malicious code</li>
          <li>Interfering with the proper functioning of the Site's security features</li>
          <li>Purchasing products for resale or commercial distribution without our express written authorization</li>
          <li>Using the Site to harass, abuse, threaten, or intimidate any person or entity</li>
          <li>Circumventing, disabling, or otherwise interfering with security-related features of the Site</li>
          <li>Reverse engineering, decompiling, or disassembling any portion of the Site</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Products and Pricing</h2>
        <p className="text-ink/80 leading-relaxed">Floressence specializes in floral design tools, including but not limited to floral foam, wire, tape, cutters, shears, vases, containers, and related hardware. We strive to display product images and descriptions as accurately as possible. However, we cannot guarantee that your monitor's display of any color will be accurate. Prices are listed in U.S. dollars and are subject to change without notice. We reserve the right to correct typographical errors in pricing and to modify or discontinue any product at any time. If you have placed an order for a product at an incorrect price, we will notify you and offer the opportunity to confirm or cancel your order.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. Orders and Acceptance</h2>
        <p className="text-ink/80 leading-relaxed">All orders placed through the Site are subject to acceptance and availability. Floressence reserves the right to refuse or cancel any order at any time, including after the order has been confirmed, due to product unavailability, pricing errors, suspected fraud, or any other reason. If your order is cancelled after payment has been processed, we will issue a full refund to your original payment method. An order confirmation email does not constitute acceptance of your order; acceptance occurs when we ship the product.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Payment Terms</h2>
        <p className="text-ink/80 leading-relaxed">You agree to provide accurate and complete payment information at checkout. We accept major credit cards (Visa, Mastercard, American Express, Discover) and other payment methods displayed at checkout. Payment must be received in full before products are shipped. You authorize us to charge the designated payment method for the full amount of your order, including applicable taxes and shipping fees. All payments are processed through PCI DSS-compliant payment gateways.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. Shipping and Delivery</h2>
        <p className="text-ink/80 leading-relaxed">Shipping is available within the United States only. Processing times, shipping methods, and delivery estimates are detailed in our Shipping Policy. Floressence is not liable for delays caused by shipping carriers, weather events, or other circumstances beyond our control. Risk of loss passes to you upon delivery to the shipping carrier. Please review our Shipping Policy for complete information regarding shipping restrictions, surcharges, and delivery times.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Returns and Refunds</h2>
        <p className="text-ink/80 leading-relaxed">We accept returns within 7 days of delivery, subject to the conditions set forth in our Returns Policy and Refund Policy. Items must be in their original condition and packaging. Certain items, including consumable products such as floral foam and tape, may be non-returnable. Please review our Returns Policy and Refund Policy for detailed information on return eligibility, authorization processes, and refund timelines.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">10. Warranty</h2>
        <p className="text-ink/80 leading-relaxed">Floressence offers a 1-year warranty on tools and hardware, and a 30-day warranty on consumable products such as floral foam and tape. Warranty coverage is limited to manufacturing defects and does not cover damage caused by misuse, normal wear, or improper storage. For full warranty details, including claim procedures, please review our Warranty Policy.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">11. Intellectual Property</h2>
        <p className="text-ink/80 leading-relaxed">All content on the Site, including but not limited to text, graphics, logos, images, product designs, software, and the overall look and feel of the Site, is the property of Floressence or its licensors and is protected by United States and international copyright, trademark, and other intellectual property laws. The Floressence name, logo, and all related marks are trademarks of Floressence. You may not use, reproduce, modify, distribute, or otherwise exploit any content from the Site without our express prior written consent.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">12. User-Generated Content</h2>
        <p className="text-ink/80 leading-relaxed">If the Site allows you to submit reviews, comments, or other content ("User-Generated Content"), you grant Floressence a non-exclusive, royalty-free, worldwide, perpetual, and transferable license to use, reproduce, modify, display, and distribute such content in connection with the Site and our business. You represent and warrant that your User-Generated Content does not infringe the rights of any third party, is not defamatory or unlawful, and does not contain confidential or proprietary information. Floressence reserves the right to remove or edit any User-Generated Content at any time without notice.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">13. License to Use the Site</h2>
        <p className="text-ink/80 leading-relaxed">Floressence grants you a limited, non-exclusive, non-transferable, revocable license to access and use the Site for personal, non-commercial purposes. This license does not include any resale or commercial use of the Site or its contents. You may not frame or utilize framing techniques to enclose any trademark, logo, or other proprietary information without our express written consent.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">14. Third-Party Links and Content</h2>
        <p className="text-ink/80 leading-relaxed">The Site may contain links to third-party websites, services, or content that are not owned or controlled by Floressence. We are not responsible for the content, accuracy, or practices of any third-party sites. The inclusion of any third-party link does not imply endorsement by Floressence. You acknowledge that Floressence shall not be liable for any damages or losses caused by your use of or reliance on any third-party content. You access third-party websites at your own risk.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">15. Limitation of Liability</h2>
        <p className="text-ink/80 leading-relaxed">To the fullest extent permitted by applicable law, Floressence and its officers, directors, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to lost profits, lost revenue, lost data, or business interruption, arising out of or related to your use of the Site or any products purchased through the Site. Our total aggregate liability for any claim arising from or related to these Terms or the Site shall not exceed the amount you paid for the product(s) giving rise to the claim. This limitation applies regardless of the legal theory of liability.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">16. Indemnification</h2>
        <p className="text-ink/80 leading-relaxed">You agree to indemnify, defend, and hold harmless Floressence and its officers, directors, employees, agents, and affiliates from and against any and all claims, damages, losses, liabilities, costs, and expenses, including reasonable attorney's fees, arising out of or related to your use of the Site, your violation of these Terms, your violation of any law or third-party rights, or any User-Generated Content you submit. Floressence reserves the right to assume the exclusive defense of any matter for which you are required to indemnify us, and you agree to cooperate with us in such defense.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">17. Disclaimer of Warranties</h2>
        <p className="text-ink/80 leading-relaxed">The Site and all products are provided on an "as is" and "as available" basis, without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of dealing. Floressence does not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components. You use the Site at your own risk. Some states do not allow the exclusion of implied warranties, so the above exclusion may not apply to you.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">18. Privacy Policy</h2>
        <p className="text-ink/80 leading-relaxed">Your use of the Site is also governed by our Privacy Policy, which describes how we collect, use, and protect your personal information. The Privacy Policy is incorporated into these Terms by reference. Please review our Privacy Policy to understand our data practices.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">19. Modifications to Terms</h2>
        <p className="text-ink/80 leading-relaxed">Floressence reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated "Last updated" date. Your continued use of the Site after any changes constitutes your acceptance of the revised Terms. It is your responsibility to review these Terms periodically. If you do not agree to the modified Terms, you must stop using the Site.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">20. Modifications to the Site</h2>
        <p className="text-ink/80 leading-relaxed">Floressence may modify, suspend, or discontinue the Site or any portion thereof at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the Site or any products offered thereon.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">21. Governing Law</h2>
        <p className="text-ink/80 leading-relaxed">These Terms and any dispute arising out of or related to these Terms or the Site shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law principles. You and Floressence agree to submit to the personal and exclusive jurisdiction of the state and federal courts located in New York County, New York, for any disputes not subject to arbitration as described below.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">22. Dispute Resolution and Arbitration Agreement</h2>
        <p className="text-ink/80 leading-relaxed">Any dispute, claim, or controversy arising out of or relating to these Terms, the Site, or any products purchased from Floressence ("Dispute") shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services) in accordance with its Streamlined Arbitration Rules and Procedures then in effect. The arbitration shall be conducted in New York, New York. The arbitrator's decision shall be final and binding, and judgment on the award may be entered in any court having jurisdiction. The Federal Arbitration Act (FAA), 9 U.S.C. Sections 1-16, shall govern the interpretation and enforcement of this arbitration provision.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">23. Class Action Waiver</h2>
        <p className="text-ink/80 leading-relaxed">You and Floressence agree that any arbitration shall be conducted on an individual basis only, and not as a class, collective, consolidated, or representative action. Neither party shall act as a class representative or private attorney general, and neither party may seek to consolidate arbitration proceedings. The arbitrator may not consolidate more than one person's claims and may not otherwise preside over any form of a consolidated, collective, or representative proceeding. If a court determines that this class action waiver is unenforceable, the entire arbitration provision shall be deemed null and void, and the parties agree to litigate in the state and federal courts located in New York County, New York.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">24. Pre-Arbitration Dispute Resolution</h2>
        <p className="text-ink/80 leading-relaxed">Prior to initiating arbitration, the party asserting the claim must provide written notice to the other party describing the nature of the Dispute and the relief sought. The parties shall attempt in good faith to resolve the Dispute through negotiation for a period of 30 days from the date of notice. If the Dispute is not resolved within that period, either party may initiate arbitration proceedings with JAMS.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">25. Force Majeure</h2>
        <p className="text-ink/80 leading-relaxed">Floressence shall not be liable for any failure or delay in performance under these Terms caused by circumstances beyond its reasonable control, including but not limited to acts of God, natural disasters, fires, floods, earthquakes, severe weather, epidemics or pandemics, war, terrorism, civil unrest, government actions, labor disputes, supply chain disruptions, transportation failures, internet or telecommunications outages, power outages, or any other event commonly understood as force majeure. Our obligations under these Terms shall be suspended during the period of such force majeure event, and we shall resume performance as soon as reasonably practicable after the event concludes.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">26. Severability</h2>
        <p className="text-ink/80 leading-relaxed">If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court or arbitrator of competent jurisdiction, such provision shall be severed and the remaining provisions shall remain in full force and effect to the maximum extent permitted by law. The parties agree that the invalid or unenforceable provision shall be replaced by a valid and enforceable provision that most closely reflects the original intent of the parties.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">27. Entire Agreement</h2>
        <p className="text-ink/80 leading-relaxed">These Terms, together with our Privacy Policy, Shipping Policy, Returns Policy, Refund Policy, Warranty Policy, Cookie Policy, and any other policies referenced herein, constitute the entire agreement between you and Floressence with respect to the Site and supersede all prior or contemporaneous understandings, communications, and agreements, whether written or oral.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">28. Assignment</h2>
        <p className="text-ink/80 leading-relaxed">You may not assign, transfer, or sublicense your rights or obligations under these Terms without the prior written consent of Floressence. Floressence may assign these Terms or delegate its obligations to a third party without restriction, including in connection with a merger, acquisition, reorganization, or sale of all or substantially all of its assets. Any attempted assignment in violation of this section shall be null and void.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">29. Waiver</h2>
        <p className="text-ink/80 leading-relaxed">No waiver of any provision of these Terms shall be effective unless in writing and signed by an authorized representative of Floressence. The failure of Floressence to enforce any right or provision in these Terms shall not constitute a waiver of such right or provision or any other right or provision. A waiver on one occasion shall not be construed as a waiver of any future occasion.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">30. Electronic Communications</h2>
        <p className="text-ink/80 leading-relaxed">By using the Site, you consent to receive communications from Floressence in electronic form, including via email and postings on the Site. You agree that all agreements, notices, disclosures, and other communications provided electronically satisfy any legal requirement that such communications be in writing.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">31. Export Compliance</h2>
        <p className="text-ink/80 leading-relaxed">You agree to comply with all U.S. export control laws and regulations, including the Export Administration Regulations and economic sanctions administered by the Office of Foreign Assets Control (OFAC). You represent and warrant that you are not located in, under the control of, or a national or resident of any country subject to U.S. trade embargoes or sanctions.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">32. Survival</h2>
        <p className="text-ink/80 leading-relaxed">All provisions of these Terms that by their nature should survive termination shall survive, including but not limited to ownership provisions, warranty disclaimers, indemnity, and limitations of liability.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">33. Contact Information</h2>
        <p className="text-ink/80 leading-relaxed">If you have any questions or concerns about these Terms of Service, please contact us at support@floressence.com or (212) 555-0140. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
