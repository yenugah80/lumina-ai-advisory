"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/Navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-[150px] md:text-[200px] font-bold leading-none gradient-text">
              404
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Page Not Found
            </h2>
            <p className="text-[#a1a1aa] mb-8 max-w-md mx-auto">
              The page you're looking for doesn't exist or has been moved.
              Let's get you back on track.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <MagneticButton variant="primary" size="large">
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </MagneticButton>
              </Link>
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-[#7c3aed] text-[#a78bfa] hover:bg-[#7c3aed]/10 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
}
