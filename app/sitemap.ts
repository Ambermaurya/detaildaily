import { createClient } from "@supabase/supabase-js";
import type { MetadataRoute } from "next";
import { DEFAULT_BLOG_POSTS, DEFAULT_SERVICES } from "@/lib/data/defaults";
import { isValidSupabaseKey, isValidSupabaseUrl } from "@/lib/supabase/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://detaildaily.co.uk";

  let serviceSlugs = DEFAULT_SERVICES.map((s) => s.slug);
  let blogSlugs = DEFAULT_BLOG_POSTS.map((p) => p.slug);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (isValidSupabaseUrl(url) && isValidSupabaseKey(anonKey)) {
    try {
      const supabase = createClient(url, anonKey);
      const [{ data: services }, { data: posts }] = await Promise.all([
        supabase.from("services").select("slug").eq("is_confirmed", true),
        supabase.from("blog_posts").select("slug").eq("is_published", true),
      ]);
      if (services && services.length > 0) {
        serviceSlugs = services.map((s) => s.slug);
      }
      if (posts && posts.length > 0) {
        blogSlugs = posts.map((p) => p.slug);
      }
    } catch {
      // Fall back to defaults
    }
  }

  const staticRoutes = [
    "",
    "/services",
    "/about",
    "/gallery",
    "/reviews",
    "/blog",
    "/contact",
    "/request-a-quote",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
