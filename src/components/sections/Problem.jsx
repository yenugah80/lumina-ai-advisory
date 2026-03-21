"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { Wrench, Target, Unplug, UserX, BarChart2 } from "lucide-react";

const problems = [
  {
    icon: Wrench,
    title: "Tools Without Strategy",
    description: "Buying AI tools without knowing what problem they solve — and wondering why nothing sticks.",
    stat: "72%",
    statLabel: "of AI projects never reach production"
  },
  {
    icon: Target,
    title: "Wrong Priorities",
    description: "Automating low-value back-office tasks instead of the revenue-generating processes that matter.",
    stat: "80%",
    statLabel: "of AI value sits untouched"
  },
  {
    icon: Unplug,
    title: "Disconnected Systems",
    description: "Tools that don't integrate, data that doesn't flow, and teams stuck manually bridging the gaps.",
    stat: "3.5x",
    statLabel: "more tools than 5 years ago"
  },
  {
    icon: UserX,
    title: "No Real Adoption",
    description: "Expensive systems built and deployed that nobody actually uses because nobody was trained or bought in.",
    stat: "55%",
    statLabel: "of AI tools are abandoned within 6 months"
  },
  {
    icon: BarChart2,
    title: "Unmeasurable ROI",
    description: "No baseline, no metrics, no way to prove AI is working — so leadership kills the budget.",
    stat: "61%",
    statLabel: "of companies can't quantify AI ROI"
  }
];

export function Problem() {
  return (
    <section className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a1a]/70" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-10 blur-3xl rounded-full"
        style={{ background: "radial-gradient(circle, rgba(239,68,68,0.6) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-red-500/10 text-red-400 text-sm font-medium mb-6 border border-red-500/20">
            Why Most AI Projects Fail
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Companies Are Spending on AI.
            <br />
            <span className="text-red-400">Most Are Getting It Wrong.</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
            The problem isn't AI. It's the lack of strategy behind it.
          </p>
        </ScrollReveal>

        {/* 2 + 3 grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {problems.map((problem, i) => (
            <StaggerItem key={i}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative p-6 rounded-2xl bg-[#030014] border border-white/5 hover:border-red-500/30 transition-colors overflow-hidden h-full ${i === 3 ? "md:col-span-1 lg:col-span-1" : ""}`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "radial-gradient(ellipse at top left, rgba(239,68,68,0.06) 0%, transparent 60%)" }} />

                {/* Stat */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500/10 border border-red-500/20">
                    <problem.icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-red-400">{problem.stat}</div>
                    <div className="text-[10px] text-[#71717a] max-w-25 leading-tight">{problem.statLabel}</div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-white font-semibold text-lg mb-2">{problem.title}</h3>
                <p className="text-[#a1a1aa] text-sm leading-relaxed">{problem.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom statement */}
        <ScrollReveal>
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-[#7c3aed]/20 via-[#030014] to-[#f59e0b]/20" />
            <div className="absolute inset-0 border border-white/10 rounded-2xl" />
            <div className="relative z-10 px-8 py-8 text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">
                AI without strategy is just{" "}
                <span className="text-red-400 line-through decoration-2">expensive noise</span>.
              </p>
              <p className="text-xl md:text-2xl font-bold text-white mt-2">
                With the right strategy, it's your{" "}
                <span className="gradient-text">biggest competitive advantage.</span>
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
