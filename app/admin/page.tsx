import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getAdminUser } from "@/lib/supabase/admin-auth";
import {
  getApprovedFaqs,
  getBusinessSettings,
  getConfirmedServices,
  getGalleryProjects,
  getPublishedBlogPosts,
  getPublishedReviews,
} from "@/lib/supabase/queries";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/lib/supabase/server";
import type {
  BlogPost,
  FaqItem,
  GalleryProject,
  QuoteEnquiry,
  ReviewItem,
  ServiceItem,
} from "@/lib/types";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

async function AdminContent() {
  const admin = await getAdminUser();
  if (!admin) {
    redirect("/admin/login");
  }

  const db = createServiceRoleClient() ?? (await createServerSupabaseClient());

  const [
    settings,
    fallbackServices,
    fallbackGallery,
    fallbackReviews,
    fallbackPosts,
    fallbackFaqs,
    enquiriesRes,
    servicesRes,
    galleryRes,
    reviewsRes,
    postsRes,
    faqsRes,
  ] = await Promise.all([
    getBusinessSettings(),
    getConfirmedServices(),
    getGalleryProjects(),
    getPublishedReviews(),
    getPublishedBlogPosts(),
    getApprovedFaqs(),
    db
      ? db
          .from("quote_enquiries")
          .select("*")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: null }),
    db
      ? db
          .from("services")
          .select("*")
          .order("display_order", { ascending: true })
      : Promise.resolve({ data: null }),
    db
      ? db
          .from("gallery_projects")
          .select("*")
          .order("display_order", { ascending: true })
      : Promise.resolve({ data: null }),
    db
      ? db
          .from("reviews")
          .select("*")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: null }),
    db
      ? db
          .from("blog_posts")
          .select("*")
          .order("published_at", { ascending: false })
      : Promise.resolve({ data: null }),
    db
      ? db
          .from("faqs")
          .select("*")
          .order("display_order", { ascending: true })
      : Promise.resolve({ data: null }),
  ]);

  const enquiries = (enquiriesRes.data as QuoteEnquiry[] | null) ?? [];
  const services =
    servicesRes.data && servicesRes.data.length > 0
      ? (servicesRes.data as ServiceItem[])
      : fallbackServices;
  const gallery =
    galleryRes.data && galleryRes.data.length > 0
      ? (galleryRes.data as GalleryProject[])
      : fallbackGallery;
  const reviews =
    reviewsRes.data && reviewsRes.data.length > 0
      ? (reviewsRes.data as ReviewItem[])
      : fallbackReviews;
  const posts =
    postsRes.data && postsRes.data.length > 0
      ? (postsRes.data as BlogPost[])
      : fallbackPosts;
  const faqs =
    faqsRes.data && faqsRes.data.length > 0
      ? (faqsRes.data as FaqItem[])
      : fallbackFaqs;

  return (
    <AdminDashboard
      adminEmail={admin.email}
      initialSettings={settings}
      initialEnquiries={enquiries}
      initialServices={services}
      initialGallery={gallery}
      initialReviews={reviews}
      initialPosts={posts}
      initialFaqs={faqs}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#080808] flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#A6A6A6]">
          Verifying Admin Access...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
