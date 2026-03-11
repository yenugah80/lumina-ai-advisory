"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden" id="testimonials">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a1a]/50" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-[#f59e0b]/10 text-[#fbbf24] text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Built on Trust &
            <br />
            <span className="gradient-text">Proven Expertise</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Vendor Neutral",
                description: "No hidden agendas. We recommend what's best for your business, not what earns us commission."
              },
              {
                title: "Executive-Level Counsel",
                description: "Strategic guidance that speaks the language of boardrooms and C-suites."
              },
              {
                title: "Actionable Results",
                description: "Clear roadmaps and practical recommendations you can implement immediately."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[#0a0a1a] border border-white/10 text-center"
              >
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-[#a1a1aa] text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4} className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/20">
            <Quote className="w-5 h-5 text-[#a78bfa]" />
            <span className="text-[#a1a1aa]">
              Client testimonials coming soon as we grow our portfolio
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
