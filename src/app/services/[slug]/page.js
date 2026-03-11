"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  Lightbulb,
  Target,
  Compass,
  Shield,
  TrendingUp,
  Users,
  ArrowLeft,
  Check,
  ArrowRight
} from "lucide-react";

const servicesData = {
  "ai-strategy": {
    icon: Lightbulb,
    title: "AI Strategy & Roadmap",
    tagline: "From uncertainty to clarity",
    color: "#7c3aed",
    description: "We help organizations move from AI uncertainty to a clear, actionable strategy. Our approach combines deep industry knowledge with practical implementation experience to create roadmaps that deliver real business value.",
    whatWeDeliver: [
      "Comprehensive assessment of your current AI maturity and capabilities",
      "Identification of high-impact AI opportunities aligned with business goals",
      "Prioritized roadmap with clear milestones, timelines, and success metrics",
      "Resource planning and budget recommendations",
      "Risk assessment and mitigation strategies",
      "Executive presentation materials for stakeholder alignment"
    ],
    whoItsFor: "Organizations looking to develop or refine their AI strategy, whether starting from scratch or optimizing existing initiatives.",
    approach: [
      {
        title: "Discovery",
        description: "We conduct stakeholder interviews, review existing systems, and assess your organization's AI readiness across people, processes, and technology."
      },
      {
        title: "Opportunity Mapping",
        description: "We identify and evaluate AI use cases based on business impact, feasibility, and alignment with your strategic objectives."
      },
      {
        title: "Roadmap Development",
        description: "We create a phased implementation plan with clear priorities, dependencies, and success criteria."
      },
      {
        title: "Alignment & Handoff",
        description: "We present findings to leadership and ensure your team has everything needed to move forward confidently."
      }
    ]
  },
  "vendor-evaluation": {
    icon: Target,
    title: "Vendor & Technology Evaluation",
    tagline: "Unbiased guidance for better decisions",
    color: "#f59e0b",
    description: "Choosing the right AI technology is critical. We provide thorough, vendor-neutral evaluations to help you invest in solutions that genuinely fit your needs, not just the ones with the best marketing.",
    whatWeDeliver: [
      "Detailed requirements gathering and prioritization",
      "Comprehensive vendor landscape analysis",
      "Side-by-side comparison of relevant solutions",
      "Technical architecture review and compatibility assessment",
      "Total cost of ownership analysis",
      "Vendor shortlist with recommendation rationale"
    ],
    whoItsFor: "Organizations evaluating AI platforms, tools, or vendors and wanting an objective perspective before making significant investments.",
    approach: [
      {
        title: "Requirements Definition",
        description: "We work with your team to document functional, technical, and business requirements that will drive the evaluation."
      },
      {
        title: "Market Scan",
        description: "We identify and research relevant vendors across the landscape, from established players to emerging solutions."
      },
      {
        title: "Structured Evaluation",
        description: "We assess each option against your requirements using a consistent, transparent methodology."
      },
      {
        title: "Recommendation",
        description: "We present our findings with clear recommendations and supporting rationale for your decision."
      }
    ]
  },
  "implementation-support": {
    icon: Compass,
    title: "Implementation & Integration Support",
    tagline: "Guidance through every phase",
    color: "#7c3aed",
    description: "Successful AI implementation requires more than good technology. We guide your team through the complexities of deployment, helping ensure your AI initiatives deliver the outcomes you expect.",
    whatWeDeliver: [
      "Implementation planning and project oversight",
      "Data readiness assessment and preparation guidance",
      "Integration architecture and technical guidance",
      "Pilot program design and evaluation",
      "Vendor coordination and management support",
      "Go-live planning and rollout support"
    ],
    whoItsFor: "Organizations deploying AI solutions who want experienced guidance to navigate implementation challenges and reduce risk.",
    approach: [
      {
        title: "Planning",
        description: "We develop detailed implementation plans covering technical, operational, and organizational considerations."
      },
      {
        title: "Pilot Design",
        description: "We help design and scope pilot programs that provide meaningful learning while managing risk."
      },
      {
        title: "Execution Support",
        description: "We provide ongoing guidance during implementation, helping resolve issues and keep projects on track."
      },
      {
        title: "Scale & Optimize",
        description: "We support the transition from pilot to production and help optimize for broader organizational adoption."
      }
    ]
  },
  "ai-governance": {
    icon: Shield,
    title: "AI Governance & Risk Management",
    tagline: "Responsible AI, built on trust",
    color: "#f59e0b",
    description: "As AI becomes more embedded in business operations, governance and risk management become essential. We help you build frameworks that enable innovation while protecting your organization and stakeholders.",
    whatWeDeliver: [
      "AI governance framework development",
      "Policy templates and documentation",
      "Risk assessment and mitigation planning",
      "Compliance gap analysis and remediation guidance",
      "Ethics guidelines and review processes",
      "Training and awareness program design"
    ],
    whoItsFor: "Organizations seeking to establish or strengthen their AI governance practices, particularly those in regulated industries or handling sensitive data.",
    approach: [
      {
        title: "Assessment",
        description: "We evaluate your current governance practices, identify gaps, and understand your regulatory and ethical requirements."
      },
      {
        title: "Framework Design",
        description: "We develop governance frameworks tailored to your organization's size, industry, and risk profile."
      },
      {
        title: "Policy Development",
        description: "We create practical policies and procedures that can be implemented across your organization."
      },
      {
        title: "Enablement",
        description: "We help train your team and establish the processes needed to maintain effective governance over time."
      }
    ]
  },
  "roi-optimization": {
    icon: TrendingUp,
    title: "ROI Analysis & Performance Tracking",
    tagline: "Measure what matters",
    color: "#7c3aed",
    description: "AI investments require clear accountability. We help you establish measurement frameworks that demonstrate value, identify optimization opportunities, and build the case for continued investment.",
    whatWeDeliver: [
      "KPI framework development aligned with business objectives",
      "Baseline measurement and benchmarking",
      "Performance dashboards and reporting templates",
      "ROI modeling and business case development",
      "Ongoing performance assessment and recommendations",
      "Executive reporting and communication support"
    ],
    whoItsFor: "Organizations looking to quantify AI value, justify investments to leadership, or optimize existing AI initiatives for better returns.",
    approach: [
      {
        title: "Baseline",
        description: "We establish clear baselines and define the metrics that matter most for measuring AI success in your context."
      },
      {
        title: "Framework",
        description: "We develop measurement frameworks and reporting structures that provide meaningful, actionable insights."
      },
      {
        title: "Analysis",
        description: "We conduct ongoing analysis to track performance, identify trends, and surface optimization opportunities."
      },
      {
        title: "Communication",
        description: "We help you communicate AI value to stakeholders in terms that resonate with different audiences."
      }
    ]
  },
  "executive-advisory": {
    icon: Users,
    title: "Executive & Board Advisory",
    tagline: "Strategic counsel for leadership",
    color: "#f59e0b",
    description: "AI decisions often reach the board room. We provide C-suite and board-level counsel to help leadership teams navigate AI opportunities and risks with confidence.",
    whatWeDeliver: [
      "Executive education and AI literacy programs",
      "Board presentation preparation and support",
      "Strategic AI opportunity and risk briefings",
      "Investment decision support and analysis",
      "Competitive landscape and market intelligence",
      "Ongoing advisory access for strategic questions"
    ],
    whoItsFor: "C-suite executives, board members, and senior leaders seeking trusted counsel on AI strategy and investment decisions.",
    approach: [
      {
        title: "Education",
        description: "We help leadership teams build AI literacy and understand the landscape without the hype or jargon."
      },
      {
        title: "Briefing",
        description: "We provide tailored briefings on opportunities, risks, and strategic considerations relevant to your organization."
      },
      {
        title: "Counsel",
        description: "We serve as a trusted advisor for strategic AI questions, investment decisions, and organizational considerations."
      },
      {
        title: "Communication",
        description: "We help you communicate AI strategy effectively to boards, investors, and other key stakeholders."
      }
    ]
  }
};

