"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  size = "default",
  magnetic = true,
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!magnetic || !ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - left - width / 2) * 0.15;
    const y = (clientY - top - height / 2) * 0.15;

    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variants = {
    primary: "bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]",
    secondary: "bg-transparent border-2 border-[#7c3aed] text-[#a78bfa] hover:bg-[#7c3aed]/10",
    gold: "bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] text-black hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]",
    ghost: "bg-white/5 text-white hover:bg-white/10 border border-white/10"
  };

  const sizes = {
    small: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative rounded-full font-medium transition-all duration-300",
        "focus:outline-none focus:ring-2 focus:ring-[#7c3aed] focus:ring-offset-2 focus:ring-offset-[#030014]",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
