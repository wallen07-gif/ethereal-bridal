import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/animations/ScrollReveal";
import AnnotationCard from "@/components/meridian/AnnotationCard";
import { BLOG } from "@/data/blog";

export const metadata: Metadata = {
  title: "Bridal Hair Blog — Tips, Trends & Inspiration",
  description: "Expert advice on wedding hairstyles, bridal hair trials and the latest trends from Bath's leading bridal stylist.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Words from"
        italicHalf="the trial chair."
        subtitle="Honest writing on bridal hair — what works, what doesn't, and what we wish more brides knew six months out."
      />

      <section id="section-blog-index" className="relative bg-ivory section-padding">
        <AnnotationCard sectionId="blog-index" />
        <div className="container-wide">
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {BLOG.map((post) => (
              <ScrollReveal as="li" key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-petal mb-5">
                    <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="label-eyebrow">{post.category}</p>
                  <h3 className="mt-3 h-card group-hover:text-champagne-dark transition-colors">{post.title}</h3>
                  <p className="mt-3 text-taupe text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-mauve italic">{post.readTime} · {post.author}</p>
                </Link>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
