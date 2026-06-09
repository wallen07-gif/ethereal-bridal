import VeilReveal from "@/components/animations/VeilReveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  italicHalf?: string;
  subtitle?: string;
  className?: string;
}

export default function PageHero({
  eyebrow, title, italicHalf, subtitle, className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative bg-blush grain pt-32 pb-16 lg:pt-40 lg:pb-24",
        className,
      )}
    >
      <div className="container-wide relative z-10 max-w-4xl">
        <p className="label-eyebrow mb-4">{eyebrow}</p>
        <VeilReveal>
          <h1 className="h-hero">
            {title}
            {italicHalf && (
              <>
                {" "}
                <span className="font-cormorant italic font-light text-champagne-dark">{italicHalf}</span>
              </>
            )}
          </h1>
        </VeilReveal>
        {subtitle && (
          <p className="mt-6 text-lg md:text-xl text-taupe max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
