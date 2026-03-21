"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Search, Map, FlaskConical, Zap, Handshake, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "AI Opportunity Audit",
    subtitle: "Find the money hidden in your business",
    description:
      "We analyze your entire business — workflows, processes, revenue streams, and constraints — to map every high-impact AI opportunity. Using Theory of Constraints, we identify the #1 bottleneck limiting your growth and target it first.",
    outcome: "Deliverable: AI Opportunity Report with prioritized use cases, ROI estimates, and quick wins.",
    color: "#a78bfa",
    href: "/services/ai-audit"
  },
  {
    number: "02",
    icon: Map,
    title: "AI Strategy Roadmap",
    subtitle: "A clear plan with real business outcomes",
    description:
      "We turn audit findings into a prioritized AI roadmap with ROI projections, implementation timelines, technology recommendations, and a constraint-resolution sequence — so you always know what to build next and why.",
    outcome: "Deliverable: Board-ready AI Transformation Roadmap with projected ROI per initiative.",
    color: "#7c3aed",
    href: "/services/ai-roadmap"
  },
  {
    number: "02.5",
    icon: FlaskConical,
    title: "AI Prototype",
    subtitle: "Prove it works before you commit",
    description:
      "Before full implementation, we build a working proof-of-concept of your #1 opportunity using real data. You see measurable results — not promises. This is how we turn skeptical executives into committed partners.",
    outcome: "Deliverable: Working prototype with measured results vs. baseline, plus Go/No-Go recommendation.",
    color: "#f59e0b",
    href: "/services/ai-prototype"
  },
  {
    number: "03",
    icon: Zap,
    title: "Implementation & Automation",
    subtitle: "Build and deploy what actually matters",
    description:
      "We build and deploy the AI systems that drive revenue, reduce costs, and scale your operations. Quick wins first. Big swings second. Standalone automation services also available for businesses that know exactly what they need.",
    outcome: "Deliverable: Fully deployed AI systems with team training, documentation, and performance baselines.",
    color: "#7c3aed",
    href: "/services/implementation"
  },
  {
    number: "04",
    icon: Handshake,
    title: "AI Partnership (Fractional C-AIO)",
    subtitle: "Ongoing strategic AI leadership",
    description:
      "We become your Fractional Chief AI Officer — continuously optimizing existing systems, discovering new opportunities, training your team, and keeping your business ahead of the AI curve. This is where the real long-term value lives.",
    outcome: "Deliverable: Monthly strategy sessions, continuous optimization, new use case discovery, and executive reporting.",
    color: "#f59e0b",
    href: "/services/ai-partnership"
  }
];

export function Process() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-10">
        <div
          className="w-full h-full rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(124, 58, 237, 0.5) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
            A Strategic Approach to AI Adoption
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How We Turn AI Chaos
            <br />
            <span className="gradient-text">Into Competitive Advantage</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
            Every engagement follows a proven process — from identifying the right opportunities to proving they work before you invest.
          </p>
        </ScrollReveal>

        <div className="space-y-6">
          {steps.map((step) => (
            <ScrollReveal key={step.number}>
              <div className="group flex gap-6 p-6 md:p-8 rounded-2xl bg-[#030014] border border-white/10 hover:border-[#7c3aed]/40 transition-all">
                {/* Number */}
                <div className="flex-shrink-0">
                  <span
                    className="text-4xl md:text-5xl font-bold"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${step.color}20` }}
                    >
                      <step.icon className="w-4 h-4" style={{ color: step.color }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{step.title}</h3>
                      <p className="text-sm font-medium" style={{ color: step.color }}>{step.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-[#a1a1aa] leading-relaxed mb-3">{step.description}</p>
                  <p className="text-sm text-[#e4e4e7] bg-white/5 rounded-lg px-4 py-2 border border-white/5">
                    {step.outcome}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-12">
          <Link href="/services">
            <MagneticButton variant="secondary" size="large">
              Explore the Full Offer Stack
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </MagneticButton>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
