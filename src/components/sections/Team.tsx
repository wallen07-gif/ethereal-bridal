"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { TEAM } from "@/data/team";
import { bloom, staggerContainer } from "@/lib/animations";

export default function Team() {
  return (
    <section id="section-team" className="relative bg-ivory section-padding">
      <AnnotationCard sectionId="team" />
      <div className="container-wide">
        <SectionHeading
          eyebrow="Meet the Atelier"
          title="Three pairs of hands."
          italicHalf="One standard."
          align="centre"
        />

        <motion.ul
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {TEAM.map((stylist) => (
            <motion.li key={stylist.slug} variants={bloom}>
              <article className="text-center">
                <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-2xl bg-petal">
                  <Image
                    src={stylist.image}
                    alt={`${stylist.name}, ${stylist.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="h-card">{stylist.name}</h3>
                <p className="mt-1 text-sm text-taupe italic font-cormorant">{stylist.role}</p>
                <p className="mt-4 text-sm text-taupe leading-relaxed max-w-sm mx-auto">{stylist.bio}</p>
                <Link href={`/book?stylist=${stylist.slug}`} className="mt-6 inline-block link-soft text-sm">
                  Book with {stylist.name.split(" ")[0]} →
                </Link>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
