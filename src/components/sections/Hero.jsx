"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { GradientOrbs } from "@/components/animations/GradientOrbs";
import { TypeWriter } from "@/components/animations/TypeWriter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const router = useRouter();

  const typewriterWords = [
    "Clarity",
    "Strategy",
    "Confidence",
    "Advantage"
  ];

  const handleAssessmentClick = () => {
    router.push("/assessment");
  };

  const handleServicesClick = () => {
    router.push("/services");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient orbs */}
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

      {/* Content */}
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
            Vendor-Neutral AI Advisory
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={staggerItem}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-white">Illuminate the Path</span>
          <br />
          <span className="text-white">to AI </span>
          <TypeWriter
            words={typewriterWords}
            typingSpeed={80}
            deletingSpeed={40}
            pauseDuration={2500}
          />
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={staggerItem}
          className="text-xl md:text-2xl text-[#a1a1aa] max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          We help organizations of all sizes make smarter AI decisions, faster.
          <span className="text-white"> Vendor-neutral, strategic counsel </span>
          that turns AI complexity into competitive clarity.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <MagneticButton
            variant="primary"
            size="large"
            onClick={handleAssessmentClick}
          >
            Start Your AI Assessment
            <ArrowRight className="inline-block ml-2 w-5 h-5" />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            size="large"
            onClick={handleServicesClick}
          >
            Explore Our Services
          </MagneticButton>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          variants={staggerItem}
          className="mt-16 pt-16 border-t border-white/10"
        >
          <p className="text-sm text-[#a1a1aa] mb-6">Trusted by forward-thinking organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {["Enterprise", "Mid-Market", "Innovation Leaders", "Boards & Investors"].map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 + i * 0.1 }}
                className="text-lg font-medium text-white/60"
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
