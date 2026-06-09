"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <form
      className="mt-5"
      aria-label="Newsletter signup"
      onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
    >
      <label htmlFor="nl-email" className="sr-only">Email</label>
      {submitted ? (
        <p className="text-sm text-champagne italic">A note will land in your inbox shortly.</p>
      ) : (
        <div className="flex border-b border-mauve/40 focus-within:border-champagne transition-colors">
          <input
            id="nl-email" type="email" required value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com"
            className="flex-1 bg-transparent py-2 text-sm placeholder:text-mauve/70 focus:outline-none text-ivory"
          />
          <button type="submit" className="text-champagne text-sm hover:text-champagne-light transition-colors px-2">
            Join →
          </button>
        </div>
      )}
      <p className="mt-2 text-xs text-mauve">Bridal hair inspiration. One thoughtful note a month.</p>
    </form>
  );
}
