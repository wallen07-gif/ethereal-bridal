/**
 * All Meridian annotation copy — keyed by sectionId so any section on
 * any page can fetch its callout(s) from one place.
 *
 * Annotation types map to a coloured tag inside the AnnotationCard:
 *   automated     → amber
 *   custom-built  → blue
 *   seo-optimised → green
 *   ai-powered    → purple
 *   revenue       → gold
 */

export type AnnotationType =
  | "automated"
  | "custom-built"
  | "seo-optimised"
  | "ai-powered"
  | "revenue";

export interface Annotation {
  tag: AnnotationType;
  title: string;
  body: string;
}

export const ANNOTATIONS: Record<string, Annotation[]> = {
  hero: [
    {
      tag: "custom-built",
      title: "First Impressions Convert",
      body: "This hero loads in under 1.5 seconds, is fully responsive, and uses scroll-triggered animation. 73% of brides judge a salon by its website before calling.",
    },
    {
      tag: "automated",
      title: "Smart Consultation Booking",
      body: "Online booking with date and time selection, automatic confirmation email, 48h reminder email, and 2h SMS reminder. Deposits collected via Stripe. No phone tag.",
    },
  ],
  credibility: [
    {
      tag: "custom-built",
      title: "Trust Signals That Convert",
      body: "Awards, years of experience, and the 5-star rating pulled from live Google reviews. Updated automatically — not a static number you forget to change.",
    },
  ],
  services: [
    {
      tag: "custom-built",
      title: "Dynamic Service Menu",
      body: "Clients browse packages with pricing, descriptions and 'Book This' buttons. Add or update services from the admin dashboard — changes go live instantly.",
    },
    {
      tag: "automated",
      title: "Automated Upselling",
      body: "When a bride books a trial, the system suggests add-ons: bridesmaid hair, mother-of-bride, flower girl. Average order value up 35%.",
    },
  ],
  gallery: [
    {
      tag: "custom-built",
      title: "Portfolio That Sells Itself",
      body: "Filterable gallery with lightbox view. Tagged by style — classic updo, boho waves, vintage. Each image links to a 'Get This Look' booking page.",
    },
    {
      tag: "custom-built",
      title: "Bloom-on-Hover Effect",
      body: "Signature Meridian gallery effect — images load in soft desaturation and bloom to full colour on hover. Editorial, magazine-like, irresistible.",
    },
  ],
  whyus: [
    {
      tag: "custom-built",
      title: "Conversion Architecture",
      body: "Strategic content blocks address the three biggest bride concerns: personalisation, reliability, attention to detail. Every section drives toward booking.",
    },
  ],
  testimonials: [
    {
      tag: "automated",
      title: "Automated Review Engine",
      body: "After every wedding the system sends an automated review request email (7 days post-event). 5-star reviews auto-publish to the site AND to Google.",
    },
    {
      tag: "automated",
      title: "Live Google Rating",
      body: "Aggregate star rating and review count update automatically from your Google Business Profile. Always current, always accurate.",
    },
  ],
  team: [
    {
      tag: "custom-built",
      title: "Team Profiles",
      body: "Each stylist has their own profile with bio, specialisms, gallery and direct booking link. Clients pick their favourite and book with confidence.",
    },
  ],
  "booking-cta": [
    {
      tag: "automated",
      title: "Full Booking Automation",
      body: "Online scheduling → deposit payment → confirmation email → calendar sync → 48h reminder → 2h SMS → post-service review request. All automated.",
    },
    {
      tag: "automated",
      title: "No-Show Protection",
      body: "Deposits collected at booking (configurable %). Cancellation policy enforced automatically. No-show clients flagged in dashboard. Reduces no-shows by 60%.",
    },
    {
      tag: "automated",
      title: "Rebooking Nudges",
      body: "30 days after a bridal trial the system sends a personalised 'Ready to confirm your wedding day booking?' email. Catches brides who forget to lock in.",
    },
  ],
  location: [
    {
      tag: "custom-built",
      title: "Multi-Channel Contact",
      body: "Contact form, click-to-call, WhatsApp link, Google Maps embed and operating hours — all in one section. Enquiries route to inbox AND dashboard.",
    },
  ],
  instagram: [
    {
      tag: "custom-built",
      title: "Live Social Feed",
      body: "Instagram feed embedded and auto-updating. Post on Instagram, it appears on the website. One less thing to update manually.",
    },
  ],
  "ai-chatbot": [
    {
      tag: "ai-powered",
      title: "24/7 AI Concierge",
      body: "AI chatbot trained on your services, pricing and FAQs. Answers bride questions at 2am while you sleep. Handles 80% of enquiries with no human input.",
    },
    {
      tag: "ai-powered",
      title: "AI Phone Agent",
      body: "Missed a call? The AI voice agent picks up, answers common questions and books consultations. Never miss a lead — even when you're with a client.",
    },
  ],
  footer: [
    {
      tag: "seo-optimised",
      title: "Technical Foundation",
      body: "Built on Next.js for perfect Google PageSpeed scores (95+). Fully responsive. WCAG 2.1 AA accessible. SSL secured. Hosted on Vercel edge network for sub-second loading worldwide.",
    },
  ],
  /* ─── Services page ─── */
  "services-page": [
    {
      tag: "revenue",
      title: "Tier-Aware Pricing",
      body: "Each package is structured to upsell the next. The system tracks which packages convert best and surfaces them more prominently.",
    },
  ],
  /* ─── Gallery page ─── */
  "gallery-page": [
    {
      tag: "seo-optimised",
      title: "Image SEO Built In",
      body: "Every image has a styled alt-text, structured data, and lazy loading. Brides find this gallery via 'boho wedding hair Bath' searches.",
    },
  ],
  /* ─── Blog ─── */
  "blog-index": [
    {
      tag: "seo-optimised",
      title: "SEO Content Engine",
      body: "Blog posts targeting terms brides actually Google: 'bridal hair ideas 2026', 'how to choose wedding hairstyle', 'bridal hair trial what to expect'. Drives organic traffic.",
    },
    {
      tag: "seo-optimised",
      title: "Schema Markup",
      body: "Every page has structured data (JSON-LD) for LocalBusiness, Service, Review, FAQs and BreadcrumbList. Google understands exactly what this business offers.",
    },
  ],
  /* ─── Contact ─── */
  "contact-form": [
    {
      tag: "automated",
      title: "Intelligent Lead Capture",
      body: "Form submissions trigger: instant confirmation to the bride, notification to the salon owner, lead added to CRM dashboard, 5-email follow-up sequence if no booking within 7 days.",
    },
  ],
  /* ─── Shop / e-commerce ─── */
  shop: [
    {
      tag: "revenue",
      title: "Online Shop",
      body: "Sell bridal accessories, care products and gift vouchers online. Stripe payments, automated order confirmation, delivery tracking. Revenue 24/7.",
    },
    {
      tag: "revenue",
      title: "Gift Vouchers",
      body: "Branded digital gift vouchers purchased online, delivered by email with a unique code. Perfect for mother-of-bride gifts. Pure profit, zero overhead.",
    },
  ],
  /* ─── Booking page (deep view) ─── */
  "booking-page": [
    {
      tag: "automated",
      title: "62 Automations Running",
      body: "This website has 62 automated processes running behind the scenes — from booking confirmations to review requests to rebooking nudges. The salon owner manages clients, not software.",
    },
  ],
  /* ─── Dashboard (concept) ─── */
  dashboard: [
    {
      tag: "custom-built",
      title: "Admin Dashboard",
      body: "One screen to manage everything: bookings, reviews, leads, revenue, no-shows, loyalty points. Real-time data. Access from any device.",
    },
    {
      tag: "automated",
      title: "Monthly Reports",
      body: "Automated monthly report emailed to the salon owner: bookings, revenue, new reviews, top traffic sources, upcoming appointments. No manual reporting.",
    },
  ],
};
