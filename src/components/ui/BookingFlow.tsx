"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES, type ServicePackage } from "@/data/services";
import { TEAM } from "@/data/team";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type StepIndex = 0 | 1 | 2 | 3;
const STEPS = ["Service", "Stylist", "Date", "Your details"] as const;

const DAYS = Array.from({ length: 14 }).map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});
const TIMES = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"];

export default function BookingFlow({ initialStylistSlug }: { initialStylistSlug?: string }) {
  const [step, setStep] = useState<StepIndex>(0);
  const [service, setService] = useState<ServicePackage | null>(null);
  const [stylistSlug, setStylistSlug] = useState<string | null>(initialStylistSlug ?? null);
  const [dayIndex, setDayIndex] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState({ name: "", email: "", phone: "", weddingDate: "" });
  const [sent, setSent] = useState(false);

  const stylist = TEAM.find((s) => s.slug === stylistSlug);
  const day = dayIndex !== null ? DAYS[dayIndex] : null;

  function next() { setStep((s) => Math.min(3, s + 1) as StepIndex); }
  function prev() { setStep((s) => Math.max(0, s - 1) as StepIndex); }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-champagne/40 bg-blush/60 p-10 rounded-3xl text-center">
        <p className="label-eyebrow">Booked</p>
        <h2 className="h-section mt-3">Your consultation is held.</h2>
        <p className="mt-6 text-taupe max-w-md mx-auto leading-relaxed">
          A confirmation note will land in <span className="text-champagne-dark">{details.email || "your inbox"}</span> shortly,
          along with directions to the studio and a short questionnaire to help us prepare.
        </p>
        <p className="mt-4 text-taupe font-cormorant italic">
          See you on {day?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at {time}.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-3">
          {STEPS.map((label, i) => (
            <div key={label} className="flex-1 text-center">
              <span className={cn("text-xs uppercase tracking-widest",
                i === step ? "text-champagne-dark font-medium" : i < step ? "text-taupe" : "text-mauve/60"
              )}>
                {String(i + 1).padStart(2, "0")} · {label}
              </span>
            </div>
          ))}
        </div>
        <div className="h-1 bg-petal relative rounded-full overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-champagne"
            initial={false}
            animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
        >
          {step === 0 && (
            <div>
              <h2 className="h-card mb-6">Which service would you like to book?</h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {SERVICES.map((s) => {
                  const selected = service?.slug === s.slug;
                  return (
                    <li key={s.slug}>
                      <button type="button" onClick={() => setService(s)}
                        className={cn("w-full text-left p-5 border rounded-2xl transition-colors",
                          selected ? "border-champagne-dark bg-champagne/10" : "border-petal hover:border-champagne",
                        )}>
                        <p className="h-card">{s.title}</p>
                        <p className="mt-2 text-sm text-taupe">{s.duration} · {s.priceFrom}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10 flex justify-end">
                <button type="button" disabled={!service} onClick={next} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                  Continue →
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="h-card mb-6">Choose your stylist</h2>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[...TEAM, { slug: "any", name: "Any available", shortRole: "We'll match you" }].map((s) => {
                  const isReal = "image" in s;
                  const selected = stylistSlug === s.slug;
                  return (
                    <li key={s.slug}>
                      <button type="button" onClick={() => setStylistSlug(s.slug)}
                        className={cn("w-full text-center p-4 border rounded-2xl transition-colors",
                          selected ? "border-champagne-dark bg-champagne/10" : "border-petal hover:border-champagne",
                        )}>
                        <div className={cn("w-16 h-16 mx-auto rounded-full overflow-hidden bg-petal mb-3",
                          selected ? "ring-2 ring-champagne-dark ring-offset-2 ring-offset-ivory" : "",
                        )}>
                          {isReal && (
                            <img src={(s as typeof TEAM[number]).thumb} alt={s.name} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <p className="font-cormorant text-sm text-espresso">{s.name}</p>
                        <p className="text-xs text-taupe mt-1">{s.shortRole}</p>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10 flex justify-between">
                <button type="button" onClick={prev} className="btn-secondary">← Back</button>
                <button type="button" disabled={!stylistSlug} onClick={next} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                  Continue →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="h-card mb-6">Pick a date &amp; time</h2>
              <p className="label-eyebrow mb-3">Date</p>
              <ul className="flex gap-2 overflow-x-auto pb-3 mb-6 -mx-1 px-1">
                {DAYS.map((d, i) => {
                  const closed = d.getDay() === 1;
                  const selected = dayIndex === i;
                  return (
                    <li key={i}>
                      <button type="button" disabled={closed} onClick={() => setDayIndex(i)}
                        className={cn("shrink-0 w-16 py-3 border rounded-2xl text-center transition-colors",
                          closed ? "border-petal/40 text-mauve/50 cursor-not-allowed"
                            : selected ? "border-champagne-dark bg-champagne text-espresso"
                            : "border-petal text-espresso hover:border-champagne",
                        )}>
                        <span className="block text-[10px] uppercase tracking-widest">
                          {d.toLocaleDateString("en-GB", { weekday: "short" })}
                        </span>
                        <span className="block font-cormorant text-xl">{d.getDate()}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="label-eyebrow mb-3">Time</p>
              <ul className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TIMES.map((t) => {
                  const selected = time === t;
                  return (
                    <li key={t}>
                      <button type="button" onClick={() => setTime(t)}
                        className={cn("w-full py-3 border rounded-full text-sm transition-colors",
                          selected ? "border-champagne-dark bg-champagne text-espresso"
                            : "border-petal text-espresso hover:border-champagne",
                        )}>
                        {t}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-10 flex justify-between">
                <button type="button" onClick={prev} className="btn-secondary">← Back</button>
                <button type="button" disabled={dayIndex === null || !time} onClick={next}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                  Continue →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={onSubmit} className="grid lg:grid-cols-[1fr_320px] gap-10">
              <div>
                <h2 className="h-card mb-6">Your details</h2>
                <div className="space-y-5">
                  <FF id="b-n" label="Name *" required value={details.name} onChange={(v) => setDetails({ ...details, name: v })} />
                  <FF id="b-e" label="Email *" type="email" required value={details.email} onChange={(v) => setDetails({ ...details, email: v })} />
                  <FF id="b-p" label="Phone *" type="tel" required value={details.phone} onChange={(v) => setDetails({ ...details, phone: v })} />
                  <FF id="b-w" label="Wedding date (if known)" value={details.weddingDate} onChange={(v) => setDetails({ ...details, weddingDate: v })} />
                </div>
                <div className="mt-10 flex justify-between">
                  <button type="button" onClick={prev} className="btn-secondary">← Back</button>
                  <button type="submit" className="btn-primary">Confirm Consultation</button>
                </div>
              </div>

              <aside className="bg-blush rounded-2xl p-6 h-fit">
                <p className="label-eyebrow mb-4">Your Booking</p>
                <dl className="space-y-3 text-sm">
                  <SRow label="Service" value={service?.title ?? "—"} />
                  <SRow label="Stylist" value={stylist?.name ?? (stylistSlug === "any" ? "Any available" : "—")} />
                  <SRow label="When" value={day && time ? `${day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })} · ${time}` : "—"} />
                  <SRow label="Price" value={service?.priceFrom ?? "—"} highlight />
                </dl>
                <p className="mt-4 text-xs text-taupe italic">
                  A £50 holding deposit is collected at booking and credited against your final invoice.
                </p>
              </aside>
            </form>
          )}
        </motion.div>
      </AnimatePresence>

      {step === 0 && (
        <p className="mt-12 text-sm text-taupe text-center">
          Prefer to talk? Call us on <a href={`tel:${SITE.phoneRaw}`} className="link-soft">{SITE.phone}</a>.
        </p>
      )}
    </div>
  );
}

function FF({
  id, label, value, onChange, type = "text", required = false,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="block label-eyebrow text-taupe mb-2">{label}</span>
      <input id={id} type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b border-mauve/40 focus:border-champagne-dark transition-colors py-2 text-espresso focus:outline-none" />
    </label>
  );
}

function SRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between gap-4 border-b border-petal/60 pb-2 last:border-0">
      <dt className="text-taupe">{label}</dt>
      <dd className={cn("text-right text-espresso", highlight ? "font-cormorant italic text-lg text-champagne-dark" : "")}>{value}</dd>
    </div>
  );
}
