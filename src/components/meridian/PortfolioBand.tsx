"use client";

import { motion } from "framer-motion";
import { useAnnotations } from "./AnnotationProvider";
import { SITE } from "@/lib/constants";

/**
 * Bottom-of-site Meridian band — only renders when annotations are ON.
 * Sits above the Footer; pure self-promotion that signals "by the way,
 * we (Meridian) built this whole thing."
 */
export default function PortfolioBand() {
  const { enabled } = useAnnotations();
  if (!enabled) return null;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-midnight border-t border-champagne/20 py-16"
      aria-label="Meridian Digital Partners attribution"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div className="container-wide text-center max-w-3xl">
        <span className="inline-flex items-center gap-2 text-champagne text-[11px] uppercase tracking-[0.28em] mb-5">
          <span aria-hidden="true">◆</span> Meridian Digital Partners
        </span>
        <h2 className="font-cormorant text-3xl md:text-4xl text-ivory mb-4">
          This website was designed and built by Meridian Digital Partners.
        </h2>
        <p className="text-mauve max-w-xl mx-auto mb-8">
          We build stunning, automated websites exclusively for salons. See what we could build for yours.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href={SITE.meridian.url} target="_blank" rel="noreferrer noopener" className="btn-primary text-sm">
            Book a Free Consultation
          </a>
          <a href={SITE.meridian.url} target="_blank" rel="noreferrer noopener" className="text-champagne text-sm hover:text-champagne-light transition-colors">
            meridian-digital-partners.com →
          </a>
        </div>
      </div>
    </motion.section>
  );
}
