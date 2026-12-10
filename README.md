# MONIZA YAT / MONIZA YACHT

A bilingual (Turkish / English) single-company luxury yacht website for one yacht, with a protected admin area, reservation enquiries and a persistent WhatsApp contact button.

## Stack
- React + TypeScript + Vite
- Supabase Auth, Postgres and Storage-ready image URLs
- Cloudflare Pages compatible static build

## Run locally
1. Install Node.js LTS.
2. Copy `.env.example` to `.env` and add your Supabase project URL and anon key.
3. Install and start:
   ```bash
   npm install
   npm run dev
   ```
4. Production build:
   ```bash
   npm run build
   ```

## Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication > Providers, keep Email enabled and disable public sign-ups.
4. In Authentication > Users, create the private admin account(s) manually.
5. Copy Project URL and anon/public key into `.env`.
6. In `.env`, set `VITE_WHATSAPP_NUMBER` in international format without `+`, spaces or dashes, e.g. `905XXXXXXXXX`.
7. Optional: create a public Storage bucket named `moniza-media` and upload the yacht hero/gallery images. Paste their public URLs into the Yacht details admin page.

## Admin
- Visit `/admin` (or click Admin Login in the footer).
- Sign in using an account created manually in Supabase Authentication.
- Manage the single yacht profile and reservation enquiries.
- No tenant creation, company registration, subscriptions or multi-company features exist.

## Cloudflare Pages deployment
- Push this folder to GitHub.
- Create a Cloudflare Pages project and connect the repository.
- Build command: `npm run build`
- Build output directory: `dist`
- Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` and `VITE_WHATSAPP_NUMBER` as build environment variables.
- Add a `public/_redirects` file containing `/* /index.html 200` if you later add client-side routes beyond `/admin`.

## Important before launch
- Replace the sample yacht images with MONIZA's actual yacht photography.
- Set the company's WhatsApp number, phone, email and location in the admin panel.
- Confirm yacht capacity, length, cabins and crew figures before publishing.
- Add the final privacy notice / KVKK text and cookie notice appropriate to the business.
- The current reservation flow stores enquiries in Supabase. It does not automatically confirm a booking or collect payment.
