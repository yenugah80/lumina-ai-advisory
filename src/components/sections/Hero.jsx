"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GradientOrbs } from "@/components/animations/GradientOrbs";
import { TypeWriter } from "@/components/animations/TypeWriter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";

const headlines = [
  "AI Strategy & Implementation for Businesses That Want Real Results",
  "Discover Where AI Can Save Your Business $100K+ in 90 Days",
  "Stop Experimenting With AI. Start Using It to Grow Your Business."
];

export function Hero() {
  const router = useRouter();
  const [activeHeadline] = useState(0);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <GradientOrbs />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(124, 58, 237, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(124, 58, 237, 0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={staggerItem} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-[#a78bfa]">
            <Sparkles className="w-4 h-4" />
            AI Strategy + Implementation Partner
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={staggerItem}
          className="text-5xl md:text-7xl font-bold leading-tight mb-4"
        >
          <span className="text-white">Illuminate the Path to</span>
          <br />
          <span className="gradient-text">
            <TypeWriter
              words={["Real Results", "Revenue Growth", "AI Clarity", "Competitive Edge"]}
              typingSpeed={80}
              deletingSpeed={40}
              pauseDuration={2500}
            />
          </span>
        </motion.h1>

        {/* Provocation line */}
        <motion.p
          variants={staggerItem}
          className="text-2xl md:text-3xl font-semibold text-white/80 mb-4"
        >
          Buried in AI tools. Starving for strategy.
        </motion.p>

        {/* Subheadline */}
        <motion.p
          variants={staggerItem}
          className="text-lg md:text-xl text-[#a1a1aa] max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          We help companies identify, prioritize, and implement the AI systems
          that actually improve{" "}
          <span className="text-white font-medium">revenue, efficiency, and operations</span>
          {" "}— not just add more tools to the pile.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <MagneticButton
            variant="primary"
            size="large"
            onClick={() => router.push("/assessment")}
          >
            Get Your AI Opportunity Audit
            <ArrowRight className="inline-block ml-2 w-5 h-5" />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            size="large"
            onClick={() => router.push("/assessment")}
          >
            Take the 2-Min AI Readiness Quiz
          </MagneticButton>
        </motion.div>

        {/* Social proof bar */}
        <motion.div
          variants={staggerItem}
          className="pt-8 border-t border-white/10"
        >
          <p className="text-sm text-[#a1a1aa] mb-6">Trusted by forward-thinking organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {["Digital Agencies", "Coaches & Consultants", "B2B SaaS", "Mid-Market Companies", "Recruiting Firms"].map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 + i * 0.1 }}
                className="text-base font-medium text-white/60"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
