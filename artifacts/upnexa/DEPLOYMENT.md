# UpNexa marketing site deployment

Canonical hosts: see [`docs/PRODUCTION_ARCHITECTURE.md`](../../docs/PRODUCTION_ARCHITECTURE.md).

| Host | Role |
|------|------|
| `https://upnexa-eg.com` | This Vite marketing site |
| `https://app.upnexa-eg.com` | Fanni web + APK |
| `https://api.upnexa-eg.com` | API (`/api/...`) |

## Build

```bash
pnpm --filter @workspace/upnexa run build
```

Output: `artifacts/upnexa/dist/public/`

The build runs `scripts/optimize-images.mjs` first (WebP/AVIF + responsive widths).

## Cache headers

Origin currently serves `Cache-Control: max-age=14400` for static files, which Lighthouse flags.

Apply the reference Nginx config:

- [`deploy/nginx-marketing.conf`](./deploy/nginx-marketing.conf) — long-lived cache for hashed `/assets/*.js|css`, 30-day cache for images, no-cache HTML SPA shell.

If the host is Cloudflare Pages / Netlify-compatible, `public/_headers` is copied into the build output and sets the same policy.

## Contact form

Must keep reaching the database, email, and Supabase via `${VITE_API_URL}/contact` and the lazy-loaded Supabase client. Do not strip those paths when optimizing the bundle.
