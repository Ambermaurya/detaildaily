# DetailDaily — Automotive Detailing & Advanced Valeting

Production Next.js (App Router + TypeScript + Tailwind CSS) web application for **DetailDaily** (Telford, United Kingdom).

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Supabase project keys (plus optional Resend API key for owner email notifications):
   ```bash
   cp .env.example .env.local
   ```

3. **Initialize Supabase schema & storage:**
   - Open your Supabase SQL Editor and run `supabase/schema.sql`.
   - Create an Auth user in Supabase Authentication, then insert their `user_id` and `email` into `public.admin_profiles` with `role = 'admin'`.

4. **Run development server or production build:**
   ```bash
   npm run dev
   ```
   Verify production compilation:
   ```bash
   npm run build
   ```

## Replacing Studio Placeholder Photos

Placeholder SVGs live in `public/images/`. Replace them with DetailDaily's genuine workshop and Instagram photographs (`https://www.instagram.com/detaildaily/`), or upload directly via the **Admin Dashboard** at `/admin`.

## Admin Access

- Sign in at `/admin/login`
- Manage quote enquiries (`New`, `Contacted`, `Quote Sent`, `Booked`, `Completed`, `Closed`), uploaded vehicle photos, confirmed services, gallery projects, verified customer reviews, blog posts, FAQs, and business contact details at `/admin`.
