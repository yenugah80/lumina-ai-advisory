"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  Lightbulb,
  Target,
  Compass,
  Shield,
  TrendingUp,
  Users,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Lightbulb,
    title: "AI Strategy & Roadmap",
    slug: "ai-strategy",
    description: "We assess your organization's AI readiness, identify high-impact opportunities, and create a prioritized roadmap with clear milestones, timelines, and success metrics tailored to your business goals.",
    color: "#7c3aed"
  },
  {
    icon: Target,
    title: "Vendor & Technology Evaluation",
    slug: "vendor-evaluation",
    description: "We conduct thorough, unbiased assessments of AI platforms, tools, and vendors. From LLMs to automation software, we help you compare options and select solutions that fit your technical requirements and budget.",
    color: "#f59e0b"
  },
  {
    icon: Compass,
    title: "Implementation & Integration Support",
    slug: "implementation-support",
    description: "We guide your team through AI deployment, from pilot programs to full-scale rollouts. This includes integration planning, data readiness assessments, and coordination with your internal teams and external vendors.",
    color: "#7c3aed"
  },
  {
    icon: Shield,
    title: "AI Governance & Risk Management",
    slug: "ai-governance",
    description: "We help you build policies and frameworks for responsible AI use, covering data privacy, bias mitigation, regulatory compliance, and ethical considerations to protect your organization and stakeholders.",
    color: "#f59e0b"
  },
  {
    icon: TrendingUp,
    title: "ROI Analysis & Performance Tracking",
    slug: "roi-optimization",
    description: "We establish KPIs, build measurement frameworks, and conduct ongoing assessments to track AI performance, demonstrate value to leadership, and identify opportunities for optimization.",
    color: "#7c3aed"
  },
  {
    icon: Users,
    title: "Executive & Board Advisory",
    slug: "executive-advisory",
    description: "We provide C-suite and board-level counsel on AI strategy, helping leadership teams understand AI opportunities and risks, communicate with stakeholders, and make informed investment decisions.",
    color: "#f59e0b"
  }
];

export function Services() {
  return (
    <section className="relative py-32 overflow-hidden" id="services">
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
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            End-to-End AI Advisory
            <br />
            <span className="gradient-text">From Vision to Value</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-3xl mx-auto">
            We guide mid-market and enterprise organizations through every stage of AI adoption.
            From initial strategy and vendor selection to implementation, governance, and ongoing optimization,
            we provide vendor-neutral counsel you can trust.
          </p>
        </ScrollReveal>

        {/* Services grid */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <StaggerItem key={service.title}>
              <Link href={`/services/${service.slug}`} className="block h-full">
                <SpotlightCard
                  className="h-full group cursor-pointer"
                  spotlightColor={`${service.color}20`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    <service.icon
                      className="w-6 h-6"
                      style={{ color: service.color }}
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#a78bfa] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#a1a1aa] leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center text-sm font-medium text-[#a78bfa] opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </SpotlightCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
