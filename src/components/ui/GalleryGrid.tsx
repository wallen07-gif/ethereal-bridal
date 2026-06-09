"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GalleryBloom from "@/components/animations/GalleryBloom";
import { GALLERY, type GalleryStyle } from "@/data/gallery";

const FILTERS: { slug: GalleryStyle | "all"; label: string }[] = [
  { slug: "all",      label: "All" },
  { slug: "classic",  label: "Classic Updos" },
  { slug: "boho",     label: "Boho & Romantic" },
  { slug: "modern",   label: "Modern & Sleek" },
  { slug: "vintage",  label: "Vintage" },
  { slug: "veil",     label: "Veil Placement" },
  { slug: "textured", label: "Texture & Afro" },
];

export default function GalleryGrid() {
  const [filter, setFilter] = useState<typeof FILTERS[number]["slug"]>("all");
  const visible = useMemo(
    () => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.style === filter)),
    [filter]
  );

  return (
    <>
      <ul className="flex flex-wrap gap-3 mb-10" role="tablist" aria-label="Gallery filter">
        {FILTERS.map((f) => {
          const active = f.slug === filter;
          return (
            <li key={f.slug}>
              <button
                type="button" role="tab" aria-selected={active}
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

      <motion.ul layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <AnimatePresence>
          {visible.map((img, i) => (
            <motion.li
              key={img.src + i}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="aspect-square"
            >
              <GalleryBloom
                src={img.src}
                alt={img.alt}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="w-full h-full rounded-2xl"
              />
              <div className="mt-3 flex items-baseline justify-between">
                <p className="text-sm font-cormorant text-espresso">{img.label}</p>
                <p className="text-xs text-taupe italic">By {img.stylist}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
