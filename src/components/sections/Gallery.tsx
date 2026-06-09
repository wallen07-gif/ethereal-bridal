"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryBloom from "@/components/animations/GalleryBloom";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { GALLERY, type GalleryStyle } from "@/data/gallery";

const FILTERS: { slug: GalleryStyle | "all"; label: string }[] = [
  { slug: "all",      label: "All" },
  { slug: "classic",  label: "Classic Updos" },
  { slug: "boho",     label: "Boho & Romantic" },
  { slug: "modern",   label: "Modern & Sleek" },
  { slug: "vintage",  label: "Vintage" },
  { slug: "textured", label: "Texture & Afro" },
];

export default function Gallery() {
  const [filter, setFilter] = useState<typeof FILTERS[number]["slug"]>("all");
  const visible = filter === "all" ? GALLERY : GALLERY.filter((g) => g.style === filter);

  return (
    <section id="section-gallery" className="relative bg-blush section-padding grain">
      <AnnotationCard sectionId="gallery" />
      <div className="container-wide relative z-10">
        <SectionHeading
          eyebrow="Our Work"
          title="Worn down the aisle."
          align="centre"
        />

        <ul className="mt-12 flex flex-wrap gap-3 justify-center" role="tablist" aria-label="Gallery filter">
          {FILTERS.map((f) => {
            const active = f.slug === filter;
            return (
              <li key={f.slug}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.slug)}
                  className={`px-5 py-2 text-sm rounded-full border transition-colors ${
                    active
                      ? "bg-espresso text-ivory border-espresso"
                      : "border-mauve/40 text-espresso hover:border-champagne-dark"
                  }`}
                >
                  {f.label}
                </button>
              </li>
            );
          })}
        </ul>

        <motion.ul layout className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <AnimatePresence>
            {visible.map((img, i) => (
              <motion.li
                key={img.src + i}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="aspect-square"
              >
                <GalleryBloom
                  src={img.src}
                  alt={img.alt}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full rounded-2xl"
                />
                <p className="mt-3 text-sm font-cormorant text-espresso">{img.label}</p>
                <p className="text-xs text-taupe">By {img.stylist}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-14 text-center">
          <Link href="/gallery" className="btn-secondary">
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
