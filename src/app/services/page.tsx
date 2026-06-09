import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bridal Hair Services",
  description: "Wedding day styling, bridal trials, bridesmaid hair and bridal party packages. View our services and book online.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title="Every wedding,"
        italicHalf="thoughtfully crafted."
        subtitle="Four packages designed around the rhythm of a wedding morning. All prices visible, all add-ons honest, all trials photographed for the day-of stylist."
      />

      <section id="section-services-page" className="relative bg-ivory section-padding">
        <AnnotationCard sectionId="services-page" />
        <div className="container-wide max-w-4xl space-y-20">
          {SERVICES.map((service, i) => {
            const flip = i % 2 === 1;
            return (
              <ScrollReveal as="article" key={service.slug}>
                <div className={cn(
                  "grid lg:grid-cols-2 gap-8 lg:gap-12 items-center",
                  flip ? "lg:[&>*:first-child]:order-2" : "",
                )}>
                  <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-petal">
                    <Image src={service.image} alt={service.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div>
                    <p className="label-eyebrow mb-3">{service.duration} · {service.priceFrom}</p>
                    <h2 className="h-section">{service.title}</h2>
                    <p className="mt-5 text-taupe leading-relaxed">{service.description}</p>
                    <ul className="mt-6 space-y-2 text-taupe">
                      {service.includes.map((it) => (
                        <li key={it} className="flex items-start gap-3">
                          <span className="mt-2 inline-block w-1 h-1 rounded-full bg-champagne shrink-0" aria-hidden="true" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/book" className="btn-primary mt-8 inline-flex">Book This</Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="container-wide mt-24 text-center">
          <p className="font-cormorant italic text-xl text-taupe max-w-2xl mx-auto">
            All prices include consultation, on-the-day styling kit and post-event aftercare notes. Travel charged separately beyond 30 miles of Bath.
          </p>
        </div>
      </section>
    </>
  );
}
