import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Proposition 65 Warning — Floressence',
  description: 'California Proposition 65 warning for Floressence floral design tools and products.',
}

export default function Prop65Page() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl lg:text-5xl text-ink mb-8">Proposition 65 Warning</h1>
      <p className="text-ink/70 mb-8">Last updated: August 2026</p>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">1. What Is Proposition 65?</h2>
        <p className="text-ink/80 leading-relaxed">Proposition 65, officially known as the Safe Drinking Water and Toxic Enforcement Act of 1986, is a California law that requires businesses to provide warnings to California residents about significant exposures to chemicals that cause cancer, birth defects, or other reproductive harm. The law is administered by the California Office of Environmental Health Hazard Assessment (OEHHA). Under Proposition 65, businesses with 10 or more employees must provide a clear and reasonable warning before knowingly and intentionally exposing anyone to a listed chemical.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">2. Floressence Proposition 65 Warning</h2>
        <div className="rounded-lg border-2 border-burgundy/20 bg-ivory p-6 space-y-3">
          <p className="font-semibold text-ink leading-relaxed">WARNING: This product can expose you to chemicals including lead, cadmium, and phthalates, which are known to the State of California to cause cancer, birth defects, or other reproductive harm. For more information, visit www.P65Warnings.ca.gov.</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">3. Lead and Cadmium Warning</h2>
        <p className="text-ink/80 leading-relaxed">Some floral design products sold by Floressence, including certain metal tools, wire, cutters, and decorative containers, may contain trace amounts of lead or cadmium. These metals may be present in metal alloys, solder joints, surface coatings, or plating used in the manufacturing process. While the levels present in our products are within federal safety standards, California's Proposition 65 requires disclosure of potential exposure to these chemicals. Prolonged or repeated direct skin contact with products containing lead or cadmium may result in exposure that exceeds Proposition 65 thresholds.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">4. Phthalates Warning</h2>
        <p className="text-ink/80 leading-relaxed">Certain products sold by Floressence, including plastic-handled tools, vinyl-covered wire, floral tape, and plastic containers or vases, may contain phthalates. Phthalates are chemical compounds used to make plastics more flexible and durable. Some phthalates are listed under Proposition 65 as chemicals known to the State of California to cause cancer, birth defects, or other reproductive harm. Exposure to phthalates may occur through skin contact with or ingestion of materials containing these chemicals.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">5. Products That May Carry Warnings</h2>
        <p className="text-ink/80 leading-relaxed">The following categories of products sold by Floressence may carry Proposition 65 warnings:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Metal floral tools, including cutters, shears, and scissors with metal components</li>
          <li>Floral wire and wire-based products with metal alloys or coatings</li>
          <li>Plastic-handled tools and implements</li>
          <li>Vinyl-coated or plastic-coated floral products</li>
          <li>Decorative containers, vases, and holders with painted or coated finishes</li>
          <li>Adhesive tapes and floral foam with chemical components</li>
        </ul>
        <p className="text-ink/80 leading-relaxed">Not all products within these categories contain Proposition 65-listed chemicals. Specific product pages will display a Proposition 65 warning when applicable. If you are uncertain whether a product carries a warning, please contact us at support@floressence.com before purchasing.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">6. OEHHA Reference</h2>
        <p className="text-ink/80 leading-relaxed">For more information about Proposition 65, including the full list of chemicals and their associated health effects, please visit the California Office of Environmental Health Hazard Assessment (OEHHA) website at <a href="https://www.p65warnings.ca.gov" className="text-burgundy underline hover:text-burgundy/80" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>. The OEHHA maintains the list of chemicals known to the state to cause cancer or reproductive toxicity and provides detailed guidance on Proposition 65 requirements.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">7. Consumer Guidance</h2>
        <p className="text-ink/80 leading-relaxed">The Proposition 65 warning does not mean that Floressence products will cause cancer, birth defects, or other reproductive harm. The warning is provided to allow California consumers to make informed decisions about their purchases. To minimize potential exposure:</p>
        <ul className="list-disc pl-6 space-y-2 text-ink/80 leading-relaxed">
          <li>Wash your hands after handling floral tools and products, especially before eating or drinking</li>
          <li>Use floral tools in well-ventilated areas, particularly when cutting foam or tape that may release particles</li>
          <li>Keep products away from children and pets</li>
          <li>Do not use floral design products for food preparation or food storage</li>
          <li>Follow all product instructions and safety guidelines provided with each product</li>
          <li>Store products in their original packaging when not in use</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">8. No Safe Harbor Warning Specifics</h2>
        <p className="text-ink/80 leading-relaxed">Floressence provides a general Proposition 65 warning rather than a specific safe harbor warning with exact chemical names and exposure levels for each product. This is because the specific chemical content of individual products varies by manufacturer, material lot, and production date. We are continuously evaluating our product inventory and supplier documentation to provide more detailed warnings where possible. If you need specific chemical information for a particular product, please contact us at support@floressence.com, and we will request the relevant safety data from our suppliers.</p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl text-burgundy mt-8">9. Contact Information</h2>
        <p className="text-ink/80 leading-relaxed">If you have any questions about Proposition 65 warnings or the chemical content of our products, please contact us at support@floressence.com or (212) 555-0140. You may also write to us at the address listed below.</p>
      </section>

      <address className="mt-12 pt-8 border-t border-ink/10 text-sm text-ink/60 not-italic">
        <p>Floressence</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>support@floressence.com · (212) 555-0140</p>
      </address>
    </div>
  )
}
