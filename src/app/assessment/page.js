"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { BarChart3 } from "lucide-react";
import AuditForm from "@/components/audit/AuditForm";

export default function AssessmentPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-20 px-6 relative overflow-hidden">

        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-175 h-100 opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.5) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-sm font-medium mb-6 border border-[#7c3aed]/20">
              <BarChart3 className="w-4 h-4" />
              Free AI Workflow Audit
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Find Out Where AI Can
              <br />
              <span className="gradient-text">Transform Your Business</span>
            </h1>

            <p className="text-xl text-[#a1a1aa] max-w-xl mx-auto">
              Answer 5 quick steps about your business and workflows. Get a personalised AI readiness report with your biggest opportunities and recommended first move.
            </p>
          </motion.div>

          {/* Embedded audit form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AuditForm />
          </motion.div>

        </div>
      </main>
      <Footer />
    </>
  );
}
