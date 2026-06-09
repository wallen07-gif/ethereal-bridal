"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnnotationCard from "@/components/meridian/AnnotationCard";

/**
 * AI chatbot floating widget (bottom-right). Demo-only — opens a chat
 * panel styled to match Ethereal. Lives at bottom-right since the
 * MeridianToggle takes bottom-left.
 */
export default function AIChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Anchor div with id so AnnotationCard can target it. The card
          itself is rendered separately to keep this floating UI tidy. */}
      <div id="section-ai-chatbot" className="absolute -top-32" aria-hidden="true">
        <AnnotationCard sectionId="ai-chatbot" mobileBelow={false} />
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-champagne text-espresso shadow-[0_12px_36px_rgba(212,175,122,0.4)] flex items-center justify-center hover:bg-champagne-light transition-colors"
      >
        {open ? (
          <span aria-hidden="true" className="text-xl">×</span>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[340px] max-w-[90vw] bg-ivory rounded-2xl shadow-[0_24px_64px_rgba(61,46,39,0.18)] border border-petal/60 overflow-hidden"
            role="dialog"
            aria-label="Ethereal AI chat"
          >
            <div className="bg-midnight text-ivory px-5 py-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium">Ethereal Bridal Concierge</p>
                <p className="text-xs text-mauve">AI-powered · usually replies instantly</p>
              </div>
            </div>
            <div className="p-5 max-h-[360px] overflow-y-auto space-y-3 text-sm">
              <div className="bg-blush rounded-2xl rounded-tl-sm px-4 py-3 text-espresso max-w-[85%]">
                Hi! I&apos;m here to answer questions about bookings, pricing, or your wedding hair. What would you like to know?
              </div>
              <div className="bg-blush rounded-2xl rounded-tl-sm px-4 py-3 text-espresso max-w-[85%]">
                Popular: <em className="font-cormorant">How far in advance should I book? What does the trial include? Do you travel to the venue?</em>
              </div>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="border-t border-petal/60 p-3 flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask anything…"
                className="flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none placeholder:text-mauve"
              />
              <button type="submit" className="bg-champagne text-espresso px-4 rounded-full text-sm font-medium">
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
