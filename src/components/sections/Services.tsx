"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { SERVICES } from "@/data/services";
import { bloom, staggerContainer } from "@/lib/animations";

export default function Services() {
  return (
    <section id="section-services" className="relative bg-ivory section-padding">
      <AnnotationCard sectionId="services" />
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our Bridal Services"
          title="Crafted around"
          italicHalf="your wedding."
          align="centre"
        />

        <motion.ul
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SERVICES.map((service) => (
            <motion.li key={service.slug} variants={bloom}>
              <article className="bg-ivory border border-petal/70 rounded-3xl overflow-hidden h-full flex flex-col shadow-[0_2px_8px_rgba(61,46,39,0.04)] hover:shadow-[0_24px_64px_rgba(61,46,39,0.10)] transition-shadow duration-500 group">
                <div className="relative aspect-[5/3] overflow-hidden bg-petal">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 lg:p-8 flex-1 flex flex-col">
                  <h3 className="h-card">{service.title}</h3>
                  <p className="mt-3 text-taupe leading-relaxed text-[0.95rem] flex-1">{service.description}</p>
                  <div className="mt-6 flex items-baseline justify-between border-t border-petal/60 pt-4">
                    <span className="price-italic text-xl">{service.priceFrom}</span>
                    <Link href="/book" className="text-champagne-dark text-sm hover:text-espresso transition-colors">
                      Book This →
                    </Link>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-12 text-center">
          <Link href="/services" className="link-soft">
            See the full service menu →
          </Link>
        </div>
      </div>
    </section>
  );
}
