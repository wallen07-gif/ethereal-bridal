import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { TEAM } from "@/data/team";

export const metadata: Metadata = {
  title: "About Ethereal — Bath's Bridal Hair Specialists",
  description: "Meet Sarah Whitmore and the Ethereal team. 15 years of bridal hair expertise in the heart of Bath, Somerset.",
  alternates: { canonical: "/about" },
};

const TIMELINE = [
  { year: "2008", note: "Sarah trains at Vidal Sassoon London — three years on a foundation programme that becomes a lifetime habit." },
  { year: "2014", note: "First wedding behind the chair: a friend of a friend's intimate ceremony at the Holburne Museum. Word gets out." },
  { year: "2017", note: "Sarah leaves the salon she'd worked in for six years and starts taking bridal-only bookings from her home studio." },
  { year: "2020", note: "Ethereal opens its doors on Margaret's Buildings. Two months later, lockdown. Weddings postpone. We hold the bookings." },
  { year: "2022", note: "Mia Chen joins as Senior Bridal Stylist. Bookings open six months further out — the studio is full." },
  { year: "2024", note: "Amara Okafor joins as our texture specialist. The atelier reaches three pairs of hands." },
  { year: "2026", note: "2,000+ brides served. Featured in Country &amp; Town House. Still in the same Georgian townhouse." },
];

const PRESS = ["Country &amp; Town House", "Hitched", "Rock My Wedding", "Bath Life Magazine"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Story"
        title="A bridal hair atelier"
        italicHalf="built quietly, run carefully."
        subtitle="Founded by Sarah Whitmore in 2020 to be the studio she wished had existed when she first started working with brides."
      />

      <section className="relative bg-ivory section-padding">
        <div className="container-wide max-w-4xl">
          <ScrollReveal>
            <p className="font-cormorant text-2xl md:text-3xl text-espresso leading-snug italic">
              The morning of a wedding is the single most photographed two hours of a person&apos;s life. We take it seriously.
            </p>
          </ScrollReveal>

          <div className="mt-12 space-y-6 text-taupe text-lg leading-relaxed">
            <ScrollReveal delay={0.1}>
              <p>
                Sarah trained at Vidal Sassoon, returned home to Somerset, and worked through every salon role in Bath before she opened her own door. She knew what she wanted Ethereal to be from her very first bridal trial: unhurried, intimate, immaculately prepared.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p>
                The studio sits on Margaret&apos;s Buildings — a tucked-away street of independent boutiques where you almost have to know where to look. That suits us. Most of our brides find us by word of mouth, by a photograph their friend showed them, by a recommendation from a wedding planner they trust.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p>
                Three of us now hold pairs of hands. We work weddings together, we trial together, and we hand over notes the way a surgeon would: every pin, every product, every angle that worked.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative bg-blush section-padding">
        <div className="container-wide max-w-4xl">
          <SectionHeading eyebrow="The Journey" title="Six years on Margaret's" italicHalf="Buildings." />
          <ol className="mt-16 space-y-8 relative border-l border-champagne/40 pl-8">
            {TIMELINE.map((entry) => (
              <ScrollReveal as="li" key={entry.year} className="relative">
                <span aria-hidden="true" className="absolute -left-[2.6rem] top-1.5 w-3 h-3 rounded-full bg-champagne ring-4 ring-blush" />
                <p className="display-italiana text-champagne-dark text-2xl">{entry.year}</p>
                <p className="mt-2 text-taupe leading-relaxed max-w-2xl" dangerouslySetInnerHTML={{ __html: entry.note }} />
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team grid */}
      <section className="relative bg-ivory section-padding">
        <div className="container-wide">
          <SectionHeading eyebrow="The Atelier" title="Three pairs of hands." align="centre" />
          <ul className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {TEAM.map((s) => (
              <ScrollReveal as="li" key={s.slug} className="text-center">
                <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-2xl bg-petal">
                  <Image src={s.image} alt={s.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                </div>
                <h3 className="h-card">{s.name}</h3>
                <p className="mt-1 text-sm text-taupe italic font-cormorant">{s.shortRole}</p>
                <p className="mt-4 text-sm text-taupe leading-relaxed max-w-sm mx-auto">{s.bio}</p>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Press */}
      <section className="relative bg-blush py-16">
        <div className="container-wide text-center">
          <p className="label-eyebrow mb-6">As seen in</p>
          <ul className="flex flex-wrap justify-center gap-x-12 gap-y-4 font-cormorant italic text-xl text-taupe">
            {PRESS.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}
          </ul>
          <div className="mt-12">
            <Link href="/book" className="btn-primary">Book Your Consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
