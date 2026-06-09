import { SITE } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import AnnotationCard from "@/components/meridian/AnnotationCard";

const mapSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2497.9!2d-2.3680!3d51.3837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDIzJzAxLjMiTiAywrAyMScyMy42Ilc!5e0!3m2!1sen!2suk!4v1700000000000";

export default function Location() {
  return (
    <section id="section-location" className="relative bg-blush section-padding">
      <AnnotationCard sectionId="location" />
      <div className="container-wide">
        <SectionHeading
          eyebrow="The Atelier"
          title="Find us in the heart of"
          italicHalf="Bath."
        />

        <div className="mt-16 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16">
          <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden rounded-3xl border border-petal/70">
            <iframe
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ethereal — Margaret's Buildings, Bath"
              className="w-full h-full"
              style={{ border: 0, filter: "sepia(0.18) saturate(0.85) hue-rotate(-12deg)" }}
              allowFullScreen
            />
          </div>

          <div className="space-y-8">
            <div>
              <p className="label-eyebrow mb-2">Address</p>
              <address className="not-italic text-espresso text-lg leading-relaxed">
                {SITE.address.street}<br />
                {SITE.address.city}, {SITE.address.postcode}
              </address>
            </div>

            <div>
              <p className="label-eyebrow mb-2">Opening Hours</p>
              <ul className="font-cormorant italic">
                {SITE.hours.map((row) => (
                  <li key={row.day} className="flex justify-between border-b border-petal/60 py-2 last:border-0">
                    <span className="text-espresso">{row.day}</span>
                    <span className={row.closed ? "text-mauve" : "text-espresso"}>
                      {row.open}
                      {row.note && <span className="ml-2 text-champagne-dark text-xs uppercase not-italic tracking-widest">({row.note})</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label-eyebrow mb-2">Getting Here</p>
              <p className="text-taupe leading-relaxed">
                Eight minutes&apos; walk from Bath Spa station. Parking on Charlotte Street car park.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
