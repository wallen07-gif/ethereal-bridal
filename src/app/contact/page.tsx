import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/ui/ContactForm";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Your Bridal Consultation — Ethereal, Bath",
  description: "Ready to plan your wedding hair? Book a consultation at our Bath studio or get in touch today.",
  alternates: { canonical: "/contact" },
};

const mapSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2497.9!2d-2.3680!3d51.3837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDIzJzAxLjMiTiAywrAyMScyMy42Ilc!5e0!3m2!1sen!2suk!4v1700000000000";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Begin Here"
        title="Drop us"
        italicHalf="a note."
        subtitle="For bookings, the booking page is the fastest route. For anything else, we'd love to hear from you."
      />

      <section className="relative bg-ivory section-padding">
        <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div id="section-contact-form" className="relative">
            <AnnotationCard sectionId="contact-form" />
            <ContactForm />
          </div>

          <aside className="space-y-8">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-petal/70">
              <iframe
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ethereal location map"
                className="w-full h-full"
                style={{ border: 0, filter: "sepia(0.15) saturate(0.9) hue-rotate(-10deg)" }}
                allowFullScreen
              />
            </div>

            <ul className="space-y-6">
              <li>
                <p className="label-eyebrow mb-2">Visit</p>
                <address className="not-italic text-espresso">{SITE.address.street}<br />{SITE.address.city}, {SITE.address.postcode}</address>
              </li>
              <li>
                <p className="label-eyebrow mb-2">Call</p>
                <a href={`tel:${SITE.phoneRaw}`} className="text-espresso hover:text-champagne-dark text-lg font-cormorant italic">{SITE.phone}</a>
              </li>
              <li>
                <p className="label-eyebrow mb-2">Email</p>
                <a href={`mailto:${SITE.email}`} className="text-espresso hover:text-champagne-dark break-all">{SITE.email}</a>
              </li>
              <li>
                <p className="label-eyebrow mb-2">Hours</p>
                <ul className="font-cormorant italic">
                  {SITE.hours.map((row) => (
                    <li key={row.day} className="flex justify-between border-b border-petal/60 py-1.5 last:border-0">
                      <span className="text-espresso">{row.day}</span>
                      <span className={row.closed ? "text-mauve" : "text-espresso"}>{row.open}</span>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>

            <p className="font-cormorant italic text-taupe border-l border-champagne pl-4 text-lg">
              Enquiries via the booking page get a same-day reply. Everything else within 24 hours.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
