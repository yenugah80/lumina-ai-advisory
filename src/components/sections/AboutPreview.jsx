"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Quote, ArrowRight, Shield, Lightbulb, Target } from "lucide-react";

const values = [
  { icon: Shield, label: "Vendor Neutral" },
  { icon: Lightbulb, label: "Clarity First" },
  { icon: Target, label: "Results Driven" }
];

export function AboutPreview() {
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

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-6">
            Our Mission
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Empowering Organizations to
            <br />
            <span className="gradient-text">Harness AI with Clarity</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-xl text-[#a1a1aa] leading-relaxed mb-8 max-w-3xl mx-auto">
            Lumina AI Advisory empowers organizations of every size to harness artificial intelligence
            with clarity, confidence, and strategic purpose. As vendor-neutral advisors, we cut through
            the noise to deliver executive-level counsel that transforms uncertainty into competitive advantage.
          </p>
        </ScrollReveal>

        {/* Quote */}
        <ScrollReveal delay={0.3}>
          <div className="relative max-w-2xl mx-auto mb-12 p-8 rounded-2xl bg-[#0a0a1a] border border-white/10">
            <Quote className="absolute -top-4 left-8 w-8 h-8 text-[#7c3aed] bg-[#030014]" />
            <p className="text-white italic text-lg">
              "We believe every organization deserves access to world-class AI strategy,
              and we are committed to making that a reality."
            </p>
          </div>
        </ScrollReveal>

        {/* Values */}
        <ScrollReveal delay={0.4}>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {values.map((value, index) => (
              <motion.div
                key={value.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0a1a] border border-white/10"
              >
                <value.icon className="w-5 h-5 text-[#a78bfa]" />
                <span className="text-white font-medium">{value.label}</span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal delay={0.5}>
          <Link href="/about">
            <MagneticButton variant="secondary" size="large">
              Learn More About Us
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </MagneticButton>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
