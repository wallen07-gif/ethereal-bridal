import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import NewsletterForm from "@/components/ui/NewsletterForm";
import AnnotationCard from "@/components/meridian/AnnotationCard";

export default function Footer() {
  return (
    <footer className="relative bg-midnight text-ivory grain" id="section-footer">
      <AnnotationCard sectionId="footer" />
      <div className="container-wide pt-20 pb-10 relative z-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="display-italiana text-champagne text-3xl leading-none">Ethereal</p>
            <p className="mt-3 text-sm font-cormorant italic text-mauve">{SITE.subtitle}</p>
            <p className="mt-4 text-mauve text-sm leading-relaxed max-w-xs">
              A bridal hair atelier in the heart of Bath, dedicated to the most important morning of your life.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={SITE.social.instagram} aria-label="Instagram" className="text-ivory hover:text-champagne transition-colors">
                <SvgInstagram />
              </a>
              <a href={SITE.social.pinterest} aria-label="Pinterest" className="text-ivory hover:text-champagne transition-colors">
                <SvgPinterest />
              </a>
            </div>
          </div>

          <div>
            <h3 className="label-eyebrow text-champagne mb-4">Studio</h3>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-soft text-mauve hover:text-champagne">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-eyebrow text-champagne mb-4">Contact</h3>
            <address className="not-italic text-sm text-mauve leading-relaxed">
              {SITE.address.line}<br />
              <a href={`tel:${SITE.phoneRaw}`} className="text-ivory hover:text-champagne">{SITE.phone}</a><br />
              <a href={`mailto:${SITE.email}`} className="text-ivory hover:text-champagne break-all">{SITE.email}</a>
            </address>
            <NewsletterForm />
          </div>
        </div>

        <div className="divider-thin mt-16 mb-6" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-mauve">
          <p>© {new Date().getFullYear()} Ethereal — Bridal Hair Atelier. All rights reserved.</p>
          <div className="flex gap-4 items-center">
            <a href={SITE.meridian.url} target="_blank" rel="noreferrer noopener" className="link-soft hover:text-champagne">
              Website by {SITE.meridian.name}
            </a>
            <Link href="/privacy" className="link-soft">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SvgInstagram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
function SvgPinterest() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6c-2.8 0-5 1.7-5 4.6 0 1.5.6 2.3 1.5 2.3.4 0 .6-.3.6-.7 0-.4-.3-.9-.3-1.5 0-1.7 1.3-3.2 3.2-3.2 1.7 0 2.7 1 2.7 2.4 0 2-.8 4-1.9 4-.8 0-1.4-.7-1.2-1.5.3-1 .8-2 .8-2.8 0-.7-.4-1.3-1.1-1.3-.9 0-1.6.9-1.6 2.1 0 .8.3 1.3.3 1.3l-1.2 5.1c-.4 1.5-.1 3.4 0 3.6.1.1.2.1.3 0 .1-.1 1.4-1.7 1.9-3.3l.7-2.7c.4.7 1.4 1.3 2.4 1.3 3.2 0 5.4-2.9 5.4-6.8C18.5 8.5 16.1 6 12 6z" fill="currentColor" stroke="none" />
    </svg>
  );
}
