"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY } from "@/data/gallery";
import { staggerFast, bloom } from "@/lib/animations";

export default function InstagramFeed() {
  const tiles = GALLERY.slice(0, 8);
  return (
    <section id="section-instagram" className="relative bg-ivory section-padding">
      <AnnotationCard sectionId="instagram" />
      <div className="container-wide relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Follow the Journey" title="@ethereal.bridal" />
          <a
            href="https://instagram.com/ethereal.bridal"
            className="link-soft inline-flex items-center gap-2 text-sm"
          >
            Follow on Instagram →
          </a>
        </div>

        <motion.ul
          className="mt-10 grid grid-cols-4 lg:grid-cols-8 gap-2 lg:gap-3"
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {tiles.map((t, i) => (
            <motion.li key={i} variants={bloom} className="group relative aspect-square overflow-hidden rounded-lg bg-petal">
              <Image src={t.src} alt={t.alt} fill sizes="(max-width: 1024px) 25vw, 12vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
              <span className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/15 transition-colors duration-500" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
