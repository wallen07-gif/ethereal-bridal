"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { easings } from "@/lib/animations";

interface VeilRevealProps {
  children: React.ReactNode;
  className?: string;
  /** rgba veil colour. Default: blush with 0.95 alpha. */
  veilColor?: string;
  duration?: number;
  delay?: number;
}

/**
 * SIGNATURE Ethereal animation. A blush-coloured veil lifts upward to
 * reveal content beneath — like literally raising a bridal veil.
 *
 * Replaces TGR's TextWipeReveal and B&B's BotanicalDraw as the
 * brand-signature reveal pattern.
 */
export default function VeilReveal({
  children,
  className = "",
  veilColor = "rgba(245,230,218,0.95)",
  duration = 0.9,
  delay = 0,
}: VeilRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {children}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: veilColor }}
        initial={{ y: 0 }}
        animate={isInView ? { y: "-105%" } : { y: 0 }}
        transition={{ duration, delay, ease: easings.veil }}
      />
    </div>
  );
}
