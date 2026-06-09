export interface ServicePackage {
  slug: string;
  title: string;
  description: string;
  priceFrom: string;
  duration: string;
  image: string;
  includes: string[];
}

export const SERVICES: ServicePackage[] = [
  {
    slug: "consultation",
    title: "Bridal Hair Consultation",
    description:
      "A dedicated 60-minute session in the studio to discuss your vision, dress, veil and venue. We sketch ideas together and recommend the perfect look.",
    priceFrom: "From £85",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1200&auto=format&fit=crop&q=80",
    includes: [
      "Mood-board co-creation",
      "Hair condition assessment",
      "Style and accessory recommendations",
      "Timeline planning for the wedding day",
    ],
  },
  {
    slug: "trial",
    title: "Bridal Hair Trial",
    description:
      "A full dress rehearsal. We try your chosen style with your veil, hair pieces and flowers — the same as we'll do on the day. Includes photography from every angle.",
    priceFrom: "From £125",
    duration: "120 min",
    image: "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=1200&auto=format&fit=crop&q=80",
    includes: [
      "Full styling with your accessories",
      "Three style variations explored",
      "Photographed from every angle",
      "Written notes for the day-of stylist",
    ],
  },
  {
    slug: "wedding-day",
    title: "Wedding Day Styling",
    description:
      "We arrive at your venue, create your look in the calm of the morning, and stay through the first-look photos for any final touch-ups.",
    priceFrom: "From £350",
    duration: "Half day",
    image: "https://images.unsplash.com/photo-1524293568345-75d62c3664f7?w=1200&auto=format&fit=crop&q=80",
    includes: [
      "Travel to your venue (within 30 miles of Bath)",
      "Pre-arrival styling kit prep the evening before",
      "Through-the-photos touch-up service",
      "Veil placement and fitting",
    ],
  },
  {
    slug: "bridal-party",
    title: "Bridesmaid & Bridal Party",
    description:
      "Coordinated styling for your whole party — bridesmaids, mother-of-the-bride, flower girls. Everyone photo-ready, no one left waiting.",
    priceFrom: "From £95 per person",
    duration: "Varies",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&auto=format&fit=crop&q=80",
    includes: [
      "Synchronised styling schedule",
      "Coordinated colour palette",
      "Flower girls treated like the stars they are",
      "One stylist per three guests for speed",
    ],
  },
];
