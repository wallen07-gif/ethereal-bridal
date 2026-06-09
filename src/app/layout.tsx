import type { Metadata } from "next";
import { Cormorant_Garamond, Italiana, Nunito_Sans, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import LenisProvider from "@/components/layout/LenisProvider";
import ScrollProgress from "@/components/animations/ScrollProgress";
import AnnotationProvider from "@/components/meridian/AnnotationProvider";
import MeridianToggle from "@/components/meridian/MeridianToggle";
import PortfolioBand from "@/components/meridian/PortfolioBand";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const italiana = Italiana({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italiana",
  display: "swap",
});

const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-nunito",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Ethereal — Bridal Hair Atelier",
  description: "Luxury bridal hair atelier in Bath, Somerset. 15+ years experience, 2,000+ happy brides.",
  url: "https://ethereal-bridal.vercel.app",
  telephone: "+441225123456",
  email: "hello@ethereal-bridal.co.uk",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12 Margaret's Buildings",
    addressLocality: "Bath",
    addressRegion: "Somerset",
    postalCode: "BA1 2LP",
    addressCountry: "GB",
  },
  geo: { "@type": "GeoCoordinates", latitude: 51.3837, longitude: -2.3656 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "17:00" },
  ],
  priceRange: "£££",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "212" },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ethereal-bridal.vercel.app"),
  title: {
    default: "Ethereal — Luxury Bridal Hair Atelier, Bath, Somerset",
    template: "%s | Ethereal",
  },
  description:
    "Bath's premier bridal hair specialists. 15+ years experience, 2,000+ happy brides. Book your consultation today.",
  keywords: [
    "bridal hair Bath",
    "wedding hair Somerset",
    "bridal hair trial",
    "wedding hairstylist Bath",
    "Babington House bridal hair",
    "luxury wedding hair UK",
  ],
  openGraph: {
    title: "Ethereal — Luxury Bridal Hair Atelier, Bath, Somerset",
    description: "Your day. Perfectly crowned. Luxury bridal hair, with you every step of the way.",
    url: "https://ethereal-bridal.vercel.app",
    siteName: "Ethereal",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ethereal — Luxury Bridal Hair Atelier, Bath",
    description: "Your day. Perfectly crowned.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${italiana.variable} ${nunito.variable} ${inter.variable}`}
    >
      <body className="min-h-full bg-ivory text-espresso antialiased">
        <a href="#main-content" className="skip-to-content">Skip to content</a>
        <Script
          id="ld-localbusiness"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <AnnotationProvider>
          <LenisProvider>
            <ScrollProgress />
            <Navbar />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <PortfolioBand />
            <Footer />
            <MeridianToggle />
          </LenisProvider>
        </AnnotationProvider>
      </body>
    </html>
  );
}
