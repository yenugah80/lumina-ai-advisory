import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";

export const metadata = {
  title: "Privacy Policy | Lumina AI Advisory",
  description: "Learn how Lumina AI Advisory collects, uses, and protects your personal information."
};

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 pb-20">
        <article className="max-w-3xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-[#a1a1aa] mb-8">Last updated: March 1, 2026</p>

          <div className="prose prose-invert prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                Lumina AI Advisory ("we," "our," or "us") is committed to protecting your privacy.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                when you visit our website or use our services.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
              <p className="text-[#a1a1aa] leading-relaxed mb-4">We may collect information about you in various ways:</p>
              <ul className="list-disc list-inside text-[#a1a1aa] space-y-2">
                <li><strong className="text-white">Personal Data:</strong> Name, email address, phone number, company name, and job title when you fill out forms on our website.</li>
                <li><strong className="text-white">Assessment Data:</strong> Responses you provide when completing our AI readiness assessment.</li>
                <li><strong className="text-white">Usage Data:</strong> Information about how you interact with our website, including pages visited and time spent.</li>
                <li><strong className="text-white">Device Data:</strong> Browser type, operating system, and IP address.</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
              <p className="text-[#a1a1aa] leading-relaxed mb-4">We use the information we collect to:</p>
              <ul className="list-disc list-inside text-[#a1a1aa] space-y-2">
                <li>Provide, operate, and maintain our services</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Send you marketing communications (with your consent)</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">4. Information Sharing</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                We do not sell your personal information. We may share your information with third-party
                service providers who assist us in operating our website and conducting our business,
                subject to confidentiality agreements.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">5. Data Security</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal
                information against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">6. Your Rights</h2>
              <p className="text-[#a1a1aa] leading-relaxed mb-4">You have the right to:</p>
              <ul className="list-disc list-inside text-[#a1a1aa] space-y-2">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt out of marketing communications</li>
                <li>Withdraw consent where applicable</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">7. Cookies</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                We use cookies and similar tracking technologies to enhance your experience on our website.
                You can control cookies through your browser settings.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-white mb-4">8. Contact Us</h2>
              <p className="text-[#a1a1aa] leading-relaxed">
                If you have questions about this Privacy Policy or our data practices, please contact us at:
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
