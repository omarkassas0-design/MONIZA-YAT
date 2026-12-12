# Build fixes applied after Cloudflare log

- Removed duplicate translation object keys by separating public section labels from admin navigation labels.
- Added the missing Turkish `upload` label.
- Added `src/vite-env.d.ts` to load Vite client types for `import.meta.env`.
- Added explicit input element typing for the booking add-on checkbox collection.

The uploaded Cloudflare log showed the build stopping at TypeScript compilation. Dependency installation in this environment timed out, so this package has not been independently confirmed by a completed production build here. Run the normal Cloudflare build again after installing dependencies.
