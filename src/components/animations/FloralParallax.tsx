"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface FloralParallaxProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Three-layer parallax: image moves slowly, decorative gold dots
 * move faster, decoration opacity peaks mid-scroll. Reads like looking
 * through a thin floral arrangement.
 */
export default function FloralParallax({
  src,
  alt,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
}: FloralParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const decorY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const decorOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-8%]" style={{ y: imageY }}>
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} priority={priority} />
      </motion.div>
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: decorY, opacity: decorOpacity }}
        aria-hidden="true"
      >
        <div className="absolute top-1/4 right-8  w-1 h-1   rounded-full bg-champagne opacity-40" />
        <div className="absolute top-1/3 right-16 w-0.5 h-8 bg-champagne opacity-20" />
        <div className="absolute bottom-1/4 left-12 w-1 h-1 rounded-full bg-champagne opacity-30" />
        <div className="absolute bottom-1/3 left-8  w-0.5 h-12 bg-champagne opacity-15" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-champagne opacity-25" />
      </motion.div>
    </div>
  );
}
