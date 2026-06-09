/**
 * Ethereal animation library — bridal elegance.
 *
 * Everything blooms, unveils and breathes. Nothing snaps. Longer
 * durations (700ms section reveals), cinematic cubic-béziers.
 *
 * Comparison vs the other three Meridian demos:
 *   • Noir & Bloom (Joe):   smooth fade
 *   • The Gents Room:        snappy clip + heavy ease
 *   • Bloom & Beauty:        drift + micro-rotate
 *   • Ethereal (this):       bloom + scale + slight overshoot
 */
import type { Variants } from "framer-motion";

export const easings = {
  veil:    [0.25, 0.1, 0.25, 1.0]   as [number, number, number, number],
  bloom:   [0.34, 1.56, 0.64, 1.0]  as [number, number, number, number],
  settle:  [0.22, 0.61, 0.36, 1.0]  as [number, number, number, number],
  grace:   [0.43, 0.13, 0.23, 0.96] as [number, number, number, number],
};

/** Default section reveal — fade up + slight scale, like a flower opening. */
export const bloom: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, delay, ease: easings.bloom },
  }),
};

/** Soft fade with blur clearing — for headlines and feature moments. */
export const unveil: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  visible: (delay = 0) => ({
    opacity: 1, filter: "blur(0px)",
    transition: { duration: 0.8, delay, ease: easings.veil },
  }),
};

/** Lighter rise — body text, secondary elements. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay, ease: easings.settle },
  }),
};

/** Letter-by-letter — for hero headlines, called with a custom index. */
export const graceReveal: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: easings.grace, delay: i * 0.03 },
  }),
};

/** Centre-out image scale — for portraits and key gallery shots. */
export const petalOpen: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (delay = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.8, delay, ease: easings.bloom },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

/** Annotation card slide — used inside the Meridian overlay. */
export const annotationSlide: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: easings.settle } },
};

export const navbarVariants: Variants = {
  top: {
    backgroundColor: "rgba(250,247,242,0)",
    backdropFilter: "blur(0px)",
    borderBottom: "1px solid rgba(212,175,122,0)",
    boxShadow: "0 0 0 rgba(61,46,39,0)",
  },
  scrolled: {
    backgroundColor: "rgba(250,247,242,0.92)",
    backdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(212,175,122,0.18)",
    boxShadow: "0 4px 32px rgba(61,46,39,0.06)",
  },
};

export const mobileMenuOverlay: Variants = {
  closed: { opacity: 0, transition: { duration: 0.3 } },
  open:   { opacity: 1, transition: { duration: 0.4 } },
};

export const mobileMenuItem: Variants = {
  closed: { opacity: 0, y: 16 },
  open: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.12 + i * 0.07, duration: 0.5, ease: easings.settle },
  }),
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easings.veil } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.35, ease: easings.veil } },
};
