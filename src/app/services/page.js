"use client";

import { Navigation } from "@/components/sections/Navigation";
import { Services } from "@/components/sections/Services";
import { Footer } from "@/components/sections/Footer";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import Link from "next/link";
import { Check, Sparkles, Target, Rocket } from "lucide-react";

const serviceTiers = [
  {
    name: "Illuminate",
    icon: Sparkles,
    tagline: "Clarity for Your AI Journey",
    description: "Ideal for organizations beginning to explore AI. We assess where you stand today and help you see the opportunities ahead with clarity.",
    features: [
      "Comprehensive AI Readiness Assessment",
      "Use Case Identification Workshop",
      "Technology Landscape Overview",
      "Executive Summary & Recommendations",
      "30-Day Quick-Start Action Plan",
      "Two 90-Minute Strategy Sessions"
    ],
    color: "#a78bfa",
    popular: false
  },
  {
    name: "Align",
    icon: Target,
    tagline: "Your Strategic AI Roadmap",
    description: "For organizations ready to build a comprehensive AI strategy. We work closely with your leadership to create a roadmap that fits your goals and culture.",
    features: [
      "Everything in Illuminate, plus:",
      "Full AI Strategy Development",
      "Vendor & Platform Evaluation",
      "Business Case & ROI Modeling",
      "90-Day Implementation Roadmap",
      "Monthly Strategy & Check-in Sessions",
      "Stakeholder Alignment Workshops",
      "Governance Framework Guidance"
    ],
    color: "#7c3aed",
    popular: true
  },
  {
    name: "Guide",
    icon: Rocket,
    tagline: "Your Trusted AI Partner",
    description: "For organizations executing significant AI initiatives. We serve as an extension of your team, providing hands-on support through every phase.",
    features: [
      "Everything in Align, plus:",
      "Ongoing Advisory & Support",
      "Vendor Selection & Contract Negotiation",
      "Implementation Project Oversight",
      "Change Management & Training Support",
      "Board & Executive Reporting",
      "Quarterly Business Reviews",
      "Priority Access to Senior Advisors"
    ],
    color: "#f59e0b",
    popular: false
  }
];

