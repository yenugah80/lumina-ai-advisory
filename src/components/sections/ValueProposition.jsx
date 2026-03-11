"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  ShieldCheck,
  Compass,
  Handshake,
  ArrowRight
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Vendor-Neutral",
    description: "We have no partnerships with AI vendors. Our recommendations are based solely on what's right for your organization.",
    color: "#7c3aed"
  },
  {
    icon: Compass,
    title: "Clarity First",
    description: "We cut through the AI hype to give you honest, practical guidance you can actually act on.",
    color: "#f59e0b"
  },
  {
    icon: Handshake,
    title: "Your Partner",
    description: "We work alongside your team as trusted advisors, not as outside consultants with hidden agendas.",
    color: "#7c3aed"
  }
];

export function ValueProposition() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10">
        <div
          className="w-full h-full rounded-full animate-pulse-glow"
          style={{
            background: "radial-gradient(circle, rgba(124, 58, 237, 0.5) 0%, transparent 70%)"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
            Why Lumina
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AI Advisory You Can
            <br />
            <span className="gradient-text">Actually Trust</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
            In a market full of vendors selling solutions, we offer something different:
            independent guidance focused entirely on your success.
          </p>
        </ScrollReveal>

        {/* Values grid */}
        <StaggerContainer className="grid md:grid-cols-3 gap-6 mb-12">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <SpotlightCard
                className="h-full text-center"
                spotlightColor={`${value.color}20`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto"
                  style={{ backgroundColor: `${value.color}20` }}
                >
                  <value.icon
                    className="w-7 h-7"
                    style={{ color: value.color }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-[#a1a1aa] leading-relaxed">
                  {value.description}
                </p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <ScrollReveal className="text-center">
          <Link href="/services">
            <MagneticButton variant="secondary" size="large">
              Explore Our Services
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </MagneticButton>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
