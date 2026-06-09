"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { TESTIMONIALS } from "@/data/testimonials";

const ROTATE_MS = 6000;

export default function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const t = TESTIMONIALS[i];

  return (
    <section id="section-testimonials" className="relative bg-petal/60 section-padding overflow-hidden">
      <AnnotationCard sectionId="testimonials" />

      {/* Giant decorative quote */}
      <span
        aria-hidden="true"
        className="absolute left-[5%] top-[8%] font-cormorant italic text-champagne/15 select-none pointer-events-none leading-none"
        style={{ fontSize: "clamp(180px, 28vw, 400px)" }}
      >
        &ldquo;
      </span>

      <div className="container-wide relative z-10">
        <p className="label-eyebrow mb-6 text-center">In Their Own Words</p>

        <div className="max-w-3xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <blockquote className="font-cormorant italic text-2xl md:text-3xl lg:text-[2.3rem] text-espresso leading-snug">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-10 flex flex-col items-center gap-3">
                <div className="relative w-14 h-14 rounded-full overflow-hidden bg-petal">
                  <Image src={t.image} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <p className="text-champagne-dark">★★★★★</p>
                <p className="font-medium text-espresso">{t.bride} &amp; {t.partner}</p>
                <p className="text-sm text-taupe italic">{t.date} · {t.venue}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-12 flex justify-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1 transition-all ${idx === i ? "w-8 bg-champagne-dark" : "w-3 bg-mauve/40"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
