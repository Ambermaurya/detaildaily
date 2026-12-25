import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import GlobalLoading from "@/app/loading";
import { ButtonLink } from "@/components/ui/Button";
import {
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/lib/supabase/queries";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt,
      type: "article",
      publishedTime: post.published_at,
    },
  };
}

function renderArticleBody(content: string) {
  return content.split("\n\n").map((block, index) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("### ")) {
      return (
        <h2
          key={index}
          className="font-[family-name:var(--font-sora)] text-xl sm:text-2xl font-semibold text-white mt-8 mb-3"
        >
          {trimmed.replace(/^###\s+/, "")}
        </h2>
      );
    }
    return (
      <p
        key={index}
        className="text-sm sm:text-base text-[#D5D5D5] leading-[1.8] mb-5"
      >
        {trimmed}
      </p>
    );
  });
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(slug),
    getPublishedBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const related = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <article className="w-full bg-[#080808] pt-12 pb-24 lg:pt-16 lg:pb-32">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A6A6A6] hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Journal
        </Link>

        <header className="mb-10">
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#A6A6A6] mb-4">
            <span className="text-white font-semibold">{post.category}</span>
            <span>·</span>
            <time dateTime={post.published_at}>
              {formatDate(post.published_at)}
            </time>
          </div>
          <h1 className="font-[family-name:var(--font-sora)] text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.12] text-white mb-5">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-[#A6A6A6] leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-[#2A2A2A] bg-[#111111] mb-12">
          <Image
            src={post.featured_image_url}
            alt={post.featured_image_alt || post.title}
            fill
            priority
            sizes="(max-width: 920px) 100vw, 920px"
            className="object-cover"
          />
        </div>

        <div className="max-w-none">{renderArticleBody(post.content)}</div>

        {/* CTA Banner */}
        <div className="mt-14 rounded-lg border border-[#2A2A2A] bg-[#111111] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-2">
              Looking for tailored vehicle care in Telford?
            </h2>
            <p className="text-sm text-[#A6A6A6]">
              Share your vehicle details and requirements for a personal quote.
            </p>
          </div>
          <ButtonLink href="/request-a-quote" variant="primary" size="md">
            REQUEST A QUOTE
            <ArrowRight className="h-3.5 w-3.5" />
          </ButtonLink>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#1E1E1E]">
            <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group rounded-lg border border-[#2A2A2A] bg-[#111111] p-5 hover:border-[#404040] transition-colors"
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#A6A6A6] mb-2">
                    {item.category}
                  </p>
                  <h3 className="font-[family-name:var(--font-sora)] text-sm font-semibold text-white group-hover:text-[#D5D5D5] leading-snug">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function BlogArticlePage({ params }: PageProps) {
  return (
    <Suspense fallback={<GlobalLoading />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
