"use client";

import {
  FileText,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Plus,
  Settings,
  Star,
  Trash2,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";
import type {
  BlogPost,
  BusinessSettings,
  EnquiryStatus,
  FaqItem,
  GalleryProject,
  QuoteEnquiry,
  ReviewItem,
  ServiceItem,
} from "@/lib/types";
import { cn, formatDate, slugify } from "@/lib/utils";

interface AdminDashboardProps {
  adminEmail: string;
  initialSettings: BusinessSettings;
  initialEnquiries: QuoteEnquiry[];
  initialServices: ServiceItem[];
  initialGallery: GalleryProject[];
  initialReviews: ReviewItem[];
  initialPosts: BlogPost[];
  initialFaqs: FaqItem[];
}

type TabKey =
  | "overview"
  | "enquiries"
  | "services"
  | "gallery"
  | "reviews"
  | "blog"
  | "settings";

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Quote Sent",
  "Booked",
  "Completed",
  "Closed",
];

export function AdminDashboard({
  adminEmail,
  initialSettings,
  initialEnquiries,
  initialServices,
  initialGallery,
  initialReviews,
  initialPosts,
  initialFaqs,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("overview");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState<BusinessSettings>(initialSettings);
  const [enquiries, setEnquiries] = useState<QuoteEnquiry[]>(initialEnquiries);
  const [selectedEnquiry, setSelectedEnquiry] = useState<QuoteEnquiry | null>(
    initialEnquiries[0] ?? null
  );
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [gallery, setGallery] = useState<GalleryProject[]>(initialGallery);
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);

  // Quick add states
  const [newServiceName, setNewServiceName] = useState("");
  const [newServiceDesc, setNewServiceDesc] = useState("");
  const [newGalleryTitle, setNewGalleryTitle] = useState("");
  const [newGalleryVehicle, setNewGalleryVehicle] = useState("");
  const [newGalleryCategory, setNewGalleryCategory] = useState("Performance Cars");
  const [newGalleryImage, setNewGalleryImage] = useState("/images/gallery-featured.jpg");
  const [newReviewAuthor, setNewReviewAuthor] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewDate, setNewReviewDate] = useState("Recently");
  const [newReviewSource, setNewReviewSource] = useState<"Google" | "Direct">(
    "Google"
  );
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("Detailing Advice");
  const [newPostExcerpt, setNewPostExcerpt] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newFaqQuestion, setNewFaqQuestion] = useState("");
  const [newFaqAnswer, setNewFaqAnswer] = useState("");

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const apiMutate = async (
    method: "POST" | "PATCH" | "DELETE",
    payload?: Record<string, unknown>,
    query?: string
  ) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin${query || ""}`, {
        method,
        headers: payload ? { "Content-Type": "application/json" } : undefined,
        body: payload ? JSON.stringify(payload) : undefined,
      });
      const json = await res.json();
      if (!res.ok) {
        notify(json.error || "Action failed.");
        return null;
      }
      return json.data ?? true;
    } catch {
      notify("Network error.");
      return null;
    } finally {
      setSaving(false);
    }
  };

  const uploadAdminImage = async (file: File, folder: string) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      notify(data.error || "Image upload failed.");
      return null;
    }
    return data.url as string;
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    const updated = await apiMutate("PATCH", {
      table: "quote_enquiries",
      id,
      data: { status, updated_at: new Date().toISOString() },
    });
    if (updated) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry((prev) => (prev ? { ...prev, status } : null));
      }
      notify(`Enquiry updated to ${status}.`);
    }
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim()) return;
    const created = await apiMutate("POST", {
      table: "services",
      data: {
        name: newServiceName.trim(),
        slug: slugify(newServiceName),
        short_description: newServiceDesc.trim(),
        full_description: newServiceDesc.trim(),
        included_items: [],
        ideal_for: "",
        image_url: "/images/service-exterior.jpg",
        image_alt: newServiceName.trim(),
        is_confirmed: true,
        display_order: services.length + 1,
      },
    });
    if (created) {
      setServices((prev) => [...prev, created]);
      setNewServiceName("");
      setNewServiceDesc("");
      notify("Service added.");
    }
  };

  const toggleServiceConfirmed = async (service: ServiceItem) => {
    const updated = await apiMutate("PATCH", {
      table: "services",
      id: service.id,
      data: { is_confirmed: !service.is_confirmed },
    });
    if (updated) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === service.id ? { ...s, is_confirmed: !s.is_confirmed } : s
        )
      );
      notify("Service visibility updated.");
    }
  };

  const handleCreateGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryVehicle.trim()) return;
    const created = await apiMutate("POST", {
      table: "gallery_projects",
      data: {
        title: newGalleryTitle.trim() || newGalleryVehicle.trim(),
        vehicle_name: newGalleryVehicle.trim(),
        category: newGalleryCategory,
        description: "",
        image_url: newGalleryImage,
        image_alt: newGalleryVehicle.trim(),
        is_featured: false,
        is_published: true,
        display_order: gallery.length + 1,
      },
    });
    if (created) {
      setGallery((prev) => [...prev, created]);
      setNewGalleryTitle("");
      setNewGalleryVehicle("");
      notify("Gallery project added.");
    }
  };

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewText.trim()) return;
    const created = await apiMutate("POST", {
      table: "reviews",
      data: {
        author_name: newReviewAuthor.trim(),
        author_initial: newReviewAuthor.trim().charAt(0).toUpperCase(),
        rating: newReviewRating,
        review_text: newReviewText.trim(),
        review_date_label: newReviewDate.trim() || "Recently",
        source: newReviewSource,
        is_verified: true,
        is_published: true,
        thumbnail_urls: [],
      },
    });
    if (created) {
      setReviews((prev) => [created, ...prev]);
      setNewReviewAuthor("");
      setNewReviewText("");
      notify("Verified review published.");
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;
    const created = await apiMutate("POST", {
      table: "blog_posts",
      data: {
        title: newPostTitle.trim(),
        slug: slugify(newPostTitle),
        category: newPostCategory,
        excerpt: newPostExcerpt.trim() || newPostContent.slice(0, 140),
        content: newPostContent.trim(),
        featured_image_url: "/images/service-exterior.jpg",
        featured_image_alt: newPostTitle.trim(),
        seo_title: `${newPostTitle.trim()} | DetailDaily`,
        seo_description: newPostExcerpt.trim() || newPostContent.slice(0, 140),
        is_published: true,
      },
    });
    if (created) {
      setPosts((prev) => [created, ...prev]);
      setNewPostTitle("");
      setNewPostExcerpt("");
      setNewPostContent("");
      notify("Blog article published.");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated = await apiMutate("PATCH", {
      table: "business_settings",
      id: settings.id,
      data: {
        address_line: settings.address_line || null,
        phone: settings.phone || null,
        email: settings.email || null,
        opening_hours: settings.opening_hours || null,
        instagram_url: settings.instagram_url,
        google_rating: settings.google_rating || null,
        google_review_count: settings.google_review_count || null,
        hero_headline: settings.hero_headline,
        hero_description: settings.hero_description,
        hero_image_url: settings.hero_image_url,
        about_image_url: settings.about_image_url,
      },
    });
    if (updated) {
      setSettings((prev) => ({ ...prev, ...updated }));
      notify("Business settings saved.");
    }
  };

  const handleCreateFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const created = await apiMutate("POST", {
      table: "faqs",
      data: {
        question: newFaqQuestion.trim(),
        answer: newFaqAnswer.trim(),
        is_approved: true,
        display_order: faqs.length + 1,
      },
    });
    if (created) {
      setFaqs((prev) => [...prev, created]);
      setNewFaqQuestion("");
      setNewFaqAnswer("");
      notify("FAQ added.");
    }
  };

  const newEnquiryCount = enquiries.filter((e) => e.status === "New").length;

  const NAV_ITEMS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    {
      key: "enquiries",
      label: `Enquiries (${enquiries.length})`,
      icon: <Inbox className="h-4 w-4" />,
    },
    { key: "services", label: "Services", icon: <Wrench className="h-4 w-4" /> },
    { key: "gallery", label: "Gallery", icon: <ImageIcon className="h-4 w-4" /> },
    { key: "reviews", label: "Reviews", icon: <MessageSquareQuote className="h-4 w-4" /> },
    { key: "blog", label: "Blog", icon: <FileText className="h-4 w-4" /> },
    { key: "settings", label: "Business & FAQs", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[#2A2A2A] bg-[#0D0D0D] p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 lg:block mb-5 lg:mb-6">
            <div>
              <BrandLogo />
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#A6A6A6] block mt-1.5">
                Owner Dashboard
              </span>
            </div>
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/"
                className="rounded-[6px] border border-[#2A2A2A] bg-[#111111] px-3 py-2 text-[11px] font-medium text-[#D5D5D5] hover:text-white"
              >
                View Site
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center justify-center rounded-[6px] border border-[#2A2A2A] bg-[#111111] p-2 text-[#A6A6A6] hover:text-white cursor-pointer"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={cn(
                  "flex items-center gap-2.5 rounded-[6px] px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer",
                  tab === item.key
                    ? "bg-white text-[#080808] font-semibold"
                    : "text-[#A6A6A6] hover:bg-[#191919] hover:text-white"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-3 pt-6 border-t border-[#2A2A2A] mt-6">
          <p className="text-[11px] text-[#A6A6A6] truncate">{adminEmail}</p>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex-1 rounded-[6px] border border-[#2A2A2A] bg-[#111111] px-3 py-2 text-center text-[11px] font-medium text-[#D5D5D5] hover:text-white"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center justify-center rounded-[6px] border border-[#2A2A2A] bg-[#111111] p-2 text-[#A6A6A6] hover:text-white cursor-pointer"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {feedback && (
          <div className="mb-6 rounded-[6px] border border-[#2A2A2A] bg-[#191919] px-4 py-3 text-xs text-white">
            {feedback}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white">
                Studio Overview
              </h1>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Manage enquiries, services, gallery projects, customer reviews,
                and DetailDaily business settings.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#A6A6A6]">
                  New Enquiries
                </p>
                <p className="font-[family-name:var(--font-sora)] text-3xl font-bold text-white mt-2">
                  {newEnquiryCount}
                </p>
              </div>
              <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#A6A6A6]">
                  Confirmed Services
                </p>
                <p className="font-[family-name:var(--font-sora)] text-3xl font-bold text-white mt-2">
                  {services.filter((s) => s.is_confirmed).length}
                </p>
              </div>
              <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#A6A6A6]">
                  Gallery Projects
                </p>
                <p className="font-[family-name:var(--font-sora)] text-3xl font-bold text-white mt-2">
                  {gallery.length}
                </p>
              </div>
              <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#A6A6A6]">
                  Published Reviews
                </p>
                <p className="font-[family-name:var(--font-sora)] text-3xl font-bold text-white mt-2">
                  {reviews.filter((r) => r.is_published).length}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-[family-name:var(--font-sora)] text-base font-semibold text-white">
                  Recent Quote Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("enquiries")}
                  className="text-xs text-[#D5D5D5] hover:text-white cursor-pointer"
                >
                  View all →
                </button>
              </div>

              {enquiries.length === 0 ? (
                <p className="text-sm text-[#A6A6A6]">
                  No quote requests received yet.
                </p>
              ) : (
                <div className="divide-y divide-[#222222]">
                  {enquiries.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-white">
                          {item.customer_name}
                        </span>
                        <span className="text-[#A6A6A6]">
                          {" "}
                          · {item.vehicle_year} {item.vehicle_make}{" "}
                          {item.vehicle_model} ({item.requested_service_name})
                        </span>
                      </div>
                      <span className="rounded bg-[#191919] border border-[#2A2A2A] px-2.5 py-1 text-xs text-[#D5D5D5]">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-3">
              <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white mb-4">
                Quote Enquiries
              </h1>
              {enquiries.length === 0 ? (
                <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 text-sm text-[#A6A6A6]">
                  No quote enquiries yet.
                </div>
              ) : (
                enquiries.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEnquiry(item)}
                    className={cn(
                      "w-full text-left rounded-lg border p-4 transition-colors cursor-pointer",
                      selectedEnquiry?.id === item.id
                        ? "border-white bg-[#191919]"
                        : "border-[#2A2A2A] bg-[#111111] hover:border-[#404040]"
                    )}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono text-[#A6A6A6]">
                        {item.reference_code}
                      </span>
                      <span className="rounded bg-[#080808] border border-[#2A2A2A] px-2 py-0.5 text-[11px] text-white">
                        {item.status}
                      </span>
                    </div>
                    <p className="font-semibold text-sm text-white">
                      {item.customer_name}
                    </p>
                    <p className="text-xs text-[#A6A6A6] mt-0.5">
                      {item.vehicle_year} {item.vehicle_make}{" "}
                      {item.vehicle_model} · {item.requested_service_name}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="lg:col-span-7">
              {selectedEnquiry ? (
                <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#222222] pb-5">
                    <div>
                      <p className="text-xs font-mono text-[#A6A6A6]">
                        {selectedEnquiry.reference_code} ·{" "}
                        {formatDate(selectedEnquiry.created_at)}
                      </p>
                      <h2 className="font-[family-name:var(--font-sora)] text-xl font-bold text-white mt-1">
                        {selectedEnquiry.customer_name}
                      </h2>
                      <p className="text-xs text-[#D5D5D5] mt-1">
                        {selectedEnquiry.customer_email} ·{" "}
                        {selectedEnquiry.customer_phone} (Prefers:{" "}
                        {selectedEnquiry.contact_preference})
                      </p>
                    </div>

                    <select
                      value={selectedEnquiry.status}
                      disabled={saving}
                      onChange={(e) =>
                        updateEnquiryStatus(
                          selectedEnquiry.id,
                          e.target.value as EnquiryStatus
                        )
                      }
                      className="h-9 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-xs font-semibold text-white"
                    >
                      {ENQUIRY_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded bg-[#080808] border border-[#222222] p-3.5">
                      <p className="uppercase tracking-[0.12em] text-[#A6A6A6] mb-1">
                        Vehicle
                      </p>
                      <p className="text-sm text-white font-medium">
                        {selectedEnquiry.vehicle_year}{" "}
                        {selectedEnquiry.vehicle_make}{" "}
                        {selectedEnquiry.vehicle_model}
                      </p>
                      <p className="text-[#A6A6A6] mt-0.5">
                        {selectedEnquiry.vehicle_type} ·{" "}
                        {selectedEnquiry.vehicle_colour}
                      </p>
                    </div>

                    <div className="rounded bg-[#080808] border border-[#222222] p-3.5">
                      <p className="uppercase tracking-[0.12em] text-[#A6A6A6] mb-1">
                        Requested Service
                      </p>
                      <p className="text-sm text-white font-medium">
                        {selectedEnquiry.requested_service_name} (
                        {selectedEnquiry.service_scope})
                      </p>
                      <p className="text-[#A6A6A6] mt-0.5">
                        Condition: {selectedEnquiry.vehicle_condition}
                      </p>
                    </div>
                  </div>

                  {selectedEnquiry.additional_requirements && (
                    <div className="text-xs">
                      <p className="uppercase tracking-[0.12em] text-[#A6A6A6] mb-1">
                        Additional Requirements
                      </p>
                      <p className="text-sm text-[#D5D5D5]">
                        {selectedEnquiry.additional_requirements}
                      </p>
                    </div>
                  )}

                  <div className="text-xs">
                    <p className="uppercase tracking-[0.12em] text-[#A6A6A6] mb-1">
                      Preferred Date & Time
                    </p>
                    <p className="text-sm text-[#D5D5D5]">
                      {selectedEnquiry.preferred_date || "Flexible"} ·{" "}
                      {selectedEnquiry.preferred_time || "Any time"}
                    </p>
                    {selectedEnquiry.appointment_notes && (
                      <p className="text-[#A6A6A6] mt-1">
                        {selectedEnquiry.appointment_notes}
                      </p>
                    )}
                  </div>

                  {selectedEnquiry.uploaded_image_urls &&
                    selectedEnquiry.uploaded_image_urls.length > 0 && (
                      <div>
                        <p className="text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-2">
                          Uploaded Vehicle Photographs
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {selectedEnquiry.uploaded_image_urls.map((url, i) => (
                            <a
                              key={i}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="relative aspect-[4/3] rounded overflow-hidden border border-[#2A2A2A] block"
                            >
                              <Image
                                src={url}
                                alt={`Customer uploaded vehicle photo ${i + 1}`}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              ) : (
                <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-8 text-sm text-[#A6A6A6]">
                  Select an enquiry on the left to inspect vehicle details and
                  uploaded photos.
                </div>
              )}
            </div>
          </div>
        )}

        {/* SERVICES */}
        {tab === "services" && (
          <div className="space-y-8">
            <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white">
              Service Management
            </h1>

            <form
              onSubmit={handleCreateService}
              className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-4"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Add Confirmed Service
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Service name"
                  value={newServiceName}
                  onChange={(e) => setNewServiceName(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Short description"
                  value={newServiceDesc}
                  onChange={(e) => setNewServiceDesc(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
              </div>
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                <Plus className="h-3.5 w-3.5" />
                Add Service
              </Button>
            </form>

            <div className="space-y-3">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-white">{svc.name}</p>
                    <p className="text-xs text-[#A6A6A6] mt-0.5">
                      {svc.short_description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleServiceConfirmed(svc)}
                      className={cn(
                        "rounded-[6px] px-3 py-1.5 text-xs font-medium border cursor-pointer",
                        svc.is_confirmed
                          ? "bg-white text-[#080808] border-white"
                          : "bg-[#080808] text-[#A6A6A6] border-[#2A2A2A]"
                      )}
                    >
                      {svc.is_confirmed ? "Confirmed / Live" : "Hidden Draft"}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await apiMutate(
                          "DELETE",
                          undefined,
                          `?table=services&id=${svc.id}`
                        );
                        if (ok) {
                          setServices((p) => p.filter((x) => x.id !== svc.id));
                          notify("Service removed.");
                        }
                      }}
                      className="text-[#A6A6A6] hover:text-white cursor-pointer"
                      aria-label={`Delete ${svc.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {tab === "gallery" && (
          <div className="space-y-8">
            <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white">
              Gallery Management
            </h1>

            <form
              onSubmit={handleCreateGallery}
              className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-4"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Add Portfolio Vehicle Photo
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Vehicle name (e.g. Porsche 911)"
                  value={newGalleryVehicle}
                  onChange={(e) => setNewGalleryVehicle(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Project title"
                  value={newGalleryTitle}
                  onChange={(e) => setNewGalleryTitle(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Category (e.g. Performance Cars)"
                  value={newGalleryCategory}
                  onChange={(e) => setNewGalleryCategory(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const url = await uploadAdminImage(f, "gallery");
                    if (url) setNewGalleryImage(url);
                  }}
                  className="text-xs text-[#A6A6A6]"
                />
                <Button type="submit" variant="primary" size="sm" disabled={saving}>
                  <Plus className="h-3.5 w-3.5" />
                  Add to Gallery
                </Button>
              </div>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-[#2A2A2A] bg-[#111111] overflow-hidden"
                >
                  <div className="relative aspect-[16/10] bg-[#080808]">
                    <Image
                      src={item.image_url}
                      alt={item.vehicle_name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {item.vehicle_name}
                      </p>
                      <p className="text-xs text-[#A6A6A6]">{item.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await apiMutate(
                          "DELETE",
                          undefined,
                          `?table=gallery_projects&id=${item.id}`
                        );
                        if (ok) {
                          setGallery((p) => p.filter((x) => x.id !== item.id));
                          notify("Project deleted.");
                        }
                      }}
                      className="text-[#A6A6A6] hover:text-white cursor-pointer"
                      aria-label={`Delete ${item.vehicle_name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {tab === "reviews" && (
          <div className="space-y-8">
            <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white">
              Verified Reviews Management
            </h1>

            <form
              onSubmit={handleCreateReview}
              className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-4"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Add Real Customer Review
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Customer name"
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Date label (e.g. 2 weeks ago)"
                  value={newReviewDate}
                  onChange={(e) => setNewReviewDate(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars
                    </option>
                  ))}
                </select>
                <select
                  value={newReviewSource}
                  onChange={(e) =>
                    setNewReviewSource(e.target.value as "Google" | "Direct")
                  }
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                >
                  <option value="Google">Google</option>
                  <option value="Direct">Direct</option>
                </select>
              </div>
              <textarea
                rows={3}
                required
                placeholder="Verbatim customer review text..."
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                className="w-full rounded-[6px] border border-[#2A2A2A] bg-[#080808] p-3 text-sm text-white"
              />
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                <Plus className="h-3.5 w-3.5" />
                Publish Verified Review
              </Button>
            </form>

            <div className="space-y-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-lg border border-[#2A2A2A] bg-[#191919] p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-white">
                        {rev.author_name}
                      </span>
                      <span className="text-xs text-[#A6A6A6]">
                        · {rev.review_date_label} · {rev.source}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-xs text-white">
                        {rev.rating}
                        <Star className="h-3 w-3 fill-white" />
                      </span>
                    </div>
                    <p className="text-xs text-[#D5D5D5]">{rev.review_text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await apiMutate(
                        "DELETE",
                        undefined,
                        `?table=reviews&id=${rev.id}`
                      );
                      if (ok) {
                        setReviews((p) => p.filter((x) => x.id !== rev.id));
                        notify("Review deleted.");
                      }
                    }}
                    className="text-[#A6A6A6] hover:text-white cursor-pointer"
                    aria-label="Delete review"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOG */}
        {tab === "blog" && (
          <div className="space-y-8">
            <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white">
              Blog Management
            </h1>

            <form
              onSubmit={handleCreatePost}
              className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-4"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                Publish New Article
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Article title"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value)}
                  className="h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
              </div>
              <input
                type="text"
                placeholder="Short summary / SEO excerpt"
                value={newPostExcerpt}
                onChange={(e) => setNewPostExcerpt(e.target.value)}
                className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
              />
              <textarea
                rows={5}
                required
                placeholder="Article body (use ### Heading for subheadings)..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="w-full rounded-[6px] border border-[#2A2A2A] bg-[#080808] p-3 text-sm text-white"
              />
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                <Plus className="h-3.5 w-3.5" />
                Publish Article
              </Button>
            </form>

            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-sm text-white">
                      {post.title}
                    </p>
                    <p className="text-xs text-[#A6A6A6] mt-0.5">
                      {post.category} · {formatDate(post.published_at)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await apiMutate(
                        "DELETE",
                        undefined,
                        `?table=blog_posts&id=${post.id}`
                      );
                      if (ok) {
                        setPosts((p) => p.filter((x) => x.id !== post.id));
                        notify("Article deleted.");
                      }
                    }}
                    className="text-[#A6A6A6] hover:text-white cursor-pointer"
                    aria-label="Delete article"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS & FAQS */}
        {tab === "settings" && (
          <div className="space-y-10">
            <form
              onSubmit={handleSaveSettings}
              className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-5"
            >
              <h1 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-white">
                Business Information & Studio Assets
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-1.5">
                    Studio Address (Telford)
                  </label>
                  <input
                    type="text"
                    value={settings.address_line ?? ""}
                    onChange={(e) =>
                      setSettings({ ...settings, address_line: e.target.value })
                    }
                    placeholder="Confirmed studio address"
                    className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={settings.phone ?? ""}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    placeholder="Confirmed phone number"
                    className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-1.5">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={settings.email ?? ""}
                    onChange={(e) =>
                      setSettings({ ...settings, email: e.target.value })
                    }
                    placeholder="Confirmed business email"
                    className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-1.5">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    value={settings.opening_hours ?? ""}
                    onChange={(e) =>
                      setSettings({ ...settings, opening_hours: e.target.value })
                    }
                    placeholder="e.g. Mon–Sat by appointment"
                    className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-1.5">
                    Verified Google Rating (Optional)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={settings.google_rating ?? ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        google_rating: e.target.value
                          ? Number(e.target.value)
                          : null,
                      })
                    }
                    placeholder="Leave blank if unverified"
                    className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#A6A6A6] mb-1.5">
                    Verified Review Count (Optional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={settings.google_review_count ?? ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        google_review_count: e.target.value
                          ? Number(e.target.value)
                          : null,
                      })
                    }
                    placeholder="Leave blank if unverified"
                    className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" size="md" disabled={saving}>
                Save Business Information
              </Button>
            </form>

            {/* FAQ Manager */}
            <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 space-y-5">
              <h2 className="font-[family-name:var(--font-sora)] text-lg font-semibold text-white">
                FAQ Management
              </h2>
              <form onSubmit={handleCreateFaq} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Question"
                  value={newFaqQuestion}
                  onChange={(e) => setNewFaqQuestion(e.target.value)}
                  className="w-full h-10 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3 text-sm text-white"
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Verified answer"
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  className="w-full rounded-[6px] border border-[#2A2A2A] bg-[#080808] p-3 text-sm text-white"
                />
                <Button type="submit" variant="outline" size="sm" disabled={saving}>
                  <Plus className="h-3.5 w-3.5" />
                  Add FAQ
                </Button>
              </form>

              <div className="divide-y divide-[#222222]">
                {faqs.map((f) => (
                  <div
                    key={f.id}
                    className="py-3 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {f.question}
                      </p>
                      <p className="text-xs text-[#A6A6A6] mt-1">{f.answer}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await apiMutate(
                          "DELETE",
                          undefined,
                          `?table=faqs&id=${f.id}`
                        );
                        if (ok) {
                          setFaqs((p) => p.filter((x) => x.id !== f.id));
                          notify("FAQ removed.");
                        }
                      }}
                      className="text-[#A6A6A6] hover:text-white cursor-pointer"
                      aria-label="Delete FAQ"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
