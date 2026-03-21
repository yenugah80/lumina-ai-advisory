"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SCOREAPP_URL } from "@/lib/config";
import {
  BarChart3, ClipboardList, Lightbulb, ArrowRight, ExternalLink
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Answer a few questions",
    description: "Tell us about your business, your team, and where you are with AI today."
  },
  {
    icon: BarChart3,
    title: "Get your AI Readiness Score",
    description: "Instantly see how your organization scores across strategy, operations, team capability, and data readiness."
  },
  {
    icon: Lightbulb,
    title: "Receive your personalised report",
    description: "Get a tailored breakdown of your biggest AI opportunities and the right next step for your business."
  }
];

export default function AssessmentPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-20 px-6 relative overflow-hidden">

        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-100 opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.5) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-6 border border-[#7c3aed]/20">
              <BarChart3 className="w-4 h-4" />
              Free AI Readiness Assessment
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Find Out Where AI Can
              <br />
              <span className="gradient-text">Transform Your Business</span>
            </h1>

            <p className="text-xl text-[#a1a1aa] max-w-xl mx-auto">
              Our ScoreApp assessment takes 2–3 minutes and gives you a personalised AI readiness report — including your biggest opportunities and the right next step.
            </p>
          </motion.div>

          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid gap-4 mb-12"
          >
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-5 p-5 rounded-2xl bg-[#0a0a1a] border border-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-[#7c3aed]/10 border border-[#7c3aed]/20 flex items-center justify-center shrink-0">
                  <step.icon className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">
                    <span className="text-[#a78bfa] mr-2">{String(i + 1).padStart(2, "0")}.</span>
                    {step.title}
                  </p>
                  <p className="text-[#a1a1aa] text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <a href={SCOREAPP_URL} target="_blank" rel="noopener noreferrer">
              <MagneticButton variant="primary" size="large">
                Start My Free Assessment
                <ExternalLink className="inline-block ml-2 w-5 h-5" />
              </MagneticButton>
            </a>

            <p className="mt-4 text-sm text-[#71717a]">
              Free · 2–3 minutes · Instant personalised report
            </p>
          </motion.div>

        </div>
      </main>
      <Footer />
    </>
  );
}
