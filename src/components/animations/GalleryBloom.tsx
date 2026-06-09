"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface GalleryBloomProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}

/**
 * Gallery image that loads in soft desaturation and blooms to full
 * colour + scale on hover, with a warm golden overlay that fades in.
 * Editorial signature for the bridal portfolio.
 */
export default function GalleryBloom({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
}: GalleryBloomProps) {
  return (
    <motion.div
      className={`relative overflow-hidden cursor-pointer ${className}`}
      initial="rest"
      whileHover="hovered"
    >
      <motion.div
        className="absolute inset-0"
        variants={{
          rest:    { scale: 1.02, filter: "saturate(0.4) brightness(1.05)", transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
          hovered: { scale: 1,    filter: "saturate(1) brightness(1)",      transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
        }}
      >
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
      </motion.div>
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(212,175,122,0.15), transparent 70%)" }}
        variants={{
          rest:    { opacity: 0 },
          hovered: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
        }}
      />
    </motion.div>
  );
}
