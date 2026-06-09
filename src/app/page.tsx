import Hero from "@/components/sections/Hero";
import CredibilityStrip from "@/components/sections/CredibilityStrip";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import Team from "@/components/sections/Team";
import BookingCTA from "@/components/sections/BookingCTA";
import Location from "@/components/sections/Location";
import InstagramFeed from "@/components/sections/InstagramFeed";
import AIChatbot from "@/components/sections/AIChatbot";

/**
 * Ethereal homepage — 10 narrative sections (PortfolioBand + Footer
 * render in root layout). AI chatbot floats over the page.
 *
 * Every section has a `sectionId` that AnnotationCard binds to —
 * toggle Meridian View ON to see the sales overlay slide in from the
 * right edge.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <Services />
      <Gallery />
      <WhyUs />
      <Testimonials />
      <Team />
      <BookingCTA />
      <Location />
      <InstagramFeed />
      <AIChatbot />
    </>
  );
}
