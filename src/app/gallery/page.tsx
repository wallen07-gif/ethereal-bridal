import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import GalleryGrid from "@/components/ui/GalleryGrid";
import AnnotationCard from "@/components/meridian/AnnotationCard";

export const metadata: Metadata = {
  title: "Bridal Hair Portfolio",
  description: "Browse our collection of bridal hairstyles — classic updos, boho waves, modern sleek, and vintage glamour.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="Worn down the aisle,"
        italicHalf="kept in the photographs."
        subtitle="A rolling collection from recent weddings across Somerset, the Cotswolds and beyond."
      />

      <section id="section-gallery-page" className="relative bg-ivory section-padding">
        <AnnotationCard sectionId="gallery-page" />
        <div className="container-wide">
          <GalleryGrid />

          <div className="mt-20 text-center border-t border-petal pt-12">
            <p className="font-cormorant italic text-xl text-espresso mb-6">Want a look like this for your day?</p>
            <Link href="/book" className="btn-primary">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
