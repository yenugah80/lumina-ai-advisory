"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SCOREAPP_URL } from "@/lib/config";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Megaphone, GraduationCap, Users, Briefcase, Building2, LineChart, ArrowRight } from "lucide-react";

const clients = [
  {
    icon: Megaphone,
    title: "Digital Marketing & Creative Agencies",
    description: "High-ticket services, thin margins, and huge automation potential. AI can transform lead response, reporting, proposals, and client onboarding.",
    win: "Biggest win: Speed-to-lead + automated reporting",
    color: "#7c3aed"
  },
  {
    icon: GraduationCap,
    title: "Coaches & Consultants",
    description: "High engagement costs and content overwhelm. One recorded interview becomes 30+ content pieces. AI handles follow-up while you focus on delivery.",
    win: "Biggest win: AI content system + automated lead nurturing",
    color: "#f59e0b"
  },
  {
    icon: Users,
    title: "Recruiting & Staffing Agencies",
    description: "High-volume repetitive tasks and manual pipelines. AI can automate candidate sourcing, outreach, qualification, and scheduling.",
    win: "Biggest win: Candidate qualification + outreach automation",
    color: "#7c3aed"
  },
  {
    icon: Briefcase,
    title: "B2B Service Businesses",
    description: "Complex sales cycles and disconnected tools. AI qualifies leads, automates follow-up, and keeps your pipeline moving without extra headcount.",
    win: "Biggest win: AI sales follow-up engine + CRM automation",
    color: "#f59e0b"
  },
  {
    icon: Building2,
    title: "Mid-Market Companies",
    description: "Need enterprise-grade AI strategy but can't afford McKinsey. We deliver board-level thinking at accessible pricing with hands-on execution.",
    win: "Biggest win: Full audit + roadmap + implementation + C-AIO",
    color: "#7c3aed"
  },
  {
    icon: LineChart,
    title: "B2B SaaS & Tech Companies",
    description: "High LTV, complex sales cycles, and disconnected systems. AI enhances lead qualification, demo booking, and customer support at scale.",
    win: "Biggest win: Lead qualification + support automation",
    color: "#f59e0b"
  }
];

export function IdealClients() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
            Who We Work With
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Built for Businesses
            <span className="gradient-text"> With Real Operations</span>
          </h2>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto">
            We focus on companies with high-ticket services and operational workflows where AI creates measurable, near-term impact.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {clients.map((client) => (
            <StaggerItem key={client.title}>
              <div className="h-full p-6 rounded-2xl bg-[#030014] border border-white/10 hover:border-[#7c3aed]/40 transition-all">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${client.color}20` }}
                >
                  <client.icon className="w-6 h-6" style={{ color: client.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{client.title}</h3>
                <p className="text-[#a1a1aa] text-sm leading-relaxed mb-4">{client.description}</p>
                <p className="text-xs font-medium px-3 py-1.5 rounded-lg border inline-block"
                  style={{ color: client.color, borderColor: `${client.color}30`, backgroundColor: `${client.color}10` }}>
                  {client.win}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center">
          <p className="text-[#a1a1aa] mb-6">Not sure if you're a good fit?</p>
          <a href={SCOREAPP_URL} target="_blank" rel="noopener noreferrer">
            <MagneticButton variant="primary" size="large">
              Take the 2-Min AI Readiness Quiz
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </MagneticButton>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
