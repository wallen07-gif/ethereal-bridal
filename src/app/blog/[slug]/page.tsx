import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG } from "@/data/blog";

interface Params { slug: string }

export function generateStaticParams() {
  return BLOG.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG.find((p) => p.slug === slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article", images: [post.image] },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = BLOG.find((p) => p.slug === slug);
  if (!post) notFound();

  const blocks = post.body.split("\n\n").map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h3 key={i} className="mt-12 mb-4 font-cormorant text-2xl text-espresso font-semibold">
          {trimmed.replace(/^## /, "")}
        </h3>
      );
    }
    if (trimmed.startsWith("1. ") || trimmed.startsWith("2. ") || trimmed.startsWith("3. ")) {
      const items = trimmed.split("\n").filter(Boolean);
      return (
        <ol key={i} className="mb-6 ml-6 space-y-2 list-decimal text-taupe text-lg leading-relaxed">
          {items.map((line, j) => <li key={j}>{line.replace(/^\d+\.\s*/, "")}</li>)}
        </ol>
      );
    }
    return <p key={i} className="mb-6 text-taupe text-lg leading-relaxed">{trimmed}</p>;
  });

  return (
    <article>
      <section className="relative bg-blush overflow-hidden grain">
        <div className="absolute inset-0">
          <Image src={post.image} alt="" fill sizes="100vw" className="object-cover opacity-30" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-blush to-transparent" />
        </div>
        <div className="container-wide relative z-10 pt-36 pb-16 max-w-4xl">
          <p className="label-eyebrow">{post.category}</p>
          <h1 className="h-hero mt-4">{post.title}</h1>
          <p className="mt-6 text-mauve italic font-cormorant">
            {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {post.readTime} · by {post.author}
          </p>
        </div>
      </section>

      <section className="bg-ivory section-padding">
        <div className="container-wide max-w-3xl">
          <p className="font-cormorant italic text-2xl text-espresso leading-snug mb-12 border-l border-champagne pl-6">
            {post.excerpt}
          </p>
          <div>{blocks}</div>

          <div className="mt-16 border-t border-petal pt-10 flex justify-between items-center flex-wrap gap-4">
            <Link href="/blog" className="link-soft">← All articles</Link>
            <Link href="/book" className="btn-primary">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
