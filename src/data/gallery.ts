export type GalleryStyle = "classic" | "boho" | "modern" | "vintage" | "veil" | "textured";

export interface BridalImage {
  src: string;
  alt: string;
  label: string;
  style: GalleryStyle;
  stylist: string;
}

export const GALLERY: BridalImage[] = [
  { src: "https://images.unsplash.com/photo-1606490194859-07c18c9f0968?w=900&auto=format&fit=crop", alt: "Classic chignon updo", label: "Classic Chignon",         style: "classic",  stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=900&auto=format&fit=crop", alt: "Romantic loose curls", label: "Romantic Curls",          style: "boho",     stylist: "Mia"   },
  { src: "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=900&auto=format&fit=crop", alt: "Bridal hair with veil", label: "Cathedral Veil",         style: "veil",     stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1524293568345-75d62c3664f7?w=900&auto=format&fit=crop", alt: "Textured boho braid", label: "Boho Braid",                style: "boho",     stylist: "Mia"   },
  { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=900&auto=format&fit=crop", alt: "Sleek modern low bun", label: "Sleek Modern Bun",         style: "modern",   stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=900&auto=format&fit=crop", alt: "Vintage Hollywood wave", label: "Vintage Wave",           style: "vintage",  stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1620975864572-d4ba8b1f3b8d?w=900&auto=format&fit=crop", alt: "Crown braid on textured hair", label: "Crown Braid",      style: "textured", stylist: "Amara" },
  { src: "https://images.unsplash.com/photo-1591267990439-bc68f51902b3?w=900&auto=format&fit=crop", alt: "Half-up half-down style", label: "Half-Up Romantic",       style: "boho",     stylist: "Mia"   },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=900&auto=format&fit=crop", alt: "Pinned veil placement", label: "Pinned Veil",              style: "veil",     stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=900&auto=format&fit=crop", alt: "Modern sleek ponytail", label: "Sleek Ponytail",            style: "modern",   stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=900&auto=format&fit=crop", alt: "Vintage finger waves", label: "Finger Waves",                  style: "vintage",  stylist: "Sarah" },
  { src: "https://images.unsplash.com/photo-1606915691435-37e6b7f9a3a6?w=900&auto=format&fit=crop", alt: "Statement locs bridal", label: "Statement Locs",             style: "textured", stylist: "Amara" },
];