const servicesList = [
  { slug: "ai-strategy", title: "AI Strategy & Roadmap" },
  { slug: "vendor-evaluation", title: "Vendor & Technology Evaluation" },
  { slug: "implementation-support", title: "Implementation & Integration Support" },
  { slug: "ai-governance", title: "AI Governance & Risk Management" },
  { slug: "roi-optimization", title: "ROI Analysis & Performance Tracking" },
  { slug: "executive-advisory", title: "Executive & Board Advisory" }
];

export default function ServiceDetailPage() {
  const params = useParams();
  const service = servicesData[params.slug];

  if (!service) {
    notFound();
  }

  const currentIndex = servicesList.findIndex(s => s.slug === params.slug);
  const nextService = servicesList[(currentIndex + 1) % servicesList.length];

  return (
    <>
      <Navigation />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-20">
            <div
              className="w-full h-full rounded-full blur-3xl"
              style={{
                background: `radial-gradient(circle, ${service.color}40 0%, transparent 70%)`
              }}
            />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <ScrollReveal>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[#a1a1aa] hover:text-white transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Services
              </Link>

              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ backgroundColor: `${service.color}20` }}
              >
                <service.icon className="w-8 h-8" style={{ color: service.color }} />
              </div>

              <p className="text-[#a78bfa] font-medium mb-2">{service.tagline}</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {service.title}
              </h1>
              <p className="text-xl text-[#a1a1aa] leading-relaxed">
                {service.description}
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* What We Deliver */}
        <section className="py-16 px-6 bg-[#0a0a1a]/50">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                What We Deliver
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {service.whatWeDeliver.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#7c3aed] mt-1 flex-shrink-0" />
                    <span className="text-[#e4e4e7]">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Who It's For */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <SpotlightCard spotlightColor={`${service.color}20`}>
                <h2 className="text-xl font-bold text-white mb-4">Who This Is For</h2>
                <p className="text-[#a1a1aa] text-lg leading-relaxed">
                  {service.whoItsFor}
                </p>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-16 px-6 bg-[#0a0a1a]/50">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                Our Approach
              </h2>
            </ScrollReveal>
            <div className="space-y-6">
              {service.approach.map((step, index) => (
                <ScrollReveal key={index}>
                  <div className="flex gap-6 p-6 rounded-2xl bg-[#030014] border border-white/10">
                    <span
                      className="text-3xl font-bold"
                      style={{ color: service.color }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-[#a1a1aa]">{step.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Interested in {service.title}?
              </h2>
              <p className="text-xl text-[#a1a1aa] mb-10">
                We'd love to learn more about your needs and discuss how we can help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <MagneticButton className="px-8 py-4 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors">
                    Start a Conversation
                  </MagneticButton>
                </Link>
                <Link href={`/services/${nextService.slug}`}>
                  <MagneticButton className="px-8 py-4 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors">
                    Next: {nextService.title}
                    <ArrowRight className="inline-block ml-2 w-5 h-5" />
                  </MagneticButton>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
