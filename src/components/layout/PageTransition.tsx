"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { pageTransition } from "@/lib/animations";

/**
 * Page transition with a blush veil wipe.
 *
 * The veil overlay sweeps vertically across the screen during the
 * exit/enter cycle — like a curtain falling and rising — while the
 * underlying content also fades + lifts.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative"
      >
        {children}

        {/* Blush veil overlay — sweeps over the page during the transition */}
        <motion.div
          className="fixed inset-0 z-[55] pointer-events-none"
          style={{ background: "var(--blush)" }}
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
          aria-hidden="true"
        />
      </motion.div>
    </AnimatePresence>
  );
}
