import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getPublishedBlogPosts } from "@/lib/supabase/queries";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Detailing Journal & Care Guides",
  description:
    "Automotive detailing guides, paintwork care tips, and vehicle protection insights from DetailDaily in Telford.",
  alternates: { canonical: "/blog" },
};

async function BlogContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, posts] = await Promise.all([
    searchParams,
    getPublishedBlogPosts(),
  ]);

  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const activeCategory = category || "All";
  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <section className="w-full bg-[#080808] pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            as="h1"
            eyebrow="DETAILING JOURNAL"
            title="INSIGHTS & VEHICLE CARE."
            description="Practical automotive detailing advice, paintwork maintenance principles, and surface protection guides."
          />
          <ButtonLink href="/request-a-quote" variant="primary" size="md">
            REQUEST A QUOTE
            <ArrowRight className="h-3.5 w-3.5" />
          </ButtonLink>
        </div>

        {/* Category Filter Links */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            <Link
              href="/blog"
              className={`rounded-[6px] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors ${
                activeCategory === "All"
                  ? "bg-white text-[#080808] border-white font-semibold"
                  : "bg-[#111111] text-[#A6A6A6] border-[#2A2A2A] hover:text-white"
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat)}`}
                className={`rounded-[6px] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors ${
                  activeCategory === cat
                    ? "bg-white text-[#080808] border-white font-semibold"
                    : "bg-[#111111] text-[#A6A6A6] border-[#2A2A2A] hover:text-white"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        )}

        {filteredPosts.length === 0 ? (
          <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-12 text-center text-sm text-[#A6A6A6]">
            No articles published in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col rounded-lg border border-[#2A2A2A] bg-[#111111] overflow-hidden hover:border-[#404040] transition-colors"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0D0D] block"
                >
                  <Image
                    src={post.featured_image_url}
                    alt={post.featured_image_alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6 gap-5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#A6A6A6] mb-3">
                      <span>{post.category}</span>
                      <span>{formatDate(post.published_at)}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-2.5 leading-snug">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[#D5D5D5] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#A6A6A6] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:text-[#D5D5D5] pt-4 border-t border-[#222222]"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <BlogContent searchParams={searchParams} />
    </Suspense>
  );
}
