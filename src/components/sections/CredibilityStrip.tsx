"use client";

import { motion } from "framer-motion";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { staggerContainer, rise } from "@/lib/animations";

const STATS = [
  { value: "15+ Years",     label: "Award-Winning" },
  { value: "2,000+",        label: "Happy Brides" },
  { value: "4.9 ★",         label: "Google Rating · 212 reviews" },
  { value: "Bath, Somerset",label: "Studio Location" },
];

export default function CredibilityStrip() {
  return (
    <section id="section-credibility" className="relative bg-blush border-y border-petal/60">
      <AnnotationCard sectionId="credibility" />
      <div className="container-wide py-10 lg:py-12">
        <motion.ul
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 text-center divide-x divide-petal/60"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {STATS.map((stat) => (
            <motion.li key={stat.label} variants={rise} className="px-4">
              <p className="font-cormorant text-2xl md:text-3xl text-espresso">{stat.value}</p>
              <p className="mt-1 label-eyebrow text-taupe">{stat.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
