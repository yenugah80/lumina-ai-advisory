"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";

export function Newsletter({ variant = "inline" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setErrorMessage("Please enter your email");
      setStatus("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email");
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Here you would send to your email service
      // await fetch("/api/newsletter", {
      //   method: "POST",
      //   body: JSON.stringify({ email })
      // });

      console.log("Newsletter signup:", email);
      setStatus("success");
      setEmail("");
    } catch (error) {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 text-green-400"
      >
        <CheckCircle className="w-5 h-5" />
        <span>Thanks! Check your inbox to confirm.</span>
      </motion.div>
    );
  }

  if (variant === "inline") {
    return (
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setStatus("idle");
            }}
            placeholder="Enter your email"
            className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#7c3aed] transition-colors ${
              status === "error" ? "border-red-500" : "border-white/10"
            }`}
          />
          {status === "error" && (
            <p className="absolute -bottom-6 left-0 text-xs text-red-500">
              {errorMessage}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-medium hover:bg-[#6d28d9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {status === "loading" ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Subscribe
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    );
  }

  // Card variant
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#7c3aed]/10 to-[#f59e0b]/10 border border-white/10">
      <h3 className="text-xl font-semibold text-white mb-2">
        Stay in the loop
      </h3>
      <p className="text-[#a1a1aa] text-sm mb-4">
        Get weekly AI insights delivered to your inbox. No spam, just value.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("idle");
          }}
          placeholder="your@email.com"
          className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#7c3aed] transition-colors ${
            status === "error" ? "border-red-500" : "border-white/10"
          }`}
        />
        {status === "error" && (
          <p className="text-xs text-red-500">{errorMessage}</p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-medium hover:bg-[#6d28d9] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {status === "loading" ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Subscribe
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
