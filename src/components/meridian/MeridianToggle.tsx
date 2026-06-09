"use client";

import { motion } from "framer-motion";
import { useAnnotations } from "./AnnotationProvider";

/**
 * Floating bottom-left toggle. Bottom-LEFT instead of bottom-right
 * because the right edge is reserved for the floating annotation
 * stack and the AI chatbot widget.
 *
 * When ON: Meridian View is showing annotations.
 * When OFF: site looks like a pure Ethereal salon site.
 */
export default function MeridianToggle() {
  const { enabled, toggle } = useAnnotations();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={`Meridian annotations ${enabled ? "on" : "off"} — click to toggle`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1, ease: [0.22, 0.61, 0.36, 1] }}
      className="fixed bottom-6 left-6 z-50 group"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-full backdrop-blur-md border transition-all"
        style={{
          background: enabled ? "rgba(10,14,26,0.92)" : "rgba(10,14,26,0.7)",
          borderColor: enabled ? "rgba(212,175,122,0.4)" : "rgba(212,175,122,0.15)",
          boxShadow: enabled
            ? "0 8px 32px rgba(0,0,0,0.4), 0 0 0 4px rgba(212,175,122,0.08)"
            : "0 6px 24px rgba(0,0,0,0.3)",
        }}
      >
        <span
          aria-hidden="true"
          className="text-champagne text-base leading-none"
          style={{ filter: enabled ? "drop-shadow(0 0 6px rgba(212,175,122,0.6))" : "none" }}
        >
          ◆
        </span>
        <span className="text-white text-[12px] font-medium uppercase tracking-[0.16em]">
          Meridian View
        </span>
        <span
          className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full border"
          style={{
            color: enabled ? "#fbbf24" : "rgba(255,255,255,0.5)",
            background: enabled ? "rgba(251,191,36,0.12)" : "transparent",
            borderColor: enabled ? "rgba(251,191,36,0.35)" : "rgba(255,255,255,0.18)",
          }}
        >
          {enabled ? "ON" : "OFF"}
        </span>
      </div>
      {/* On-hover help tip */}
      <span className="absolute bottom-full left-0 mb-2 text-[10px] text-taupe whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        {enabled ? "Hide Meridian feature callouts" : "Show what Meridian built"}
      </span>
    </motion.button>
  );
}
