export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Quote Sent"
  | "Booked"
  | "Completed"
  | "Closed";

export interface BusinessSettings {
  id?: string;
  business_name: string;
  tagline: string;
  city: string;
  country: string;
  instagram_url: string;
  instagram_handle: string;
  /** Editable placeholders — null/empty until verified by owner in Admin */
  address_line: string | null;
  phone: string | null;
  email: string | null;
  opening_hours: string | null;
  google_maps_embed_url: string | null;
  google_directions_url: string | null;
  /** Optional verified Google rating badge — hidden when null */
  google_rating: number | null;
  google_review_count: number | null;
  hero_headline: string;
  hero_description: string;
  hero_highlights: string[];
  hero_image_url: string;
  about_headline: string;
  about_intro: string;
  about_philosophy: string;
  about_approach: string;
  about_image_url: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  full_description: string;
  included_items: string[];
  ideal_for: string;
  image_url: string;
  image_alt: string;
  is_confirmed: boolean;
  display_order: number;
}

export interface GalleryProject {
  id: string;
  title: string;
  vehicle_name: string;
  category: string;
  description: string;
  image_url: string;
  image_alt: string;
  is_featured: boolean;
  featured_slot: number | null;
  is_published: boolean;
  display_order: number;
}

export interface ReviewItem {
  id: string;
  author_name: string;
  author_initial: string;
  avatar_url: string | null;
  rating: number;
  review_text: string;
  review_date_label: string;
  source: "Google" | "Direct";
  is_verified: boolean;
  is_published: boolean;
  thumbnail_urls: string[];
  created_at: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  featured_image_url: string;
  featured_image_alt: string;
  seo_title: string;
  seo_description: string;
  is_published: boolean;
  published_at: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  is_approved: boolean;
  display_order: number;
}

export interface QuoteEnquiry {
  id: string;
  reference_code: string;
  status: EnquiryStatus;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: string;
  vehicle_type: string;
  vehicle_colour: string;
  requested_service_slug: string;
  requested_service_name: string;
  service_scope: "Interior" | "Exterior" | "Both";
  vehicle_condition: string;
  additional_requirements: string | null;
  uploaded_image_urls: string[];
  preferred_date: string | null;
  preferred_time: string | null;
  appointment_notes: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  contact_preference: "Email" | "Phone" | "WhatsApp" | "Either";
  consent_given: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}
