# MONIZA YACHT — Admin CMS update

This update keeps the existing public-site design and adds easier content management.

## What changed

- Replace the homepage hero, yacht-section and location-section images from `/admin` (upload or paste an image URL, preview, then save).
- Edit the main page headings, descriptions, navigation labels and footer copy in separate English and Turkish fields.
- Switch the admin language selector to choose which language's fields you are editing.
- Continue managing packages, services, occasions, add-ons, gallery images and testimonials in their existing sections.
- Keep existing Supabase authentication and admin-role policies.

## Apply the update

1. Back up the current repository/project first.
2. In the **MONIZA Supabase project** (not the NOVEX project), open SQL Editor.
3. Run `supabase/cms-upgrade.sql` once. It only adds missing columns to `site_settings` and preserves current content.
4. Replace the project source with this updated project, keeping your existing `.env` values.
5. Confirm the environment variables are:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```

6. Install dependencies and build/deploy as usual:

   ```bash
   npm install
   npm run build
   ```

7. Sign in at `/admin`, open **Website settings**, edit English and Turkish content separately, upload replacement section images, and press **Save changes**.

## Important

- Do not run this SQL against the shared NOVEX Supabase project. Use the dedicated MONIZA project only.
- The publishable/anon key is intended for frontend use. Never put a `service_role` key in `.env` or browser code.
- Storage uploads use the existing `moniza-media` bucket. The bucket and its policies are created by the original `supabase/schema.sql` setup. If that bucket does not exist in this project, run the storage section from the original schema first.
- This environment did not have the project npm dependencies installed, and package installation timed out, so a production build could not be verified here. Run `npm run build` in your project environment before deploying.
