"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FormState {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  venue: string;
  message: string;
  source: string;
}

const INITIAL: FormState = {
  name: "", email: "", phone: "", weddingDate: "", venue: "", message: "", source: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-champagne/40 bg-blush/60 p-8 rounded-2xl"
      >
        <p className="label-eyebrow">Received</p>
        <h2 className="font-cormorant text-3xl text-espresso mt-3">We&apos;ll be in touch within 24 hours.</h2>
        <p className="mt-4 text-taupe leading-relaxed">
          You&apos;ll receive an immediate confirmation in your inbox while we read your note properly.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (form.name && form.email) setSent(true);
      }}
      className="space-y-6"
    >
      <Field id="cn" label="Your name *" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
      <Field id="ce" label="Email *" required type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
      <Field id="cp" label="Phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
      <div className="grid sm:grid-cols-2 gap-6">
        <Field id="cd" label="Wedding date (or 'TBC')" value={form.weddingDate} onChange={(v) => setForm({ ...form, weddingDate: v })} />
        <Field id="cv" label="Venue" value={form.venue} onChange={(v) => setForm({ ...form, venue: v })} />
      </div>
      <Field id="cm" label="A brief note" multiline value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
      <Field id="cs" label="How did you find us?" value={form.source} onChange={(v) => setForm({ ...form, source: v })} />
      <button type="submit" className="btn-primary w-full justify-center">Send</button>
    </form>
  );
}

function Field({
  id, label, value, onChange, type = "text", required = false, multiline = false,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void;
  type?: string; required?: boolean; multiline?: boolean;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="block label-eyebrow text-taupe mb-2">{label}</span>
      {multiline ? (
        <textarea
          id={id} rows={4} value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent border-b border-mauve/40 focus:border-champagne-dark transition-colors py-2 text-espresso focus:outline-none resize-none"
        />
      ) : (
        <input
          id={id} type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent border-b border-mauve/40 focus:border-champagne-dark transition-colors py-2 text-espresso focus:outline-none"
        />
      )}
    </label>
  );
}
