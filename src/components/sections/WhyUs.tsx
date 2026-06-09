"use client";

import Image from "next/image";
import VeilReveal from "@/components/animations/VeilReveal";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import ScrollReveal from "@/components/animations/ScrollReveal";

const ROWS = [
  {
    eyebrow: "Personalisation",
    title: "Your Vision, Our Expertise",
    body:
      "Every bride is unique. We don't do templates — we design a hairstyle that is entirely yours, working with your dress, venue, flowers, and the way you imagine feeling on your day.",
    image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=1400&auto=format&fit=crop&q=80",
    imageAlt: "Hairstylist creating a romantic bridal updo with delicate flowers woven in",
  },
  {
    eyebrow: "Reliability",
    title: "With You Every Step",
    body:
      "From the first consultation to the final pin on your wedding morning, we are by your side. We arrive early, stay late, and make sure every strand is perfect for every photo.",
    image: "https://images.unsplash.com/photo-1606215911825-77f1432a6f8e?w=1400&auto=format&fit=crop&q=80",
    imageAlt: "Bride looking at her reflection on the morning of the wedding",
  },
];

export default function WhyUs() {
  return (
    <section id="section-whyus" className="relative bg-ivory section-padding warmth-glow">
      <AnnotationCard sectionId="whyus" />
      <div className="container-wide relative z-10 space-y-20 lg:space-y-28">
        {ROWS.map((row, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={row.title}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <ScrollReveal className="relative aspect-[5/4] lg:aspect-[4/5]">
                <div className="absolute -inset-3 bg-blush/50" aria-hidden="true" />
                <div className="absolute inset-0 overflow-hidden">
                  <Image src={row.image} alt={row.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.15} className="max-w-lg">
                <p className="label-eyebrow mb-4">{row.eyebrow}</p>
                <VeilReveal>
                  <h2 className="h-section">{row.title}</h2>
                </VeilReveal>
                <p className="mt-6 text-lg text-taupe leading-relaxed">{row.body}</p>
              </ScrollReveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
