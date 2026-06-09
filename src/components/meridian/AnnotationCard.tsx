"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ANNOTATIONS, type AnnotationType } from "./annotations";
import { useAnnotations } from "./AnnotationProvider";

interface AnnotationCardProps {
  sectionId: keyof typeof ANNOTATIONS;
  /** Show below content on mobile (full-width). Default true. */
  mobileBelow?: boolean;
}

const TAG_STYLES: Record<AnnotationType, { label: string; color: string; emoji: string }> = {
  automated:      { label: "Automated",     color: "text-amber-300 bg-amber-300/10 border-amber-300/30",      emoji: "⚡" },
  "custom-built": { label: "Custom Built",  color: "text-sky-300 bg-sky-300/10 border-sky-300/30",            emoji: "🎨" },
  "seo-optimised":{ label: "SEO Optimised", color: "text-emerald-300 bg-emerald-300/10 border-emerald-300/30",emoji: "📈" },
  "ai-powered":   { label: "AI Powered",    color: "text-violet-300 bg-violet-300/10 border-violet-300/30",   emoji: "🤖" },
  revenue:        { label: "Revenue Driver",color: "text-yellow-200 bg-yellow-200/10 border-yellow-200/30",   emoji: "💰" },
};

/**
 * The sales-layer card. Glassmorphic dark panel that slides in from
 * the right edge when its associated section enters the viewport.
 *
 * On desktop ≥1024px: fixed to the right edge as a floating stack.
 * On mobile/tablet: appears in-flow beneath the section content
 * (full-width card) so it doesn't obscure the salon UX on small screens.
 */
export default function AnnotationCard({ sectionId, mobileBelow = true }: AnnotationCardProps) {
  const { enabled } = useAnnotations();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const items = ANNOTATIONS[sectionId];

  if (!items?.length) return null;

  // The marker div tracks when the parent section enters view.
  // The actual cards are then position:fixed (desktop) or rendered
  // in-flow (mobile) — both controlled by the same isInView signal.

  return (
    <>
      {/* Tracker — sits invisible inside the parent section */}
      <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none" />

      <AnimatePresence>
        {enabled && isInView && (
          <>
            {/* Desktop: fixed-right floating stack */}
            <motion.aside
              className="hidden lg:flex flex-col gap-3 fixed right-6 top-1/2 -translate-y-1/2 z-40 max-w-[300px]"
              aria-label="Meridian feature annotations"
            >
              {items.map((item, i) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60 }}
                  transition={{ duration: 0.4, delay: i * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
                  className="rounded-xl border border-champagne/20 p-4 backdrop-blur-md"
                  style={{
                    background: "rgba(10,14,26,0.9)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(212,175,122,0.08)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  <header className="flex items-center justify-between mb-2">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-full border uppercase tracking-widest font-medium ${TAG_STYLES[item.tag].color}`}>
                      <span aria-hidden="true">{TAG_STYLES[item.tag].emoji}</span>
                      {TAG_STYLES[item.tag].label}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.18em] text-champagne/80">◆ Meridian</span>
                  </header>
                  <h4 className="text-white text-[13px] font-semibold leading-snug mb-2">{item.title}</h4>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{item.body}</p>
                  <footer className="mt-3 pt-2 border-t border-white/10">
                    <p className="text-[9px] uppercase tracking-widest text-champagne italic">
                      Included in Full Digital Partner · £997/mo
                    </p>
                  </footer>
                </motion.article>
              ))}
            </motion.aside>

            {/* Mobile/tablet: in-flow below */}
            {mobileBelow && (
              <div className="lg:hidden mt-12 space-y-3" aria-label="Meridian feature annotations">
                {items.map((item, i) => (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="rounded-xl border border-champagne/20 p-5"
                    style={{
                      background: "rgba(10,14,26,0.94)",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    <header className="flex items-center justify-between mb-2">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-full border uppercase tracking-widest font-medium ${TAG_STYLES[item.tag].color}`}>
                        <span aria-hidden="true">{TAG_STYLES[item.tag].emoji}</span>
                        {TAG_STYLES[item.tag].label}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-champagne/80">◆ Meridian</span>
                    </header>
                    <h4 className="text-white text-sm font-semibold leading-snug mb-2">{item.title}</h4>
                    <p className="text-slate-300 text-xs leading-relaxed">{item.body}</p>
                    <footer className="mt-3 pt-2 border-t border-white/10">
                      <p className="text-[9px] uppercase tracking-widest text-champagne italic">
                        Included in Full Digital Partner · £997/mo
                      </p>
                    </footer>
                  </motion.article>
                ))}
              </div>
            )}
          </>
        )}
      </AnimatePresence>
    </>
  );
}
