"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { XCircle } from "lucide-react";

const problems = [
  "Buying tools without a strategy — and wondering why nothing sticks",
  "Automating low-value tasks instead of the ones closest to revenue",
  "Disconnected systems that don't talk to each other",
  "Poor team adoption — nobody actually uses what was built",
  "Unclear ROI — no way to measure if AI is actually working"
];

export function Problem() {
  return (
    <section className="relative py-24 px-6 bg-[#0a0a1a]/60">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-red-500/10 text-red-400 text-sm font-medium mb-4">
            Why Most AI Projects Fail
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Companies Are Experimenting With AI.
            <br />
            <span className="gradient-text">Most Are Getting It Wrong.</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
            Businesses are spending money on AI tools but struggling to generate real business value. Here's why:
          </p>
        </ScrollReveal>

        <StaggerContainer className="space-y-4 mb-12">
          {problems.map((problem, i) => (
            <StaggerItem key={i}>
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#030014] border border-red-500/10 hover:border-red-500/20 transition-colors">
                <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-[#e4e4e7]">{problem}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center">
          <p className="text-xl md:text-2xl font-semibold text-white">
            AI should not be experimentation.
            <span className="gradient-text"> It should be a competitive advantage.</span>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
