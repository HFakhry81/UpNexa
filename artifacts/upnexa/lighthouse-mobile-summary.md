# Lighthouse mobile results

Emulation: mobile (Moto G Power), Lighthouse CLI against production-like builds.

## Reported live baseline (user / PageSpeed)

| Metric | Score / value |
|--------|----------------|
| Performance | 60 |
| Accessibility | 99 |
| Best Practices | 100 |
| SEO | 92 |
| FCP | 4.0 s |
| LCP | 5.6 s |
| TBT | 380 ms |
| Speed Index | 4.0 s |
| CLS | 0 |

## Local Lighthouse CLI (this PR)

| Metric | Before (live `upnexa-eg.com`) | After (local `vite preview` of this build) |
|--------|-------------------------------|--------------------------------------------|
| Performance | 73 | 93 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 2068 ms | 612 ms |
| LCP | 4901 ms | 3192 ms |
| TBT | 237 ms | 67 ms |
| Speed Index | 4921 ms | 1593 ms |
| CLS | 0 | ~0 |

### Audits cleared or reduced on the after run

- Image delivery (~575 KiB) — WebP/AVIF + responsive `srcset`
- Cache lifetimes (~614 KiB) — long-lived headers for hashed assets / images
- Render-blocking (~740 ms → cleared via deferred CSS/fonts)
- Unused JavaScript (~175 KiB → ~54 KiB) — route + Supabase code-splitting
- Legacy JavaScript — modern `build.target`
- Label / accessible-name mismatches — social + language controls
- Redundant image `alt` next to visible text
- `robots.txt` sitemap host corrected to `upnexa-eg.com`
