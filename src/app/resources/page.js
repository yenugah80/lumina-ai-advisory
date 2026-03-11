import Link from "next/link";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { FileText, Download, BookOpen, Video, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Resources | Lumina AI Advisory",
  description: "Free AI strategy resources, whitepapers, guides, and tools to help your organization succeed with artificial intelligence."
};

const resources = [
  {
    id: 1,
    type: "whitepaper",
    title: "The Executive's Guide to AI Strategy",
    description: "A comprehensive framework for developing and executing an AI strategy that delivers measurable business value.",
    icon: FileText,
    downloadUrl: "#",
    featured: true
  },
  {
    id: 2,
    type: "guide",
    title: "AI Vendor Evaluation Checklist",
    description: "50+ questions to ask AI vendors before signing. Avoid costly mistakes with this practical checklist.",
    icon: BookOpen,
    downloadUrl: "#",
    featured: true
  },
  {
    id: 3,
    type: "whitepaper",
    title: "Building Your AI Governance Framework",
    description: "Step-by-step guide to creating governance structures that enable innovation while managing risk.",
    icon: FileText,
    downloadUrl: "#",
    featured: false
  },
  {
    id: 4,
    type: "guide",
    title: "AI ROI Calculator Template",
    description: "Excel template to calculate and project the return on investment for your AI initiatives.",
    icon: BookOpen,
    downloadUrl: "#",
    featured: false
  },
  {
    id: 5,
    type: "video",
    title: "AI Strategy Masterclass",
    description: "60-minute video walkthrough of our proven AI strategy development methodology.",
    icon: Video,
    downloadUrl: "#",
    featured: false
  },
  {
    id: 6,
    type: "whitepaper",
    title: "AI for Mid-Market Companies",
    description: "How to compete with enterprise-level AI capabilities on a mid-market budget.",
    icon: FileText,
    downloadUrl: "#",
    featured: false
  }
];

const resourceTypes = [
  { value: "all", label: "All Resources" },
  { value: "whitepaper", label: "Whitepapers" },
  { value: "guide", label: "Guides & Templates" },
  { value: "video", label: "Videos" }
];

export default function ResourcesPage() {
  const featuredResources = resources.filter(r => r.featured);
  const otherResources = resources.filter(r => !r.featured);

  return (
    <>
      <Navigation />
      <main className="pt-24 pb-20">
        {/* Header */}
        <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-[#f59e0b]/10 text-[#fbbf24] text-sm font-medium mb-4">
              Free Resources
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              AI Strategy <span className="gradient-text">Resources</span>
            </h1>
            <p className="text-xl text-[#a1a1aa]">
              Practical guides, templates, and frameworks to accelerate your AI journey.
            </p>
          </div>
        </section>

        {/* Featured Resources */}
        <section className="px-6 mb-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8">Featured Resources</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="relative group p-8 rounded-2xl bg-gradient-to-br from-[#7c3aed]/10 to-[#f59e0b]/10 border border-white/10 hover:border-[#7c3aed]/50 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
                      <resource.icon className="w-7 h-7 text-[#a78bfa]" />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-[#7c3aed]/20 text-[#a78bfa] mb-2 capitalize">
                        {resource.type}
                      </span>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-[#a1a1aa] mb-4">
                        {resource.description}
                      </p>
                      <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7c3aed] text-white text-sm font-medium hover:bg-[#6d28d9] transition-colors">
                        <Download className="w-4 h-4" />
                        Download Free
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All Resources */}
        <section className="px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white">All Resources</h2>
              <div className="flex gap-2">
                {resourceTypes.map((type) => (
                  <button
                    key={type.value}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      type.value === "all"
                        ? "bg-[#7c3aed] text-white"
                        : "bg-white/5 text-[#a1a1aa] hover:bg-white/10"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherResources.map((resource) => (
                <div
                  key={resource.id}
                  className="group p-6 rounded-2xl bg-[#0a0a1a] border border-white/10 hover:border-[#7c3aed]/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center mb-4">
                    <resource.icon className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                  <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-white/5 text-[#a1a1aa] mb-2 capitalize">
                    {resource.type}
                  </span>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#a78bfa] transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-[#a1a1aa] text-sm mb-4">
                    {resource.description}
                  </p>
                  <button className="inline-flex items-center gap-1 text-[#a78bfa] text-sm font-medium hover:text-white transition-colors">
                    Download
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Need Personalized Guidance?
            </h2>
            <p className="text-[#a1a1aa] mb-6">
              Our resources are a great starting point. For tailored advice specific to your organization, schedule a consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-medium hover:bg-[#6d28d9] transition-colors"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
