"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SCOREAPP_URL } from "@/lib/config";
import { ArrowRight, CheckCircle2, Clock, BarChart3, ExternalLink } from "lucide-react";

const benefits = [
  { icon: Clock, text: "2 minutes to complete" },
  { icon: BarChart3, text: "Instant AI readiness score" },
  { icon: CheckCircle2, text: "Personalized audit recommendations" }
];

export function AssessmentCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden" id="assessment">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              "radial-gradient(ellipse at 0% 50%, rgba(124, 58, 237, 0.15) 0%, transparent 50%)",
              "radial-gradient(ellipse at 100% 50%, rgba(124, 58, 237, 0.15) 0%, transparent 50%)",
              "radial-gradient(ellipse at 0% 50%, rgba(124, 58, 237, 0.15) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Gradient border */}
          <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-[#7c3aed] via-[#f59e0b] to-[#7c3aed] animate-gradient-shift" />

          {/* Content */}
          <div className="relative bg-[#0a0a1a] rounded-3xl p-12 md:p-16">
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[#7c3aed]/20 blur-[100px] rounded-full" />

            <div className="relative z-10 text-center">
              <ScrollReveal>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f59e0b]/10 text-[#fbbf24] text-sm font-medium mb-6">
                  <BarChart3 className="w-4 h-4" />
                  Free AI Readiness Assessment
                </span>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Is Your Business Leaving
                  <br />
                  <span className="gradient-text">AI Revenue on the Table?</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto mb-10">
                  Take our 2-minute AI Readiness Quiz to discover your AI maturity score,
                  identify your biggest opportunities, and find out which Audit is right for you.
                </p>
              </ScrollReveal>

              {/* Benefits */}
              <ScrollReveal delay={0.3}>
                <div className="flex flex-wrap justify-center gap-6 mb-10">
                  {benefits.map((benefit, i) => (
                    <motion.div
                      key={benefit.text}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-2 text-[#a1a1aa]"
                    >
                      <benefit.icon className="w-5 h-5 text-[#7c3aed]" />
                      <span>{benefit.text}</span>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal delay={0.4}>
                <a href={SCOREAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MagneticButton variant="gold" size="large">
                    Take the Free AI Readiness Quiz
                    <ExternalLink className="inline-block ml-2 w-5 h-5" />
                  </MagneticButton>
                </a>
              </ScrollReveal>

              <ScrollReveal delay={0.5}>
                <p className="mt-6 text-sm text-[#a1a1aa]">
                  Free. No commitment. Results in under 2 minutes.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