const comparisonFeatures = [
  { feature: "AI Readiness Assessment", illuminate: true, align: true, guide: true },
  { feature: "Use Case & Opportunity Analysis", illuminate: true, align: true, guide: true },
  { feature: "Strategy Sessions", illuminate: "2 Sessions", align: "Monthly", guide: "Ongoing" },
  { feature: "Implementation Roadmap", illuminate: "30-Day", align: "90-Day", guide: "Full Lifecycle" },
  { feature: "Vendor & Platform Evaluation", illuminate: "Overview", align: "Full Analysis", guide: "Full Analysis" },
  { feature: "Business Case & ROI Modeling", illuminate: false, align: true, guide: true },
  { feature: "Vendor Contract Negotiation", illuminate: false, align: false, guide: true },
  { feature: "Implementation Oversight", illuminate: false, align: false, guide: true },
  { feature: "Governance Framework", illuminate: false, align: "Guidance", guide: "Full Support" },
  { feature: "Change Management Support", illuminate: false, align: false, guide: true },
  { feature: "Board & Executive Reporting", illuminate: false, align: false, guide: true },
  { feature: "Dedicated Senior Advisor", illuminate: false, align: true, guide: "Priority Access" }
];

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <Services />

        {/* Service Tiers */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-20">
            <div
              className="w-full h-full rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, transparent 70%)"
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <ScrollReveal className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
                Engagement Options
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Flexible Partnerships
                <span className="gradient-text"> That Scale With You</span>
              </h2>
              <p className="text-xl text-[#a1a1aa] max-w-3xl mx-auto">
                Whether you need a focused assessment, a comprehensive strategy, or ongoing hands-on support,
                we have an engagement model designed for your stage of AI maturity.
              </p>
            </ScrollReveal>

            <StaggerContainer className="grid md:grid-cols-3 gap-8">
              {serviceTiers.map((tier) => (
                <StaggerItem key={tier.name}>
                  <SpotlightCard
                    className={`h-full relative ${tier.popular ? 'border-[#7c3aed] ring-2 ring-[#7c3aed]/20' : ''}`}
                    spotlightColor={`${tier.color}20`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1 rounded-full bg-[#7c3aed] text-white text-sm font-medium">
                          Most Chosen
                        </span>
                      </div>
                    )}

                    <div className="pt-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                        style={{ backgroundColor: `${tier.color}20` }}
                      >
                        <tier.icon className="w-7 h-7" style={{ color: tier.color }} />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                      <p className="text-[#a78bfa] font-medium mb-4">{tier.tagline}</p>
                      <p className="text-[#a1a1aa] mb-6">{tier.description}</p>

                      <div className="border-t border-white/10 pt-6 mb-6">
                        <ul className="space-y-3">
                          {tier.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-[#7c3aed] mt-0.5 flex-shrink-0" />
                              <span className="text-[#e4e4e7]">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link href="/contact">
                        <MagneticButton
                          className={`w-full py-3 rounded-xl font-semibold transition-all ${
                            tier.popular
                              ? 'bg-[#7c3aed] text-white hover:bg-[#6d28d9]'
                              : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                          }`}
                        >
                          Let's Talk
                        </MagneticButton>
                      </Link>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                What's Included
              </h2>
              <p className="text-[#a1a1aa]">
                A closer look at what each engagement offers.
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-4 px-4 text-[#a1a1aa] font-medium">Feature</th>
                      <th className="text-center py-4 px-4 text-[#a78bfa] font-semibold">Illuminate</th>
                      <th className="text-center py-4 px-4 text-[#7c3aed] font-semibold">Align</th>
                      <th className="text-center py-4 px-4 text-[#f59e0b] font-semibold">Guide</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((row, index) => (
                      <tr key={row.feature} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 px-4 text-white">{row.feature}</td>
                        <td className="py-4 px-4 text-center">
                          {typeof row.illuminate === 'boolean' ? (
                            row.illuminate ? (
                              <Check className="w-5 h-5 text-[#7c3aed] mx-auto" />
                            ) : (
                              <span className="text-[#71717a]">-</span>
                            )
                          ) : (
                            <span className="text-[#a78bfa]">{row.illuminate}</span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {typeof row.align === 'boolean' ? (
                            row.align ? (
                              <Check className="w-5 h-5 text-[#7c3aed] mx-auto" />
                            ) : (
                              <span className="text-[#71717a]">-</span>
                            )
                          ) : (
                            <span className="text-[#a78bfa]">{row.align}</span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {typeof row.guide === 'boolean' ? (
                            row.guide ? (
                              <Check className="w-5 h-5 text-[#7c3aed] mx-auto" />
                            ) : (
                              <span className="text-[#71717a]">-</span>
                            )
                          ) : (
                            <span className="text-[#f59e0b]">{row.guide}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* How We Work */}
        <section className="py-20 px-6 bg-[#0a0a1a]/50">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Our Approach
              </h2>
              <p className="text-lg text-[#a1a1aa]">
                A collaborative process designed to support you at every stage of your AI journey.
              </p>
            </ScrollReveal>

            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  description: "We begin by listening and learning about your business objectives, current capabilities, and where you'd like to go with AI."
                },
                {
                  step: "02",
                  title: "Strategy",
                  description: "Together, we develop a tailored AI roadmap that reflects your goals and sets you up for meaningful, measurable outcomes."
                },
                {
                  step: "03",
                  title: "Execution",
                  description: "We support you through vendor selection, implementation planning, and change management to help ensure a smooth adoption."
                },
                {
                  step: "04",
                  title: "Optimization",
                  description: "As you grow, we help you measure results, refine processes, and thoughtfully scale AI capabilities across your organization."
                }
              ].map((item) => (
                <ScrollReveal key={item.step}>
                  <div className="flex gap-6 p-6 rounded-2xl bg-[#0a0a1a] border border-white/10 hover:border-[#7c3aed]/50 transition-colors">
                    <span className="text-4xl font-bold gradient-text">{item.step}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-[#a1a1aa]">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-30"
              style={{
                background: "radial-gradient(ellipse, rgba(124, 58, 237, 0.3) 0%, rgba(245, 158, 11, 0.1) 50%, transparent 70%)"
              }}
            />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Let's Explore
                <span className="gradient-text"> What's Possible</span>
              </h2>
              <p className="text-xl text-[#a1a1aa] mb-10 max-w-2xl mx-auto">
                We'd love to learn about your organization and discuss how we might help. No pressure, just a conversation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <MagneticButton className="px-8 py-4 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-colors">
                    Start a Conversation
                  </MagneticButton>
                </Link>
                <Link href="/assessment">
                  <MagneticButton className="px-8 py-4 rounded-xl bg-white/5 text-white font-semibold border border-white/10 hover:bg-white/10 transition-colors">
                    Try Our Free Assessment
                  </MagneticButton>
                </Link>
              </div>

              <p className="mt-8 text-[#71717a]">
                We're happy to discuss custom arrangements that fit your needs.
              </p>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
