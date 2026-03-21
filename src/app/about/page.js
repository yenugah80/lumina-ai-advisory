import { Navigation } from "@/components/sections/Navigation";
import { About } from "@/components/sections/About";
import { Footer } from "@/components/sections/Footer";

export const metadata = {
  title: "About | Lumina AI Advisory",
  description: "Learn about Lumina AI Advisory - vendor-neutral AI consultants empowering organizations to harness artificial intelligence with clarity and confidence."
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <About />

        {/* Values Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-[#f59e0b]/10 text-[#fbbf24] text-sm font-medium mb-4">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                What Sets Us Apart
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Vendor Neutral",
                  description: "We have no partnerships or kickbacks with AI vendors. Our recommendations serve your interests alone."
                },
                {
                  title: "Business-First Thinking",
                  description: "We translate complex AI concepts into plain business language — no jargon, no fluff, just clarity."
                },
                {
                  title: "Results Focused",
                  description: "Every recommendation is tied to measurable business outcomes and ROI."
                }
              ].map((value) => (
                <div
                  key={value.title}
                  className="text-center p-8 rounded-2xl bg-[#0a0a1a] border border-white/10"
                >
                  <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                  <p className="text-[#a1a1aa]">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section Placeholder */}
        <section className="py-20 px-6 bg-[#0a0a1a]/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              People Who've Actually Done the Work
            </h2>
            <p className="text-lg text-[#a1a1aa] mb-8">
              We're practitioners, not theorists. Our team has built AI systems, led implementations,
              and sat in the same leadership meetings you're in — which is exactly why our advice is grounded in what actually works.
            </p>
            <p className="text-[#a78bfa]">
              Team profiles coming soon.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
