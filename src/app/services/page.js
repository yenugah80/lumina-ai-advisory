"use client";

import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import Link from "next/link";
import {
  Search, Map, FlaskConical, Zap, Handshake,
  Check, ArrowRight, ChevronRight
} from "lucide-react";

const offerStack = [
  {
    number: "01",
    icon: Search,
    title: "AI Opportunity Audit",
    tagline: "Find the money hidden in your business",
    color: "#a78bfa",
    slug: "ai-audit",
    description: "We analyze your entire business to identify and prioritize the highest-impact AI opportunities using Theory of Constraints. Full or modular options available.",
    includes: [
      "Stakeholder interviews across all departments",
      "Complete workflow and process mapping",
      "Theory of Constraints bottleneck analysis",
      "Lead gen and sales process review",
      "Tool stack and data readiness audit",
      "Impact/Effort prioritization matrix",
      "AI Opportunity Report with ROI estimates"
    ],
    price: "$5K – $10K (Full) / $2K – $6K (Modular)",
    timeline: "2–4 weeks",
    guarantee: "If we don't find at least 3 revenue-generating AI opportunities, you pay nothing."
  },
  {
    number: "02",
    icon: Map,
    title: "AI Strategy Roadmap",
    tagline: "A clear plan with real business outcomes",
    color: "#7c3aed",
    slug: "ai-roadmap",
    description: "We turn audit findings into a prioritized AI roadmap with ROI projections, timelines, and a constraint-resolution sequence so you always know what to build next.",
    includes: [
      "Prioritized AI project list ranked by ROI",
      "ROI forecast and business case per initiative",
      "Implementation timeline with milestones",
      "Team adoption and change management plan",
      "Vendor-neutral technology recommendations",
      "Constraint resolution sequence",
      "Quick win identification for 2-week prototypes"
    ],
    price: "$5K – $20K (often bundled with Audit)",
    timeline: "2–4 weeks after Audit",
    guarantee: null
  },
  {
    number: "02.5",
    icon: FlaskConical,
    title: "AI Prototype",
    tagline: "Prove it works before you commit",
    color: "#f59e0b",
    slug: "ai-prototype",
    description: "Before full implementation, we build a working proof-of-concept of your #1 opportunity using real data. You see measurable results — not promises. 95% of clients who see a prototype commit to full implementation.",
    includes: [
      "Working MVP of the #1 highest-impact AI solution",
      "Built on real client data",
      "Functional demo environment",
      "Measured results vs. ROI projections",
      "Executive presentation of findings",
      "Go / No-Go recommendation with full transparency"
    ],
    price: "$3K – $10K per prototype",
    timeline: "1–2 weeks",
    guarantee: "If the prototype doesn't demonstrate measurable improvement, you don't pay."
  },
  {
    number: "03",
    icon: Zap,
    title: "Implementation & Automation",
    tagline: "Build and deploy what actually matters",
    color: "#7c3aed",
    slug: "implementation",
    description: "Full implementation projects AND standalone automation services. Quick wins in 30 days. Strategic builds in 60–90 days. We do the heavy lifting — you run your business.",
    includes: [
      "AI lead qualification and speed-to-lead systems",
      "Sales pipeline and follow-up automation",
      "AI content generation pipelines",
      "Customer onboarding automation",
      "Internal knowledge bases and AI assistants",
      "CRM workflow optimization",
      "Automated reporting and analytics dashboards"
    ],
    price: "$3K – $80K+ (project-dependent)",
    timeline: "Quick wins: 30 days. Strategic: 60–90 days.",
    guarantee: null
  },
  {
    number: "04",
    icon: Handshake,
    title: "AI Partnership (Fractional C-AIO)",
    tagline: "Ongoing strategic AI leadership",
    color: "#f59e0b",
    slug: "ai-partnership",
    description: "We become your Fractional Chief AI Officer — continuously optimizing systems, discovering new opportunities, training your team, and keeping your business ahead of the AI curve.",
    includes: [
      "Dedicated senior AI strategist",
      "Monthly executive strategy sessions",
      "Continuous optimization of AI systems",
      "New AI use case discovery",
      "Team training and AI literacy",
      "Vendor evaluation support",
      "Board and leadership briefings"
    ],
    price: "$3K – $15K/month",
    timeline: "Ongoing monthly engagement",
    guarantee: null
  }
];

const automationServices = [
  { name: "Speed-to-Lead System", impact: "Capture 5–20+ leads/month currently lost to slow response", price: "$3K–$8K" },
  { name: "AI Sales Follow-Up Engine", impact: "2–5x increase in follow-up consistency and close rates", price: "$2K–$6K" },
  { name: "AI Content Production System", impact: "10x content output with 90% less manual effort", price: "$2K–$5K + $1.5K/mo" },
  { name: "Client Onboarding Automation", impact: "80% reduction in manual onboarding time", price: "$3K–$7K" },
  { name: "AI Knowledge Base / Internal Assistant", impact: "50–75% reduction in internal process questions", price: "$3K–$8K" },
  { name: "CRM + Pipeline Automation", impact: "Eliminate 5–10 hrs/week of manual CRM management per rep", price: "$2K–$6K" },
  { name: "Automated Reporting & Analytics", impact: "Save 10–20 hrs/month on manual reporting", price: "$3K–$7K" },
  { name: "Appointment & Calendar Automation", impact: "Eliminate scheduling friction; reduce no-shows 30–50%", price: "$1.5K–$4K" }
];

