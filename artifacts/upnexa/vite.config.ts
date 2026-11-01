import path from 'path';
import { fileURLToPath } from 'url';
import react from '@vitejs/plugin-react';
import { defineConfig, type UserConfig, type PluginOption } from 'vite';

// 1. تحديد المجلد الحالي بشكل متوافق مع أنظمة التشغيل
const __dirname =
  import.meta.dirname ?? path.dirname(fileURLToPath(import.meta.url));

// 2. تعيين القيم الافتراضية للبورت والمسار
const rawPort = process.env.PORT || '5173';
const port = Number(rawPort) > 0 ? Number(rawPort) : 5173;

const basePath = process.env.BASE_PATH || '/';
const isReplit = process.env.REPL_ID !== undefined;

const previewCacheHeaders: PluginOption = {
  name: 'upnexa-preview-cache-headers',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url?.split('?')[0] ?? '';
      if (/\.(?:js|css)$/.test(url) && /-[A-Za-z0-9_-]{6,}\.(?:js|css)$/.test(url)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (/\.(?:webp|avif|png|jpe?g|svg|woff2?)$/i.test(url)) {
        res.setHeader('Cache-Control', 'public, max-age=2592000');
      } else if (url === '/robots.txt' || url === '/sitemap.xml' || url === '/site.webmanifest') {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
      next();
    });
  },
};

/** Defer built CSS so it is not render-blocking; critical shell lives in index.html. */
const deferStylesheets: PluginOption = {
  name: 'upnexa-defer-stylesheets',
  enforce: 'post',
  transformIndexHtml(html) {
    return html.replace(
      /<link([^>]*rel=["']stylesheet["'][^>]*href=["'][^"']*assets\/[^"']+\.css["'][^>]*)>/g,
      (_match, attrs: string) =>
        `<link${attrs.replace(/\s*\/?>$/, '')} media="print" onload="this.media='all'"><noscript><link${attrs}></noscript>`,
    );
  },
};

export default defineConfig(async (): Promise<UserConfig> => {
  // تحديد نوع الملحقات كـ PluginOption[] لتوافق TypeScript
  const replitPlugins: PluginOption[] = [];

  if (isReplit && process.env.NODE_ENV !== 'production') {
    try {
      const { default: runtimeErrorOverlay } = await import(
        '@replit/vite-plugin-runtime-error-modal'
      );
      const { cartographer } = await import(
        '@replit/vite-plugin-cartographer'
      );
      const { devBanner } = await import('@replit/vite-plugin-dev-banner');

      replitPlugins.push(
        runtimeErrorOverlay() as PluginOption,
        cartographer({ root: path.resolve(__dirname, '..') }) as PluginOption,
        devBanner() as PluginOption,
      );
    } catch {
      // إهمال التجميل إذا لم تكن الملحقات متوفرة محلياً
    }
  }

  return {
    base: basePath,
    plugins: [react(), ...replitPlugins, previewCacheHeaders, deferStylesheets],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@assets': path.resolve(__dirname, '..', '..', 'attached_assets'),
      },
      dedupe: ['react', 'react-dom'],
    },
    root: path.resolve(__dirname),
    // Load VITE_* from monorepo root (.env.local / .env.production)
    envDir: path.resolve(__dirname, '..', '..'),
    build: {
      outDir: path.resolve(__dirname, 'dist/public'),
      emptyOutDir: true,
      // Modern targets avoid legacy polyfill bloat flagged by Lighthouse.
      target: ['es2022', 'chrome109', 'safari16', 'firefox115'],
      cssCodeSplit: true,
      modulePreload: { polyfill: false },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (id.includes('@supabase')) return 'supabase';
            if (id.includes('framer-motion')) return 'motion';
            if (id.includes('lucide-react')) return 'icons';
            // Keep React + remaining deps together to avoid circular vendor/react chunks.
            return 'vendor';
          },
        },
      },
    },
    server: {
      port,
      strictPort: Boolean(process.env.PORT),
      host: '0.0.0.0',
      allowedHosts: true,
      fs: {
        strict: true,
      },
    },
    preview: {
      port,
      host: '0.0.0.0',
      allowedHosts: true,
    },
  };
});
