import VeilReveal from "@/components/animations/VeilReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  align?: "left" | "centre";
  dark?: boolean;
  className?: string;
  italicHalf?: string; // optional italicised tail
}

/**
 * Section heading using VeilReveal as the brand-signature reveal.
 * Optional `italicHalf` renders a serif-italic continuation after
 * the main title — gives moments like "Your Day. Perfectly Crowned."
 */
export default function SectionHeading({
  eyebrow,
  title,
  italicHalf,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  const titleColor = dark ? "text-ivory" : "text-espresso";
  const eyebrowColor = dark ? "text-champagne" : "text-champagne-dark";

  return (
    <header
      className={cn(
        "max-w-3xl",
        align === "centre" ? "mx-auto text-center" : "",
        className,
      )}
    >
      {eyebrow && <p className={cn("label-eyebrow mb-4", eyebrowColor)}>{eyebrow}</p>}
      <VeilReveal>
        <h2 className={cn("h-section", titleColor)}>
          {title}
          {italicHalf && (
            <>
              {" "}
              <span className="font-cormorant italic font-light text-champagne-dark">{italicHalf}</span>
            </>
          )}
        </h2>
      </VeilReveal>
    </header>
  );
}
