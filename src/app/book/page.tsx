import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import BookingFlow from "@/components/ui/BookingFlow";
import AnnotationCard from "@/components/meridian/AnnotationCard";

export const metadata: Metadata = {
  title: "Book Your Consultation",
  description: "Begin with a consultation at our Bath studio. Online booking, instant confirmation, no phone tag.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ stylist?: string }>;
}) {
  const params = await searchParams;
  const initialStylist = params?.stylist;

  return (
    <>
      <PageHero
        eyebrow="Book Your Chair"
        title="Begin your"
        italicHalf="wedding hair journey."
        subtitle="A consultation is the first step. Pick a service, choose your stylist, and find a time that suits."
      />

      <section id="section-booking-page" className="relative bg-ivory section-padding">
        <AnnotationCard sectionId="booking-page" />
        <div className="container-wide max-w-4xl">
          <BookingFlow initialStylistSlug={initialStylist} />
        </div>
      </section>
    </>
  );
}
