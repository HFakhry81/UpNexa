# Fanni Web Deployment

## Local development

From the repository root:

```powershell
pnpm install
pnpm --filter @workspace/mobile run dev:web
```

## Production build

Set the production API URL before building:

```powershell
$env:EXPO_PUBLIC_DOMAIN="app.upnexa-eg.com"
$env:EXPO_PUBLIC_API_URL="https://api.upnexa-eg.com"
pnpm --filter @workspace/mobile run build:web
```

The deployable files are generated in `artifacts/mobile/dist-web/`.
Upload the contents of that directory to `/var/www/fanni-web/` on the server. Keep `index.html`, `fanni.apk`, `_expo/`, `assets/`, `favicon.ico`, and `metadata.json` directly under that directory.

Nginx must serve the directory and provide the Expo Router fallback:

```nginx
server {
    listen 80;
    server_name app.upnexa-eg.com;
    root /var/www/fanni-web;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /_expo/ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
```

For HTTPS, the `443` server block must use the same `root /var/www/fanni-web;` and fallback.
