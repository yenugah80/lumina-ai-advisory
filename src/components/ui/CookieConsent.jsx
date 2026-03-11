"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Show banner after a short delay
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
    // Here you would enable analytics, etc.
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
    // Here you would disable non-essential cookies
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#0a0a1a] border border-white/10 rounded-2xl p-6 shadow-2xl shadow-black/50">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center">
                    <Cookie className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    We value your privacy
                  </h3>
                  <p className="text-sm text-[#a1a1aa]">
                    We use cookies to enhance your browsing experience, analyze site traffic,
                    and personalize content. By clicking "Accept", you consent to our use of cookies.{" "}
                    <a href="/privacy" className="text-[#a78bfa] hover:underline">
                      Learn more
                    </a>
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <button
                    onClick={handleDecline}
                    className="flex-1 md:flex-initial px-4 py-2 rounded-lg text-sm font-medium text-[#a1a1aa] hover:text-white border border-white/10 hover:border-white/20 transition-all"
                  >
                    Decline
                  </button>
                  <button
                    onClick={handleAccept}
                    className="flex-1 md:flex-initial px-4 py-2 rounded-lg text-sm font-medium bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-all"
                  >
                    Accept
                  </button>
                </div>

                <button
                  onClick={handleDecline}
                  className="absolute top-4 right-4 md:hidden p-1 text-[#a1a1aa] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
