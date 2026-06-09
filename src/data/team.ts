export interface Stylist {
  slug: string;
  name: string;
  role: string;
  shortRole: string;
  bio: string;
  specialties: string[];
  image: string;
  thumb: string;
  years: number;
}

export const TEAM: Stylist[] = [
  {
    slug: "sarah-whitmore",
    name: "Sarah Whitmore",
    role: "Founder & Lead Bridal Stylist",
    shortRole: "Founder · 15+ years",
    years: 15,
    bio: "With 15 years behind the chair and over 2,000 bridal updos, Sarah is Bath's most sought-after bridal hair specialist. She trained at Vidal Sassoon London before returning to Somerset to open Ethereal. She's the calm presence every bride needs on the morning of.",
    specialties: ["Classic updos", "Veil placement", "Wedding-morning calm"],
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1600&auto=format&fit=crop&q=80",
    thumb: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&auto=format&fit=crop&q=80",
  },
  {
    slug: "mia-chen",
    name: "Mia Chen",
    role: "Senior Bridal Stylist",
    shortRole: "Boho & romantic specialist",
    years: 9,
    bio: "Mia specialises in boho and textured styles — loose waves, braided half-ups, and effortless romantic looks. She joined Ethereal in 2020 and has quickly become the go-to for brides wanting something relaxed but refined.",
    specialties: ["Boho waves", "Half-up braids", "Effortless texture"],
    image: "https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=1600&auto=format&fit=crop&q=80",
    thumb: "https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=600&auto=format&fit=crop&q=80",
  },
  {
    slug: "amara-okafor",
    name: "Amara Okafor",
    role: "Bridal Stylist & Texture Specialist",
    shortRole: "Texture & Afro hair specialist",
    years: 8,
    bio: "Amara is Ethereal's specialist in textured and Afro hair bridal styling — from sleek chignons to statement locs, crown braids and natural curls. Every bride deserves a stylist who understands her hair.",
    specialties: ["Afro & textured bridal", "Crown braids", "Statement locs"],
    image: "https://images.unsplash.com/photo-1620975864572-d4ba8b1f3b8d?w=1600&auto=format&fit=crop&q=80",
    thumb: "https://images.unsplash.com/photo-1620975864572-d4ba8b1f3b8d?w=600&auto=format&fit=crop&q=80",
  },
];
