/**
 * Site-wide constants for Ethereal — Bridal Hair Atelier.
 */

export const SITE = {
  name: "Ethereal",
  subtitle: "Bridal Hair Atelier",
  tagline: "Your Day. Perfectly Crowned.",
  taglineSecondary: "Luxury Bridal Hair — Bath, Somerset",
  taglineTertiary: "Where forever begins with a single pin.",
  url: "https://ethereal-bridal.vercel.app",
  phone: "01225 123 456",
  phoneRaw: "+441225123456",
  email: "hello@ethereal-bridal.co.uk",
  address: {
    line: "12 Margaret's Buildings, Bath, BA1 2LP",
    street: "12 Margaret's Buildings",
    city: "Bath",
    region: "Somerset",
    postcode: "BA1 2LP",
  },
  hours: [
    { day: "Monday",    open: "Closed", closed: true },
    { day: "Tuesday",   open: "9am – 6pm" },
    { day: "Wednesday", open: "9am – 6pm" },
    { day: "Thursday",  open: "9am – 6pm" },
    { day: "Friday",    open: "9am – 6pm" },
    { day: "Saturday",  open: "8am – 5pm" },
    { day: "Sunday",    open: "By appointment", note: "weddings only" },
  ],
  social: {
    instagram: "https://instagram.com/ethereal.bridal",
    pinterest: "https://pinterest.com/ethereal.bridal",
  },
  meridian: {
    name: "Meridian Digital Partners",
    url: "https://meridian-digital-partners.com",
  },
};

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Gallery",  href: "/gallery" },
  { label: "About",    href: "/about" },
  { label: "Blog",     href: "/blog" },
  { label: "Shop",     href: "/shop" },
  { label: "Contact",  href: "/contact" },
];
