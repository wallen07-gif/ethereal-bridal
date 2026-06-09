import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import ScrollReveal from "@/components/animations/ScrollReveal";

export const metadata: Metadata = {
  title: "The Shop",
  description: "Bridal hair accessories, gift vouchers, and the products we use behind the chair.",
  alternates: { canonical: "/shop" },
};

const PRODUCTS = [
  { name: "Pearl Hair Pin Set (×6)", price: "£42", image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=900&auto=format&fit=crop&q=80", tag: "Bestseller" },
  { name: "Crystal Comb — Vintage Cut", price: "£68", image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=900&auto=format&fit=crop&q=80" },
  { name: "Mother of the Bride Comb", price: "£54", image: "https://images.unsplash.com/photo-1606490194859-07c18c9f0968?w=900&auto=format&fit=crop&q=80" },
  { name: "Silk Hair Wrap (Ivory)", price: "£38", image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=900&auto=format&fit=crop&q=80" },
  { name: "Wedding-Morning Care Set", price: "£72", image: "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=900&auto=format&fit=crop&q=80", tag: "Curated by Sarah" },
  { name: "Flower Girl Bow", price: "£28", image: "https://images.unsplash.com/photo-1620975864572-d4ba8b1f3b8d?w=900&auto=format&fit=crop&q=80" },
];

const VOUCHERS = [50, 100, 200, 400];

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="The Shop"
        title="Small things,"
        italicHalf="thoughtfully chosen."
        subtitle="The accessories, care products, and gift vouchers we use and recommend ourselves."
      />

      <section id="section-shop" className="relative bg-ivory section-padding">
        <AnnotationCard sectionId="shop" />

        <div className="container-wide">
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PRODUCTS.map((p) => (
              <ScrollReveal as="li" key={p.name}>
                <article className="bg-ivory rounded-2xl overflow-hidden group cursor-pointer">
                  <div className="relative aspect-square overflow-hidden bg-petal rounded-2xl">
                    <Image src={p.image} alt={p.name} fill sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    {p.tag && (
                      <span className="absolute top-3 left-3 bg-champagne text-espresso text-xs px-3 py-1 rounded-full font-medium">
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <div className="pt-4">
                    <h3 className="font-cormorant text-lg text-espresso">{p.name}</h3>
                    <p className="mt-1 price-italic text-lg">{p.price}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </ul>

          {/* Gift Vouchers */}
          <ScrollReveal>
            <div className="mt-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center bg-blush rounded-3xl p-8 lg:p-12">
              <div>
                <p className="label-eyebrow mb-3">Gift Vouchers</p>
                <h2 className="h-section">The gift you would have chosen yourself.</h2>
                <p className="mt-5 text-taupe leading-relaxed">
                  Beautifully presented digital vouchers, perfect for mother-of-the-bride gifts, hen weekend treats or a little something for the maid of honour.
                </p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {VOUCHERS.map((v) => (
                    <li key={v}>
                      <button className="px-5 py-2 rounded-full border border-espresso text-espresso text-mono hover:bg-espresso hover:text-ivory transition-colors">
                        £{v}
                      </button>
                    </li>
                  ))}
                </ul>
                <Link href="#" className="btn-primary mt-8 inline-flex">Buy a Voucher</Link>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-petal">
                <Image src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&auto=format&fit=crop&q=80" alt="A gift voucher in tissue paper" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
