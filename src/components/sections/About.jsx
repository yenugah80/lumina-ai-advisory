"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { Quote, Lightbulb, Shield, Target } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Vendor Neutral",
    description: "No partnerships, no kickbacks. Our recommendations serve your interests alone."
  },
  {
    icon: Lightbulb,
    title: "Clarity First",
    description: "We translate complex AI concepts into clear, actionable business language."
  },
  {
    icon: Target,
    title: "Results Driven",
    description: "Every recommendation is tied to measurable business outcomes."
  }
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden" id="about">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(124, 58, 237, 0.5) 1px, transparent 0)`,
            backgroundSize: "40px 40px"
          }}
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Mission */}
          <div>
            <ScrollReveal>
              <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-6">
                Our Mission
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Empowering Organizations to
                <span className="gradient-text"> Harness AI</span> with Clarity
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg text-[#a1a1aa] leading-relaxed mb-6">
                Lumina AI Advisory empowers organizations of every size, from ambitious
                mid-market companies to global enterprises, to harness artificial intelligence
                with clarity, confidence, and strategic purpose.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-lg text-[#a1a1aa] leading-relaxed mb-8">
                As vendor-neutral advisors, we cut through the noise of the AI marketplace
                to deliver executive-level counsel that transforms uncertainty into your
                most powerful competitive advantage.
              </p>
            </ScrollReveal>

            {/* Quote */}
            <ScrollReveal delay={0.4}>
              <div className="relative pl-6 border-l-2 border-[#7c3aed]">
                <Quote className="absolute -left-4 -top-2 w-8 h-8 text-[#7c3aed] bg-[#030014]" />
                <p className="text-white italic text-lg">
                  "We believe every organization deserves access to world-class AI strategy,
                  and we are committed to making that a reality."
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right column - Values */}
          <div>
            <StaggerContainer className="space-y-6">
              {values.map((value, index) => (
                <StaggerItem key={value.title}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                    className="relative p-6 rounded-2xl bg-[#0a0a1a] border border-white/10 overflow-hidden group"
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="relative z-10 flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center flex-shrink-0">
                        <value.icon className="w-6 h-6 text-[#a78bfa]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {value.title}
                        </h3>
                        <p className="text-[#a1a1aa]">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
