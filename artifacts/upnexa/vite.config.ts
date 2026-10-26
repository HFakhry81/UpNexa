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
    plugins: [react(), replitPlugins],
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