"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What makes Lumina different from other AI consultants?",
    answer: "We are 100% vendor-neutral. Unlike many consultants who have partnerships or receive commissions from AI vendors, we have no financial ties to any technology provider. Our recommendations are based solely on what's best for your business."
  },
  {
    question: "Do you work with mid-market companies or only enterprises?",
    answer: "We work with organizations of all sizes. Our engagement models are designed to scale, whether you're a 100-person mid-market company or a Fortune 500 enterprise. We believe every organization deserves access to world-class AI strategy."
  },
  {
    question: "How long does a typical engagement take?",
    answer: "It depends on the scope. An AI readiness assessment typically takes 2-3 weeks. A full strategy development engagement usually spans 6-8 weeks. Implementation guidance can be ongoing, tailored to your project timelines."
  },
  {
    question: "Do you help with implementation or just strategy?",
    answer: "We provide strategic guidance throughout implementation, including vendor selection, project planning, and change management. However, we don't do hands-on technical implementation. We can recommend trusted implementation partners if needed."
  },
  {
    question: "What industries do you specialize in?",
    answer: "We have experience across 15+ industries including financial services, healthcare, manufacturing, retail, and technology. While AI principles are universal, we tailor our approach to the specific challenges and regulations of your industry."
  },
  {
    question: "How do you measure success?",
    answer: "We work with you to define clear KPIs at the start of every engagement. Success metrics might include ROI targets, efficiency improvements, capability development, or risk reduction. We focus on measurable business outcomes, not just AI adoption."
  },
  {
    question: "What if we already have an AI strategy but it's not working?",
    answer: "Many clients come to us in exactly this situation. We offer strategy audits to identify gaps, misalignments, or execution issues in existing AI initiatives. Sometimes a fresh, independent perspective is all you need to get back on track."
  },
  {
    question: "How do we get started?",
    answer: "Start with our free AI readiness assessment to understand your current position. Then schedule a consultation to discuss your specific needs. There's no obligation, and you'll walk away with valuable insights regardless."
  }
];

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left"
      >
        <span className="text-lg font-medium text-white pr-8">{faq.question}</span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#7c3aed]/10 flex items-center justify-center">
          {isOpen ? (
            <Minus className="w-4 h-4 text-[#a78bfa]" />
          ) : (
            <Plus className="w-4 h-4 text-[#a78bfa]" />
          )}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#a1a1aa] leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative py-32 overflow-hidden" id="faq">
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked
            <br />
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-[#a1a1aa]">
            Everything you need to know about working with Lumina AI Advisory.
          </p>
        </ScrollReveal>

        <div className="bg-[#0a0a1a] rounded-2xl border border-white/10 p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
