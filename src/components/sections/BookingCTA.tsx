"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { unveil, rise } from "@/lib/animations";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { SITE } from "@/lib/constants";

export default function BookingCTA() {
  return (
    <section
      id="section-booking-cta"
      className="relative bg-midnight grain section-padding overflow-hidden"
      style={{ background: "var(--gradient-midnight)" }}
    >
      <AnnotationCard sectionId="booking-cta" />

      {/* Soft champagne wash */}
      <span
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,122,0.10), transparent 60%)" }}
      />

      <div className="container-wide relative z-10 text-center max-w-3xl">
        <motion.h2
          className="h-section text-ivory"
          variants={unveil}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          Ready to <span className="font-cormorant italic font-light text-champagne">begin?</span>
        </motion.h2>
        <motion.p
          className="mt-6 text-lg text-mauve max-w-xl mx-auto"
          variants={rise}
          custom={0.15}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          Book your bridal consultation and let&apos;s create something beautiful together.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6"
          variants={rise}
          custom={0.3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <Link href="/book" className="btn-primary">Book Your Consultation</Link>
          <a href={`tel:${SITE.phoneRaw}`} className="text-mauve hover:text-champagne transition-colors text-sm">
            Or call <span className="text-champagne">{SITE.phone}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
