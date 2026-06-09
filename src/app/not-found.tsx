import Link from "next/link";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-blush grain">
      <div className="relative z-10 container-wide text-center max-w-2xl">
        <p className="display-italiana text-champagne text-6xl mb-4">404</p>
        <h1 className="h-section mb-6">
          A path that&apos;s yet to <span className="font-cormorant italic font-light text-champagne-dark">bloom.</span>
        </h1>
        <p className="text-taupe text-lg leading-relaxed mb-10">
          The page you were looking for doesn&apos;t exist (or has been quietly tucked away). Let&apos;s get you back somewhere lovely.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/gallery" className="btn-secondary">View the gallery</Link>
        </div>
      </div>
    </section>
  );
}
