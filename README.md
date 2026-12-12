# MONIZA YACHT — Full website + CMS

React, Vite, TypeScript, Supabase and Cloudflare-compatible static build.

## Included
- English / Turkish public website for one yacht.
- Yacht details and editable hero.
- Services, occasions, packages, add-ons, gallery and testimonials.
- Booking enquiry form with add-on selection and a honeypot field.
- WhatsApp and social links; Google Maps URL editable in admin.
- Admin area at `/admin`: dashboard, website settings, CRUD content, image upload to Supabase Storage, enquiry status management.
- SQL schema, RLS policies and storage bucket setup.

## Setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. In Supabase Authentication, create the administrator account.
4. Set that user's `app_metadata.role` to `admin` using a trusted server/admin process. Never put the Supabase service-role key in the browser or in `.env` used by Vite.
5. Create `.env` from `.env.example` and fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
6. Install dependencies and run `npm run dev`. Build using `npm run build`.
7. Deploy the `dist` output using the existing Cloudflare Pages/Workers static-assets setup for your project.

## Admin security
RLS authorizes administrators only when the signed JWT contains `app_metadata.role = admin`. Do not use editable user metadata (`user_metadata`) for this purpose. Set app_metadata from Supabase dashboard or a trusted server using the service role. The service-role key must never be exposed in frontend code.

## Important content note
The initial yacht capacity, dimensions, cabin/crew values, location and social/contact information are placeholders/examples. Update them in `/admin` using verified MONIZA details before publishing. The default Google Maps link is a general Bosphorus search, not a confirmed marina/boarding point.

## Image upload
The `moniza-media` public bucket is created by the SQL script. Admin uploads are restricted by storage RLS. Images are stored in the bucket and public URLs are saved in the CMS records.

## Existing Cloudflare project
This package intentionally does not replace your existing `wrangler.toml`, Worker bindings, deployment settings or DNS. Merge the source files into the repository while preserving your working Cloudflare configuration. Configure SPA fallback so `/admin` serves `index.html`.
