import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

export const metadata = {
  title: "Terms of Service | Lumina AI Advisory",
  description: "Terms and conditions for using Lumina AI Advisory services and website."
};

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-20">
        <article className="max-w-3xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-[#a1a1aa] mb-8">Last updated: March 1, 2026</p>

          <div className="prose prose-invert prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                By accessing or using the Lumina AI Advisory website and services, you agree to be bound
                by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">2. Services Description</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                Lumina AI Advisory provides AI strategy consulting, vendor evaluation, implementation guidance,
                and related advisory services. The specific scope of services will be defined in individual
                engagement agreements.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">3. User Responsibilities</h2>
              <p className="text-[#a1a1aa] leading-relaxed mb-4">When using our services, you agree to:</p>
              <ul className="list-disc list-inside text-[#a1a1aa] space-y-2">
                <li>Provide accurate and complete information</li>
                <li>Maintain the confidentiality of any account credentials</li>
                <li>Use our services only for lawful purposes</li>
                <li>Not interfere with or disrupt our services</li>
                <li>Respect intellectual property rights</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">4. Intellectual Property</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                All content on this website, including text, graphics, logos, and software, is the property
                of Lumina AI Advisory and is protected by intellectual property laws. You may not reproduce,
                distribute, or create derivative works without our written permission.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">5. Confidentiality</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                We maintain strict confidentiality regarding all client information and business strategies
                shared during our engagements. Specific confidentiality terms will be outlined in individual
                service agreements.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">6. Limitation of Liability</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                Our advisory services are provided for informational and strategic guidance purposes.
                We are not liable for business decisions made based on our recommendations. Our liability
                is limited to the fees paid for the specific services in question.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">7. Disclaimer</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                Our services are provided "as is" without warranties of any kind. We do not guarantee
                specific outcomes or results from implementing our recommendations. Success depends on
                various factors including your organization's execution and market conditions.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">8. Termination</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                Either party may terminate an engagement according to the terms specified in the service
                agreement. We reserve the right to refuse service to anyone for any reason at any time.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">9. Governing Law</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of the State
                of California, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">10. Changes to Terms</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                We reserve the right to modify these terms at any time. We will notify users of significant
                changes by posting the new terms on this page with an updated revision date.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">11. Contact</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                For questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-[#a1a1aa] mt-4">
                {/* TODO: Update with real contact info */}
                <strong className="text-white">Email:</strong> contact@yourdomain.com
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
