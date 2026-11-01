# قانون معماريّة الإنتاج — upnexa-eg.com

هذا المستند هو **مصدر الحقيقة** لروابط الإنتاج. أي تغيير على الدومينات أو مسارات النشر العامة يجب أن يحدّث هذا الملف أولاً، ثم الكود والقوالب.

التطوير مسموح بـ **تعديل وإضافة فقط**: لا حذف مسارات منشورة، لا إعادة تسمية ملفات عامة يعتمد عليها الإنتاج، لا نقل عقد الـ API من تحت `/api`.

## الروابط القانونية (مُثبتة من الإنتاج)

| الدور | الرابط |
|------|--------|
| الموقع التسويقي | `https://upnexa-eg.com` |
| تطبيق الويب (فني) | `https://app.upnexa-eg.com` |
| دخول الويب | `https://app.upnexa-eg.com/login` |
| تحميل APK الرسمي | `https://app.upnexa-eg.com/fanni.apk` |
| API origin | `https://api.upnexa-eg.com` |
| صحة API | `https://api.upnexa-eg.com/api/healthz` |
| شروط العملاء | `https://upnexa-eg.com/terms-client.html` |
| شروط الفنيين | `https://upnexa-eg.com/terms-tech.html` |

ملاحظات:

- صفحة التسويق `/products/fanni` يجب أن تشير إلى **APK** على `app.upnexa-eg.com/fanni.apk` وإلى ويب الدخول `/login`.
- قد يوجد نسخة من الملف على `https://upnexa-eg.com/fanni.apk`؛ الرابط القانوني في الواجهة يبقى `https://app.upnexa-eg.com/fanni.apk`.
- مسارات الصفحات التسويقية نسبية وثابتة: `/`, `/about`, `/about-us`, `/contact`, `/services`, `/services/:slug`, `/products`, `/products/fanni`, `/products/spendy`, `/products/mawsed`.

## فصل الـ hosts

| Host | المحتوى |
|------|---------|
| `upnexa-eg.com` | موقع Vite التسويقي + الشروط + أصول عامة |
| `app.upnexa-eg.com` | Expo web export لفني + ملف `fanni.apk` الحقيقي |
| `api.upnexa-eg.com` | Node/PM2 — كل المسارات تحت `/api` |

لا تدمج API داخل هوست التسويق أو تجعل `fanni.apk` يمر عبر SPA fallback (`index.html`).

## قواعد متغيرات البيئة

| المتغير | القيمة القانونية | لماذا |
|---------|------------------|-------|
| `EXPO_PUBLIC_API_URL` | `https://api.upnexa-eg.com` | الكود يضيف `/api/...` — ممنوع لاحقة `/api` |
| `VITE_API_URL` | `https://api.upnexa-eg.com/api` | نموذج التواصل يستدعي `${VITE_API_URL}/contact` |
| `VITE_APP_URL` / `WEB_BASE_URL` | `https://app.upnexa-eg.com` | تطبيق الويب |
| `VITE_APK_DOWNLOAD_URL` | `https://app.upnexa-eg.com/fanni.apk` | زر التحميل الرسمي |
| `EXPO_PUBLIC_DOMAIN` | `app.upnexa-eg.com` | هوست الويب/الديبلينك — ليس بديل API |
| `API_BASE_URL` | `https://api.upnexa-eg.com` | أصل الـ API بدون مسار |

محلياً فقط يُسمح بـ `localhost` / منافذ التطوير في `.env` و`.env.local` — لا تُنسخ إلى بناء الإنتاج.

## مصدر الكود الموحّد

- تسويق: `artifacts/upnexa/src/constants/productionUrls.ts`
- هوية التطبيق: `artifacts/mobile/constants/appIdentity.ts`
- شروط الموبايل: `artifacts/mobile/utils/terms.ts`
- قاعدة Cursor: `.cursor/rules/production-architecture.mdc`

## كاش الأصول الثابتة (التسويق)

الأصول ذات الهاش تحت `/assets/*.js` و `/assets/*.css` يجب أن تُخدم بـ:

`Cache-Control: public, max-age=31536000, immutable`

الصور (webp/avif/png/jpg/svg) بـ `max-age=2592000` على الأقل. مرجع Nginx: `artifacts/upnexa/deploy/nginx-marketing.conf`. ملف `_headers` يُنسخ مع بناء Vite للاستضافات التي تدعمه.

`robots.txt` يجب أن يشير إلى `https://upnexa-eg.com/sitemap.xml` (وليس `upnexa.com`).

## Checklist بعد أي نشر

1. `curl -sS https://api.upnexa-eg.com/api/healthz` → `{"status":"ok"}`
2. فتح `https://upnexa-eg.com/products/fanni` — زر التحميل يصل إلى APK وليس `#`
3. `curl -sI https://app.upnexa-eg.com/fanni.apk` → ملف حزمة (ليس `text/html`)
4. `https://app.upnexa-eg.com/welcome` و `/login` يعملان مع SPA fallback
5. نموذج `/contact` يصل إلى `${VITE_API_URL}/contact` أو Supabase كما هو مضبوط
6. `curl -sI https://upnexa-eg.com/assets/<hashed>.js` → `immutable` / سنة كاش
7. `curl -s https://upnexa-eg.com/robots.txt` → Sitemap على `upnexa-eg.com`