const modularAudits = [
  { name: "Revenue Operations Audit", focus: "Lead gen, sales pipeline, conversion funnels", price: "$3K–$6K" },
  { name: "Operational Efficiency Audit", focus: "Workflows, SOPs, team productivity, bottleneck analysis", price: "$3K–$6K" },
  { name: "Marketing & Content Audit", focus: "Content production, distribution, email marketing", price: "$2K–$4K" },
  { name: "Customer Experience Audit", focus: "Onboarding, support, retention, NPS drivers", price: "$2K–$5K" },
  { name: "Technology Stack Audit", focus: "Current tools, integrations, data flow, AI-readiness", price: "$2K–$4K" }
];

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">

        {/* Header */}
        <section className="py-20 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-100 opacity-20 blur-3xl"
            style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.4) 0%, transparent 70%)" }} />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
                The Offer Stack
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Every Service We Offer
                <span className="gradient-text"> Solves a Real Problem</span>
              </h1>
              <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
                From identifying where AI can help, to proving it works, to building and running it long-term —
                each step is designed to deliver measurable business results.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Offer Stack */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            {offerStack.map((offer) => (
              <ScrollReveal key={offer.number}>
                <SpotlightCard
                  className="relative"
                  spotlightColor={`${offer.color}15`}
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Left */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <span className="text-4xl font-bold shrink-0" style={{ color: offer.color }}>
                          {offer.number}
                        </span>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                              style={{ backgroundColor: `${offer.color}20` }}>
                              <offer.icon className="w-4 h-4" style={{ color: offer.color }} />
                            </div>
                            <h2 className="text-2xl font-bold text-white">{offer.title}</h2>
                          </div>
                          <p className="font-medium text-sm" style={{ color: offer.color }}>{offer.tagline}</p>
                        </div>
                      </div>

                      <p className="text-[#a1a1aa] leading-relaxed mb-6">{offer.description}</p>

                      <div className="flex flex-wrap gap-4 text-sm mb-4">
                        <div className="flex items-center gap-2 text-[#a1a1aa]">
                          <span className="text-white font-semibold">Price:</span> {offer.price}
                        </div>
                        <div className="flex items-center gap-2 text-[#a1a1aa]">
                          <span className="text-white font-semibold">Timeline:</span> {offer.timeline}
                        </div>
                      </div>

                      {offer.guarantee && (
                        <div className="p-3 rounded-xl border border-green-500/20 bg-green-500/5 text-sm text-green-400 mb-4">
                          ✓ Guarantee: {offer.guarantee}
                        </div>
                      )}

                      <Link href="/contact">
                        <MagneticButton
                          className="px-6 py-3 rounded-xl font-semibold transition-all bg-white/5 text-white border border-white/10 hover:bg-white/10"
                        >
                          Talk to Us About This <ArrowRight className="inline-block ml-2 w-4 h-4" />
                        </MagneticButton>
                      </Link>
                    </div>

                    {/* Right: includes */}
                    <div className="md:w-72 shrink-0">
                      <p className="text-sm font-semibold text-[#a1a1aa] uppercase tracking-wider mb-3">What's Included</p>
                      <ul className="space-y-2">
                        {offer.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: offer.color }} />
                            <span className="text-[#e4e4e7] text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Modular Audits */}
        <section className="py-16 px-6 bg-[#0a0a1a]/60">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Modular Audit Options
              </h2>
              <p className="text-[#a1a1aa] max-w-2xl">
                Not every business needs a full audit right away. Start with the area that's causing you the most pain — each module creates a natural path to the next.
              </p>
            </ScrollReveal>
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {modularAudits.map((audit) => (
                <StaggerItem key={audit.name}>
                  <div className="p-5 rounded-2xl bg-[#030014] border border-white/10 hover:border-[#a78bfa]/40 transition-all h-full">
                    <h3 className="font-semibold text-white mb-2">{audit.name}</h3>
                    <p className="text-[#a1a1aa] text-sm mb-3">{audit.focus}</p>
                    <span className="text-[#a78bfa] font-semibold text-sm">{audit.price}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <ScrollReveal className="mt-6">
              <p className="text-sm text-[#71717a]">Any 2 modules: 15% off · Any 3+: 20% off</p>
            </ScrollReveal>
          </div>
        </section>

        {/* Standalone Automation Services */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Standalone Automation Services
              </h2>
              <p className="text-[#a1a1aa] max-w-2xl">
                Already know what you need? We'll build it. Each service is outcome-driven — we sell results, not workflows.
              </p>
            </ScrollReveal>
            <StaggerContainer className="grid md:grid-cols-2 gap-4">
              {automationServices.map((service) => (
                <StaggerItem key={service.name}>
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#030014] border border-white/10 hover:border-[#7c3aed]/40 transition-all">
                    <ChevronRight className="w-5 h-5 text-[#7c3aed] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-white mb-1">{service.name}</h3>
                      <p className="text-[#a1a1aa] text-sm mb-2">{service.impact}</p>
                      <span className="text-[#a78bfa] font-semibold text-sm">{service.price}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse at center, rgba(124,58,237,0.2) 0%, transparent 70%)" }} />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Start With Strategy.
                <span className="gradient-text"> Not Guesswork.</span>
              </h2>
              <p className="text-xl text-[#a1a1aa] mb-10">
                Before implementing AI, you need clarity on where it will create the most impact in your specific business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <MagneticButton className="px-8 py-4 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors">
                    Get Your AI Opportunity Audit
                    <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </MagneticButton>
                </Link>
                <Link href="/assessment">
                  <MagneticButton className="px-8 py-4 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors">
                    Take the Free AI Readiness Quiz
                  </MagneticButton>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
