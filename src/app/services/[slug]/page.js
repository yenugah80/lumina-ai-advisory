"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  Search, Map, FlaskConical, Zap, Handshake,
  ArrowLeft, ArrowRight, Check
} from "lucide-react";

const servicesData = {
  "ai-audit": {
    icon: Search,
    title: "AI Opportunity Audit",
    tagline: "Find the money hidden in your business",
    color: "#a78bfa",
    description: "Most businesses have $50K–$500K in untapped AI opportunity. They just don't know where to look. Our audit identifies exactly where AI will create real revenue, efficiency, and competitive advantage — before you spend a dollar on implementation.",
    guarantee: "If we don't identify at least 3 revenue-generating AI opportunities in your business, you pay nothing.",
    whatWeDeliver: [
      "Stakeholder interviews across decision-makers and frontline teams",
      "Complete workflow and process mapping for every department",
      "Theory of Constraints bottleneck analysis — find your #1 growth limiter",
      "Lead generation and sales process deep-dive",
      "Marketing automation and content pipeline review",
      "Customer journey and onboarding analysis",
      "Full tool stack audit — what's redundant, what's missing",
      "Data readiness assessment for AI deployment",
      "Impact/Effort prioritization matrix (Quick Wins, Big Swings, No-Gos)",
      "AI Opportunity Report with ROI estimates and constraint analysis"
    ],
    whoItsFor: "Any organization that wants to understand where AI will create the most business impact before investing in tools or implementation. Especially valuable for companies that have tried AI tools and gotten poor results.",
    approach: [
      {
        title: "Discovery Interviews",
        description: "We interview both decision-makers and the people who actually do the work — because the real bottlenecks are rarely where leadership thinks they are."
      },
      {
        title: "Process Mapping",
        description: "We map every workflow, identify manual steps, and measure time/cost at each stage. This is where we find the highest-leverage AI opportunities."
      },
      {
        title: "Constraint Analysis",
        description: "Using Theory of Constraints, we identify the ONE bottleneck limiting your throughput. Solving it first delivers 5–10x more impact than scattered improvements."
      },
      {
        title: "Opportunity Report",
        description: "We deliver a prioritized AI Opportunity Report with specific use cases, ROI estimates, and a recommended implementation sequence."
      }
    ],
    pricing: "$5K – $10K (Full Audit) / $2K – $6K (Modular)",
    timeline: "2–4 weeks",
    modular: [
      { name: "Revenue Operations Audit", focus: "Lead gen, sales, conversion funnels", price: "$3K–$6K" },
      { name: "Operational Efficiency Audit", focus: "Workflows, SOPs, bottleneck analysis", price: "$3K–$6K" },
      { name: "Marketing & Content Audit", focus: "Content production, email, distribution", price: "$2K–$4K" },
      { name: "Customer Experience Audit", focus: "Onboarding, support, retention", price: "$2K–$5K" },
      { name: "Technology Stack Audit", focus: "Tools, integrations, AI-readiness", price: "$2K–$4K" }
    ]
  },
  "ai-roadmap": {
    icon: Map,
    title: "AI Strategy Roadmap",
    tagline: "A clear plan with real business outcomes",
    color: "#7c3aed",
    description: "A strategy document that sits in a drawer is worthless. Our AI Roadmap is a board-ready, execution-focused plan that tells you exactly what to build, in what order, and why — with ROI projections tied to real business outcomes.",
    guarantee: null,
    whatWeDeliver: [
      "Prioritized AI project list ranked by ROI, feasibility, and constraint impact",
      "ROI forecast and business case for each initiative",
      "Implementation timeline with milestones and decision gates",
      "Team adoption and change management plan",
      "Vendor-neutral technology architecture recommendations",
      "Constraint resolution sequence — which bottleneck to break first, second, third",
      "Quick win identification for 2-week prototype candidates",
      "Board-ready presentation with executive summary"
    ],
    whoItsFor: "Organizations that have completed an audit (or already know their pain points) and need a concrete, prioritized plan before committing budget to implementation.",
    approach: [
      {
        title: "Findings Review",
        description: "We review audit findings or conduct targeted discovery to understand your highest-priority opportunities and constraints."
      },
      {
        title: "Opportunity Scoring",
        description: "We score every AI use case across four dimensions: business impact, implementation feasibility, time to value, and strategic alignment."
      },
      {
        title: "Roadmap Construction",
        description: "We build a phased implementation plan with clear priorities, dependencies, success criteria, and ROI targets at each stage."
      },
      {
        title: "Leadership Alignment",
        description: "We present the roadmap to your leadership team, align on priorities, and ensure buy-in before implementation begins."
      }
    ],
    pricing: "$5K – $20K (often bundled with Audit)",
    timeline: "2–4 weeks after Audit"
  },
  "ai-prototype": {
    icon: FlaskConical,
    title: "AI Prototype",
    tagline: "See it work before you commit",
    color: "#f59e0b",
    description: "The #1 reason AI projects fail isn't bad technology — it's buying before proving. Our prototype service builds a working version of your highest-impact AI opportunity using real data, so you see measurable results before committing to full implementation. 95% of clients who see a working prototype green-light the full build.",
    guarantee: "If the prototype doesn't demonstrate measurable improvement over your current process, you don't pay.",
    whatWeDeliver: [
      "Working minimum viable version of the #1 highest-impact AI solution",
      "Built on real client data (sample dataset or limited scope)",
      "Functional demo environment your team can interact with",
      "Measured results vs. the ROI projections from the Roadmap",
      "Executive presentation: what we built, what it does, projected full-scale impact",
      "Full transparency Go/No-Go recommendation with supporting data"
    ],
    whoItsFor: "Organizations ready to move forward but want proof before committing $10K–$80K to full implementation. Especially valuable for board presentations, skeptical leadership teams, or businesses that have been burned by vendors before.",
    approach: [
      {
        title: "Scope Definition",
        description: "We identify the single highest-impact opportunity from the Roadmap and define the minimum scope needed to generate meaningful proof."
      },
      {
        title: "Data Preparation",
        description: "We work with your team to prepare a representative sample dataset that makes the prototype results as close to production as possible."
      },
      {
        title: "Build & Test",
        description: "We build the prototype in 5–10 days, run it against real data, and measure performance against the baseline."
      },
      {
        title: "Results Presentation",
        description: "We present a full executive summary: what we built, what it proved, and a clear recommendation on whether to proceed to full implementation."
      }
    ],
    pricing: "$3K – $10K per prototype",
    timeline: "1–2 weeks",
    examples: [
      { name: "AI Lead Qualification", proves: "Lead response drops from hours to minutes", time: "5–7 days" },
      { name: "AI Content System", proves: "1 interview → 30+ content pieces", time: "3–5 days" },
      { name: "Sales Follow-Up Automation", proves: "Response and booking rate vs. manual", time: "5–7 days" },
      { name: "Internal Knowledge Base", proves: "Accurate answers from company SOPs", time: "5–10 days" },
      { name: "Onboarding Automation", proves: "Completion rate and time-to-value reduction", time: "7–10 days" }
    ]
  },
  "implementation": {
    icon: Zap,
    title: "Implementation & Automation",
    tagline: "Build and deploy what actually matters",
    color: "#7c3aed",
    description: "We build and deploy the AI systems that drive revenue, cut costs, and scale your operations. Full implementation projects for clients going through the full offer stack, and standalone automation services for businesses that already know what they need.",
    guarantee: null,
    whatWeDeliver: [
      "AI lead qualification and instant speed-to-lead systems",
      "Sales pipeline automation and intelligent multi-channel follow-up",
      "AI content generation pipelines (1 interview → 30+ pieces)",
      "Customer onboarding automation with personalized flows",
      "Internal AI knowledge bases and assistant tools",
      "CRM workflow optimization and pipeline automation",
      "Automated reporting and analytics dashboards",
      "Team training, documentation, and adoption support"
    ],
    whoItsFor: "Organizations ready to deploy AI solutions with clear ROI expectations. Also available as standalone services for businesses that already know what they need built.",
    approach: [
      {
        title: "Quick Wins First",
        description: "We always start with the highest-impact, lowest-risk implementation — usually deliverable within 30 days. Early wins create momentum and internal buy-in."
      },
      {
        title: "Build & Integrate",
        description: "We build the AI systems, integrate with your existing tools (CRM, email, calendar, data sources), and run rigorous testing before go-live."
      },
      {
        title: "Team Enablement",
        description: "We train your team, document every system, and ensure real adoption — because a tool nobody uses delivers zero ROI."
      },
      {
        title: "Measure & Optimize",
        description: "We establish performance baselines, track against ROI projections, and optimize in the first 30 days post-deployment."
      }
    ],
    pricing: "$3K – $80K+ (project-dependent)",
    timeline: "Quick wins: 30 days. Strategic builds: 60–90 days.",
    standalone: [
      { name: "Speed-to-Lead System", impact: "Capture 5–20+ leads/month lost to slow response", price: "$3K–$8K" },
      { name: "AI Sales Follow-Up Engine", impact: "2–5x follow-up consistency and close rate improvement", price: "$2K–$6K" },
      { name: "AI Content Production System", impact: "10x content output with 90% less effort", price: "$2K–$5K + $1.5K/mo" },
      { name: "Client Onboarding Automation", impact: "80% reduction in manual onboarding time", price: "$3K–$7K" },
      { name: "AI Knowledge Base", impact: "50–75% fewer internal process questions", price: "$3K–$8K" },
      { name: "CRM + Pipeline Automation", impact: "Eliminate 5–10 hrs/week of manual CRM work per rep", price: "$2K–$6K" }
    ]
  },
  "ai-partnership": {
    icon: Handshake,
    title: "AI Partnership (Fractional C-AIO)",
    tagline: "Ongoing strategic AI leadership",
    color: "#f59e0b",
    description: "The biggest AI wins don't happen at launch — they happen over months of optimization, expansion, and team adoption. Our Fractional Chief AI Officer service embeds a senior AI strategist in your leadership team, ensuring your AI capabilities keep growing long after the initial build.",
    guarantee: null,
    whatWeDeliver: [
      "Dedicated senior AI strategist as your Fractional C-AIO",
      "Monthly executive strategy sessions and roadmap reviews",
      "Continuous optimization of existing AI systems",
      "New AI use case discovery and experimentation",
      "Automation expansion across departments",
      "Team AI literacy training and capability building",
      "Vendor evaluation and contract support",
      "Board and leadership briefings",
      "Quarterly business reviews with ROI analysis"
    ],
    whoItsFor: "Organizations that have completed initial AI implementation and want ongoing strategic leadership to maximize results, expand capabilities, and stay ahead of the curve — without the cost of a full-time Chief AI Officer.",
    approach: [
      {
        title: "Strategic Cadence",
        description: "Monthly executive sessions to review performance, identify new opportunities, and align AI investments with evolving business priorities."
      },
      {
        title: "Continuous Optimization",
        description: "We monitor existing AI systems, identify performance improvements, and implement optimizations that compound returns over time."
      },
      {
        title: "Expansion Planning",
        description: "As each constraint is resolved, a new one emerges. We use Theory of Constraints to continuously find and address your next growth bottleneck."
      },
      {
        title: "Team Development",
        description: "We build internal AI capability so your team becomes more self-sufficient — reducing dependency and increasing the ROI of every AI investment."
      }
    ],
    pricing: "$3K – $15K/month",
    timeline: "Ongoing monthly engagement"
  }
};

