"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Sparkles, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";

const footerLinks = {
  services: [
    { name: "AI Strategy", href: "/services" },
    { name: "Vendor Evaluation", href: "/services" },
    { name: "Implementation", href: "/services" },
    { name: "AI Governance", href: "/services" }
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Team", href: "/about" },
    { name: "Careers", href: "/contact" },
    { name: "Contact", href: "/contact" }
  ],
  resources: [
    { name: "AI Assessment", href: "/assessment" },
    { name: "Blog", href: "/blog" },
    { name: "Case Studies", href: "/about" },
    { name: "Whitepapers", href: "/resources" }
  ]
};

// TODO: Update with real social media links
const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:contact@yourdomain.com", label: "Email" }
];

export function Footer() {
  const router = useRouter();

  return (
    <footer className="relative pt-24 pb-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#7c3aed]/10 blur-[120px] rounded-full" />

      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7c3aed] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white">Lumina</span>
                  <span className="text-[10px] text-[#a1a1aa] -mt-1 tracking-wider">
                    AI ADVISORY
                  </span>
                </div>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-[#a1a1aa] leading-relaxed mb-6 max-w-sm">
                Vendor-neutral AI strategy for mid-market and enterprise leaders
                who want clarity, not confusion.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#a1a1aa] hover:text-white hover:bg-[#7c3aed]/20 hover:border-[#7c3aed]/50 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <div key={category}>
              <ScrollReveal delay={categoryIndex * 0.1}>
                <h4 className="text-white font-semibold mb-4 capitalize">
                  {category}
                </h4>
              </ScrollReveal>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={link.name}>
                    <ScrollReveal delay={categoryIndex * 0.1 + linkIndex * 0.05}>
                      <Link href={link.href}>
                        <motion.span
                          whileHover={{ x: 4 }}
                          className="text-[#a1a1aa] hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group cursor-pointer"
                        >
                          {link.name}
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.span>
                      </Link>
                    </ScrollReveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <ScrollReveal>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#a1a1aa]">
              {new Date().getFullYear()} Lumina AI Advisory. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-[#a1a1aa]">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
