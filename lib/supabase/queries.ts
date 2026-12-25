import { cacheLife, cacheTag } from "next/cache";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_BUSINESS_SETTINGS,
  DEFAULT_FAQS,
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_SERVICES,
} from "@/lib/data/defaults";
import {
  createPublicSupabaseClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import type {
  BlogPost,
  BusinessSettings,
  FaqItem,
  GalleryProject,
  ReviewItem,
  ServiceItem,
} from "@/lib/types";

const LEGACY_PLACEHOLDER_SVGS = new Set([
  "/images/hero-studio.svg",
  "/images/about-studio.svg",
  "/images/service-exterior.svg",
  "/images/service-interior.svg",
  "/images/service-valeting.svg",
  "/images/service-ceramic.svg",
  "/images/service-maintenance.svg",
  "/images/service-preparation.svg",
  "/images/gallery-featured.svg",
  "/images/gallery-2.svg",
  "/images/gallery-3.svg",
  "/images/gallery-4.svg",
  "/images/gallery-5.svg",
]);

function normalizeStudioImageUrl(url: string | null | undefined, fallback: string): string {
  if (!url) return fallback;
  if (LEGACY_PLACEHOLDER_SVGS.has(url)) {
    return url.replace(/\.svg$/, ".jpg");
  }
  return url;
}

export async function getBusinessSettings(): Promise<BusinessSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_BUSINESS_SETTINGS;
  }

  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_BUSINESS_SETTINGS;

    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !data) return DEFAULT_BUSINESS_SETTINGS;

    return {
      ...DEFAULT_BUSINESS_SETTINGS,
      ...data,
      hero_image_url: normalizeStudioImageUrl(
        data.hero_image_url,
        DEFAULT_BUSINESS_SETTINGS.hero_image_url
      ),
      about_image_url: normalizeStudioImageUrl(
        data.about_image_url,
        DEFAULT_BUSINESS_SETTINGS.about_image_url
      ),
      hero_highlights: Array.isArray(data.hero_highlights)
        ? data.hero_highlights
        : DEFAULT_BUSINESS_SETTINGS.hero_highlights,
    };
  } catch {
    return DEFAULT_BUSINESS_SETTINGS;
  }
}

export async function getConfirmedServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_SERVICES.filter((s) => s.is_confirmed);
  }

  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_SERVICES.filter((s) => s.is_confirmed);

    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_confirmed", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_SERVICES.filter((s) => s.is_confirmed);
    }

    return (data as ServiceItem[]).map((item) => ({
      ...item,
      image_url: normalizeStudioImageUrl(
        item.image_url,
        "/images/service-exterior.jpg"
      ),
    }));
  } catch {
    return DEFAULT_SERVICES.filter((s) => s.is_confirmed);
  }
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | null> {
  const services = await getConfirmedServices();
  return services.find((s) => s.slug === slug) ?? null;
}

export async function getGalleryProjects(): Promise<GalleryProject[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("gallery");

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_GALLERY;
  }

  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_GALLERY;

    const { data, error } = await supabase
      .from("gallery_projects")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_GALLERY;
    }

    return (data as GalleryProject[]).map((item) => ({
      ...item,
      image_url: normalizeStudioImageUrl(
        item.image_url,
        "/images/gallery-featured.jpg"
      ),
    }));
  } catch {
    return DEFAULT_GALLERY;
  }
}

/**
 * Returns verified customer reviews from Supabase, falling back to real
 * verified Google reviews for DetailDaily when Supabase is not configured.
 */
export async function getPublishedReviews(): Promise<ReviewItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews");

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_REVIEWS;
  }

  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_REVIEWS;

    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return DEFAULT_REVIEWS;
    return data as ReviewItem[];
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("blog");

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_BLOG_POSTS;
  }

  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_BLOG_POSTS;

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return DEFAULT_BLOG_POSTS;
    }

    return (data as BlogPost[]).map((post) => ({
      ...post,
      featured_image_url: normalizeStudioImageUrl(
        post.featured_image_url,
        "/images/service-exterior.jpg"
      ),
    }));
  } catch {
    return DEFAULT_BLOG_POSTS;
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const posts = await getPublishedBlogPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getApprovedFaqs(): Promise<FaqItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("faqs");

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_FAQS.filter((f) => f.is_approved);
  }

  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_FAQS.filter((f) => f.is_approved);

    const { data, error } = await supabase
      .from("faqs")
      .select("*")
      .eq("is_approved", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_FAQS.filter((f) => f.is_approved);
    }

    return data as FaqItem[];
  } catch {
    return DEFAULT_FAQS.filter((f) => f.is_approved);
  }
}