const offerOrder = [
  { slug: "ai-audit", title: "AI Opportunity Audit" },
  { slug: "ai-roadmap", title: "AI Strategy Roadmap" },
  { slug: "ai-prototype", title: "AI Prototype" },
  { slug: "implementation", title: "Implementation & Automation" },
  { slug: "ai-partnership", title: "AI Partnership" }
];

export default function ServiceDetailPage() {
  const params = useParams();
  const service = servicesData[params.slug];

  if (!service) {
    return (
      <>
        <Navigation />
        <main className="pt-24 min-h-screen flex items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
            <Link href="/services">
              <MagneticButton className="px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold">
                Back to Services
              </MagneticButton>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const currentIndex = offerOrder.findIndex(s => s.slug === params.slug);
  const nextService = offerOrder[(currentIndex + 1) % offerOrder.length];

  return (
    <>
      <Navigation />
      <main className="pt-24">

        {/* Hero */}
        <section className="py-20 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 opacity-20 blur-3xl rounded-full"
            style={{ background: `radial-gradient(circle, ${service.color}60 0%, transparent 70%)` }} />
          <div className="relative z-10 max-w-4xl mx-auto">
            <ScrollReveal>
              <Link href="/services" className="inline-flex items-center gap-2 text-[#a1a1aa] hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to All Services
              </Link>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ backgroundColor: `${service.color}20` }}>
                <service.icon className="w-8 h-8" style={{ color: service.color }} />
              </div>
              <p className="font-medium mb-2" style={{ color: service.color }}>{service.tagline}</p>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{service.title}</h1>
              <p className="text-xl text-[#a1a1aa] leading-relaxed max-w-3xl">{service.description}</p>

              {service.guarantee && (
                <div className="mt-6 inline-flex items-start gap-3 px-5 py-4 rounded-2xl border border-green-500/20 bg-green-500/5 text-green-400">
                  <span className="text-lg">✓</span>
                  <p className="font-medium">{service.guarantee}</p>
                </div>
              )}
            </ScrollReveal>
          </div>
        </section>

        {/* What We Deliver */}
        <section className="py-16 px-6 bg-[#0a0a1a]/60">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">What You Get</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {service.whatWeDeliver.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-0.5 shrink-0" style={{ color: service.color }} />
                    <span className="text-[#e4e4e7]">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Who It's For */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <SpotlightCard spotlightColor={`${service.color}20`}>
                <h2 className="text-xl font-bold text-white mb-4">Who This Is For</h2>
                <p className="text-[#a1a1aa] text-lg leading-relaxed">{service.whoItsFor}</p>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-16 px-6 bg-[#0a0a1a]/60">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">How It Works</h2>
            </ScrollReveal>
            <div className="space-y-4">
              {service.approach.map((step, i) => (
                <ScrollReveal key={i}>
                  <div className="flex gap-6 p-6 rounded-2xl bg-[#030014] border border-white/10">
                    <span className="text-3xl font-bold shrink-0" style={{ color: service.color }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-[#a1a1aa]">{step.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Modular options (Audit only) */}
        {service.modular && (
          <section className="py-16 px-6">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Modular Audit Options</h2>
                <p className="text-[#a1a1aa] mb-8">Start with the area causing the most pain. Each module naturally leads to the next.</p>
              </ScrollReveal>
              <StaggerContainer className="grid md:grid-cols-2 gap-4">
                {service.modular.map((mod) => (
                  <StaggerItem key={mod.name}>
                    <div className="p-5 rounded-2xl bg-[#030014] border border-white/10 hover:border-[#a78bfa]/40 transition-all">
                      <h3 className="font-semibold text-white mb-1">{mod.name}</h3>
                      <p className="text-[#a1a1aa] text-sm mb-3">{mod.focus}</p>
                      <span className="text-[#a78bfa] font-semibold text-sm">{mod.price}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
              <ScrollReveal className="mt-4">
                <p className="text-sm text-[#71717a]">Any 2 modules: 15% off · Any 3+: 20% off</p>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* Prototype examples */}
        {service.examples && (
          <section className="py-16 px-6">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Example Prototypes</h2>
              </ScrollReveal>
              <StaggerContainer className="grid md:grid-cols-2 gap-4">
                {service.examples.map((ex) => (
                  <StaggerItem key={ex.name}>
                    <div className="p-5 rounded-2xl bg-[#030014] border border-white/10">
                      <h3 className="font-semibold text-white mb-1">{ex.name}</h3>
                      <p className="text-[#a1a1aa] text-sm mb-2">Proves: {ex.proves}</p>
                      <span className="text-[#f59e0b] text-sm font-medium">Build time: {ex.time}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        )}

        {/* Standalone services */}
        {service.standalone && (
          <section className="py-16 px-6">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Standalone Automation Services</h2>
                <p className="text-[#a1a1aa] mb-8">Already know what you need? We'll build it — outcome-first, no fluff.</p>
              </ScrollReveal>
              <StaggerContainer className="grid md:grid-cols-2 gap-4">
                {service.standalone.map((s) => (
                  <StaggerItem key={s.name}>
                    <div className="p-5 rounded-2xl bg-[#030014] border border-white/10 hover:border-[#7c3aed]/40 transition-all">
                      <h3 className="font-semibold text-white mb-1">{s.name}</h3>
                      <p className="text-[#a1a1aa] text-sm mb-3">{s.impact}</p>
                      <span className="text-[#7c3aed] font-semibold text-sm">{s.price}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        )}

        {/* Pricing */}
        <section className="py-16 px-6 bg-[#0a0a1a]/60">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <SpotlightCard spotlightColor={`${service.color}15`}>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-white mb-2">Investment</h2>
                    <p className="text-3xl font-bold mb-1" style={{ color: service.color }}>{service.pricing}</p>
                    <p className="text-[#a1a1aa]">Timeline: {service.timeline}</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Link href="/contact">
                      <MagneticButton className="px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors whitespace-nowrap">
                        Get Your AI Opportunity Audit
                        <ArrowRight className="inline-block ml-2 w-4 h-4" />
                      </MagneticButton>
                    </Link>
                    <Link href="/assessment">
                      <MagneticButton className="px-6 py-3 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors whitespace-nowrap">
                        Take Free AI Readiness Quiz
                      </MagneticButton>
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </section>

        {/* Next service */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <p className="text-[#a1a1aa] mb-4">Next in the offer stack</p>
              <Link href={`/services/${nextService.slug}`}>
                <MagneticButton className="px-8 py-4 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors">
                  {nextService.title} <ArrowRight className="inline-block ml-2 w-5 h-5" />
                </MagneticButton>
              </Link>
            </ScrollReveal>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
