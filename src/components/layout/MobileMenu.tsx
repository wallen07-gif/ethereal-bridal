"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { mobileMenuItem, mobileMenuOverlay } from "@/lib/animations";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-[5px] z-[70]"
      >
        <motion.span className="block h-[1.2px] w-6 bg-espresso origin-center"
          animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }} />
        <motion.span className="block h-[1.2px] bg-espresso origin-center"
          animate={{ width: open ? "0px" : "1.5rem", opacity: open ? 0 : 1 }}
          transition={{ duration: 0.3 }} />
        <motion.span className="block h-[1.2px] w-6 bg-espresso origin-center"
          animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-ivory grain z-[65] flex flex-col lg:hidden"
            variants={mobileMenuOverlay}
            initial="closed" animate="open" exit="closed"
            role="dialog" aria-modal="true" aria-label="Mobile navigation"
          >
            <div className="flex-1 flex flex-col justify-center container-wide">
              <ul className="space-y-5">
                {NAV_LINKS.map((link, i) => (
                  <motion.li key={link.href} custom={i} variants={mobileMenuItem} initial="closed" animate="open" exit="closed">
                    <Link href={link.href} onClick={() => setOpen(false)}
                      className="block font-cormorant text-espresso text-4xl md:text-5xl leading-tight hover:text-champagne-dark transition-colors">
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="container-wide pb-12 space-y-4">
              <Link href="/book" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
                Book Consultation
              </Link>
              <p className="text-center text-taupe text-sm">
                Or call <a href={`tel:${SITE.phoneRaw}`} className="text-champagne-dark">{SITE.phone}</a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
