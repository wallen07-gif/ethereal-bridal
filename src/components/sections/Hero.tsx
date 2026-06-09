"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import VeilReveal from "@/components/animations/VeilReveal";
import FloralParallax from "@/components/animations/FloralParallax";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { rise, unveil } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="section-hero"
      className="relative min-h-screen flex items-center pt-28 lg:pt-32 overflow-hidden bg-ivory grain"
    >
      <AnnotationCard sectionId="hero" />

      <div className="container-wide relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center pb-20">
        {/* LEFT — Text */}
        <div className="relative">
          <motion.p
            className="display-italiana text-champagne text-5xl md:text-6xl lg:text-7xl mb-4"
            variants={unveil}
            initial="hidden"
            animate="visible"
          >
            Ethereal
          </motion.p>
          <motion.p
            className="font-cormorant text-2xl text-taupe italic mb-8"
            variants={rise}
            custom={0.2}
            initial="hidden"
            animate="visible"
          >
            Bridal Hair Atelier
          </motion.p>

          <VeilReveal delay={0.3}>
            <h1 className="h-hero">
              Your Day. <span className="font-cormorant italic font-light text-champagne-dark">Perfectly Crowned.</span>
            </h1>
          </VeilReveal>

          <motion.p
            className="mt-8 text-lg text-taupe max-w-lg leading-relaxed"
            variants={rise}
            custom={0.7}
            initial="hidden"
            animate="visible"
          >
            Bath's bridal hair atelier — for the morning that becomes the photograph that becomes the memory.
            Personal consultations, immaculate trials, calm wedding-day styling.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            variants={rise}
            custom={0.9}
            initial="hidden"
            animate="visible"
          >
            <Link href="/book" className="btn-primary">
              Book Your Consultation
            </Link>
            <Link href="/gallery" className="btn-secondary">
              View Our Work
            </Link>
          </motion.div>
        </div>

        {/* RIGHT — Image with parallax */}
        <motion.div
          variants={unveil}
          custom={0.4}
          initial="hidden"
          animate="visible"
          className="relative aspect-[4/5] lg:aspect-[3/4] order-first lg:order-last"
        >
          <div className="absolute -inset-3 bg-blush/40 rounded-[0_0_0_40px]" aria-hidden="true" />
          <FloralParallax
            src="https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1600&auto=format&fit=crop&q=80"
            alt="A bridal hairstyle being finished — soft updo with delicate pins"
            className="absolute inset-0 rounded-[0_0_0_40px] shadow-[0_20px_60px_rgba(61,46,39,0.15)]"
            priority
          />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.32em] text-champagne-dark uppercase">Continue</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-champagne-dark">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
