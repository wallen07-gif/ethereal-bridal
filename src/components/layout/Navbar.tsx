"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navbarVariants } from "@/lib/animations";
import { NAV_LINKS } from "@/lib/constants";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      variants={navbarVariants}
      animate={scrolled ? "scrolled" : "top"}
      initial="top"
    >
      <div className="container-wide flex items-center justify-between h-[78px]">
        <Link
          href="/"
          className="display-italiana text-champagne text-2xl md:text-[1.8rem] leading-none whitespace-nowrap"
        >
          Ethereal
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm transition-colors duration-300 font-light",
                  active ? "text-champagne-dark" : "text-espresso hover:text-champagne-dark",
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-underline"
                    className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-champagne"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/book" className="btn-primary text-xs md:text-sm py-3 px-5 hidden sm:inline-flex">
            Book Consultation
          </Link>
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}
