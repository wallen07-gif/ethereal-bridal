"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { bloom } from "@/lib/animations";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
  amount?: number;
  once?: boolean;
  as?: "div" | "section" | "article" | "li";
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  variants = bloom,
  amount = 0.2,
  once = true,
  as = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount });
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={variants}
      custom={delay}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}
