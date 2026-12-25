-- ============================================================================
-- DETAILDAILY — SUPABASE DATABASE SCHEMA & ROW LEVEL SECURITY POLICIES
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Admin Role Profiles (linked to auth.users)
create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

-- Helper function to check admin privileges in RLS
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1
    from public.admin_profiles
    where user_id = auth.uid()
      and role in ('admin', 'editor')
  );
$$;

-- 2. Business Settings (single-row CMS configuration)
create table if not exists public.business_settings (
  id uuid primary key default gen_random_uuid(),
  business_name text not null default 'DetailDaily',
  tagline text not null default 'Automotive Detailing & Advanced Valeting',
  city text not null default 'Telford',
  country text not null default 'United Kingdom',
  instagram_url text not null default 'https://www.instagram.com/detaildaily/',
  instagram_handle text not null default '@detaildaily',
  address_line text,
  phone text,
  email text,
  opening_hours text,
  google_maps_embed_url text default 'https://www.google.com/maps?q=Telford,+United+Kingdom&output=embed',
  google_directions_url text default 'https://www.google.com/maps/search/?api=1&query=Telford+United+Kingdom',
  google_rating numeric(2,1),
  google_review_count integer,
  hero_headline text not null default 'PREMIUM CAR DETAILING. EVERY DETAIL MATTERS.',
  hero_description text not null default 'Professional automotive detailing and valeting in Telford. Exceptional attention to detail, quality finishes and dedicated vehicle care.',
  hero_highlights jsonb not null default '["Professional Detailing", "Attention to Every Detail", "Premium Vehicle Care"]'::jsonb,
  hero_image_url text not null default '/images/hero-studio.svg',
  about_headline text not null default 'PASSION FOR DETAIL. COMMITMENT TO QUALITY.',
  about_intro text not null default 'DetailDaily is an automotive detailing and advanced valeting studio based in Telford, United Kingdom, focused on careful vehicle preparation, surface refinement, and lasting presentation.',
  about_philosophy text not null default 'Every vehicle receives methodical, unhurried care tailored to its paintwork, trim, wheels, and cabin.',
  about_approach text not null default 'Our process starts by assessing your vehicle before agreeing on the exact detailing scope with you.',
  about_image_url text not null default '/images/about-studio.svg',
  updated_at timestamptz not null default now()
);

-- 3. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_description text not null,
  full_description text not null,
  included_items jsonb not null default '[]'::jsonb,
  ideal_for text not null default '',
  image_url text not null,
  image_alt text not null,
  is_confirmed boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Gallery Projects
create table if not exists public.gallery_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  vehicle_name text not null,
  category text not null,
  description text not null default '',
  image_url text not null,
  image_alt text not null,
  is_featured boolean not null default false,
  featured_slot integer,
  is_published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Verified Customer Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_initial text not null,
  avatar_url text,
  rating integer not null default 5 check (rating between 1 and 5),
  review_text text not null,
  review_date_label text not null,
  source text not null default 'Google' check (source in ('Google', 'Direct')),
  is_verified boolean not null default false,
  is_published boolean not null default false,
  thumbnail_urls jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 6. Blog Posts
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text not null,
  category text not null,
  featured_image_url text not null,
  featured_image_alt text not null,
  seo_title text not null,
  seo_description text not null,
  is_published boolean not null default false,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 7. FAQs
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_approved boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 8. Quote Enquiries
create table if not exists public.quote_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Quote Sent', 'Booked', 'Completed', 'Closed')),
  vehicle_make text not null,
  vehicle_model text not null,
  vehicle_year text not null,
  vehicle_type text not null,
  vehicle_colour text not null,
  requested_service_slug text not null,
  requested_service_name text not null,
  service_scope text not null check (service_scope in ('Interior', 'Exterior', 'Both')),
  vehicle_condition text not null,
  additional_requirements text,
  uploaded_image_urls jsonb not null default '[]'::jsonb,
  preferred_date text,
  preferred_time text,
  appointment_notes text,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  contact_preference text not null check (contact_preference in ('Email', 'Phone', 'WhatsApp', 'Either')),
  consent_given boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.admin_profiles enable row level security;
alter table public.business_settings enable row level security;
alter table public.services enable row level security;
alter table public.gallery_projects enable row level security;
alter table public.reviews enable row level security;
alter table public.blog_posts enable row level security;
alter table public.faqs enable row level security;
alter table public.quote_enquiries enable row level security;

-- Public read access for published content
create policy "Public read business_settings" on public.business_settings for select using (true);
create policy "Public read confirmed services" on public.services for select using (is_confirmed = true or public.is_admin());
create policy "Public read published gallery" on public.gallery_projects for select using (is_published = true or public.is_admin());
create policy "Public read published reviews" on public.reviews for select using (is_published = true or public.is_admin());
create policy "Public read published blog_posts" on public.blog_posts for select using (is_published = true or public.is_admin());
create policy "Public read approved faqs" on public.faqs for select using (is_approved = true or public.is_admin());

-- Admin write policies
create policy "Admins manage admin_profiles" on public.admin_profiles for all using (public.is_admin());
create policy "Admins manage business_settings" on public.business_settings for all using (public.is_admin());
create policy "Admins manage services" on public.services for all using (public.is_admin());
create policy "Admins manage gallery_projects" on public.gallery_projects for all using (public.is_admin());
create policy "Admins manage reviews" on public.reviews for all using (public.is_admin());
create policy "Admins manage blog_posts" on public.blog_posts for all using (public.is_admin());
create policy "Admins manage faqs" on public.faqs for all using (public.is_admin());

-- Quote Enquiries: only admins can read/update/delete; submissions go via verified server API or anon insert
create policy "Admins manage quote_enquiries" on public.quote_enquiries for all using (public.is_admin());
create policy "Public insert quote_enquiries" on public.quote_enquiries for insert with check (consent_given = true);

-- ============================================================================
-- STORAGE BUCKET FOR CUSTOMER VEHICLE PHOTOS & SITE MEDIA
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('vehicle-uploads', 'vehicle-uploads', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

create policy "Public read site-media"
on storage.objects for select
using (bucket_id = 'site-media');

create policy "Admins manage site-media"
on storage.objects for all
using (bucket_id = 'site-media' and public.is_admin());

create policy "Admins read vehicle-uploads"
on storage.objects for select
using (bucket_id = 'vehicle-uploads' and public.is_admin());
