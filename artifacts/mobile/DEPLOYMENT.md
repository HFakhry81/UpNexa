# Fanni Web Deployment

Canonical production hosts and env rules: **[docs/PRODUCTION_ARCHITECTURE.md](../../docs/PRODUCTION_ARCHITECTURE.md)**.

| Host | Role |
|------|------|
| `https://upnexa-eg.com` | Marketing site |
| `https://app.upnexa-eg.com` | Expo web app + official APK |
| `https://api.upnexa-eg.com` | API (`/api/...`) |

Official APK URL: `https://app.upnexa-eg.com/fanni.apk`

## Local development

From the repository root:

```powershell
pnpm install
pnpm --filter @workspace/mobile run dev:web
```

## Production build

Set production env **before** building. `EXPO_PUBLIC_API_URL` is the API **origin only** (no trailing `/api`):

```powershell
$env:EXPO_PUBLIC_DOMAIN="app.upnexa-eg.com"
$env:EXPO_PUBLIC_API_URL="https://api.upnexa-eg.com"
pnpm --filter @workspace/mobile run build:web
```

The deployable files are generated in `artifacts/mobile/dist-web/`.
Upload the contents of that directory to `/var/www/fanni-web/` on the server. Keep `index.html`, `fanni.apk`, `_expo/`, `assets/`, `favicon.ico`, and `metadata.json` directly under that directory.

Nginx must serve the directory, provide Expo Router SPA fallback, and treat **`/fanni.apk` as a real file** (never fall back to `index.html`):

```nginx
server {
    listen 80;
    server_name app.upnexa-eg.com;
    root /var/www/fanni-web;
    index index.html;

    location = /fanni.apk {
        default_type application/vnd.android.package-archive;
        add_header Content-Disposition 'attachment; filename="fanni.apk"' always;
        try_files /fanni.apk =404;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /_expo/ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
```

For HTTPS, the `443` server block must use the same `root /var/www/fanni-web;`, APK location, and SPA fallback.

API stays on `api.upnexa-eg.com` (proxy to PM2). Do not expose private storage publicly.

## Post-deploy checks

1. `curl -sS https://api.upnexa-eg.com/api/healthz`
2. Open `https://app.upnexa-eg.com/welcome`
3. `curl -sI https://app.upnexa-eg.com/fanni.apk` — must not be `text/html`
4. Marketing CTA: `https://upnexa-eg.com/products/fanni` → APK URL above
