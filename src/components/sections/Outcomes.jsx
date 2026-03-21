"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TrendingUp, Clock, DollarSign, Users, Settings, Star } from "lucide-react";

const outcomes = [
  {
    icon: Clock,
    stat: "Minutes",
    label: "Lead Response Time",
    description: "Faster lead response from hours to minutes through AI-powered qualification and routing.",
    color: "#7c3aed"
  },
  {
    icon: TrendingUp,
    stat: "3–10x",
    label: "Team Productivity",
    description: "Improved output per person — without adding headcount — through smart automation.",
    color: "#f59e0b"
  },
  {
    icon: DollarSign,
    stat: "$50K–$500K",
    label: "Annual Cost Reduction",
    description: "Reduced operational costs by eliminating manual tasks and fixing process bottlenecks.",
    color: "#7c3aed"
  },
  {
    icon: Users,
    stat: "Higher",
    label: "Conversion Rates",
    description: "Better lead qualification and intelligent follow-up means more deals closed.",
    color: "#f59e0b"
  },
  {
    icon: Settings,
    stat: "Scalable",
    label: "Internal Processes",
    description: "AI-powered systems that grow with your business — not ones that break under pressure.",
    color: "#7c3aed"
  },
  {
    icon: Star,
    stat: "Better",
    label: "Customer Experience",
    description: "Smarter onboarding, faster support, and personalized communication at every touchpoint.",
    color: "#f59e0b"
  }
];

export function Outcomes() {
  return (
    <section className="relative py-24 px-6 bg-[#0a0a1a]/60">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-medium mb-4">
            What AI Should Actually Deliver
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Real Outcomes.
            <span className="gradient-text"> Not Just Tools.</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
            Every engagement is measured against business results — not features built or tools deployed.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((outcome) => (
            <StaggerItem key={outcome.label}>
              <SpotlightCard className="h-full" spotlightColor={`${outcome.color}20`}>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${outcome.color}20` }}
                >
                  <outcome.icon className="w-6 h-6" style={{ color: outcome.color }} />
                </div>
                <div
                  className="text-3xl font-bold mb-1"
                  style={{ color: outcome.color }}
                >
                  {outcome.stat}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{outcome.label}</h3>
                <p className="text-[#a1a1aa] leading-relaxed text-sm">{outcome.description}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
