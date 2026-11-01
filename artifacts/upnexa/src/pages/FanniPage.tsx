import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Shield,
  Clock,
  Zap,
  MapPin,
  Wrench,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Smartphone,
  Users,
  HeadphonesIcon,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { PRODUCTION_URLS } from '@/constants/productionUrls';
import { OptimizedImage } from '@/components/media/OptimizedImage';

/** Prefer sized WebP with srcset; keep original path for OptimizedImage stem. */
function shotSrc(file: string) {
  return `/fanni_screenshots/${file}`;
}

/* ─── Screenshot data ─────────────────────────────── */
const SCREENSHOTS = [
  {
    src: shotSrc('welcome1.png'),
    label: 'اطلب تصلح أي حاجة، وانت في مكانك.',
    sub: 'تطبيق فني — خدمات الصيانة المنزلية',
  },
  {
    src: shotSrc('welcome2.png'),
    label: 'كل الخدمات في جيبك',
    sub: 'سريع، موثوق، وفي متناول يدك',
  },
  {
    src: shotSrc('login.png'),
    label: 'اطلب تصلح أي حاجة، وانت في مكانك.',
    sub: 'تسجيل دخول آمن بـ Google أو بكلمة المرور',
  },
  {
    src: shotSrc('orders-home.png'),
    label: 'في أقل من دقيقة، وطلبك حايكون وصل لأقرب فني حواليك',
    sub: 'خدمة سريعة وموثوقة في متناول يدك',
  },
  {
    src: shotSrc('orders-list.png'),
    label: 'مش هاتحتار تجيب سباك منين دلوقتي. اطلبه وانت في مكانك...',
    sub: 'تتبع طلباتك الحالية والسابقة بسهولة تامة',
  },
  {
    src: shotSrc('location-picker.png'),
    label: 'لو كنت عميل عندك مشكلة — أو حتى صنايعي ويدور على باب رزق',
    sub: 'اختر منطقتك وابدأ فوراً',
  },
  {
    src: shotSrc('location-map.png'),
    label: 'حدد مكانك عالخريطة، واطلب أي صنايعي يجيلك حالاً...',
    sub: 'تحديد دقيق عبر GPS مع ملء تلقائي لاسم الشارع',
  },
  {
    src: shotSrc('tech-location.png'),
    label: 'الفني يصلك أينما كنت',
    sub: 'تتبع مكان الفني لحظة بلحظة على الخريطة',
  },
  {
    src: shotSrc('tech-tracker.png'),
    label: 'تابع حالة طلبك في الوقت الفعلي',
    sub: 'شفافية كاملة من قبول الطلب حتى إتمام الخدمة',
  },
];

function webpFallback(src: string) {
  return src.replace(/\.(png|jpe?g)$/i, '.webp');
}

function shotSrcSet(src: string) {
  const stem = src.replace(/\.(png|jpe?g)$/i, '');
  return [360, 540, 720].map((w) => `${stem}-${w}w.webp ${w}w`).join(', ');
}

/* ─── Feature cards ───────────────────────────────── */
const FEATURES = [
  {
    icon: Zap,
    title: 'حجز فوري في ثوانٍ',
    desc: 'في أقل من دقيقة يصلك الفني الأقرب إليك. لا انتظار، لا تعقيد.',
    glow: 'from-amber-500/20 to-orange-500/10',
  },
  {
    icon: MapPin,
    title: 'GPS & خرائط حية',
    desc: 'حدد موقعك بدقة على الخريطة وتابع الفني لحظة بلحظة حتى وصوله.',
    glow: 'from-purple-500/20 to-violet-500/10',
  },
  {
    icon: Wrench,
    title: '٨+ تخصصات في مكان واحد',
    desc: 'كهرباء، سباكة، تكييف، نجارة، دهانات، أجهزة، ومكافحة حشرات.',
    glow: 'from-amber-500/20 to-yellow-500/10',
  },
  {
    icon: Shield,
    title: 'صنايعية معتمدون وموثوقون',
    desc: 'كل فني مراجَع ومُقيَّم من عملاء حقيقيين. جودة مضمونة في كل زيارة.',
    glow: 'from-emerald-500/20 to-teal-500/10',
  },
];

/* ─── Trust badges ────────────────────────────────── */
const BADGES = [
  { icon: HeadphonesIcon, label: 'دعم ٢٤/٧', sub: 'دائماً معك' },
  { icon: Users, label: '+٥٠٠ فني', sub: 'معتمد ومُدرَّب' },
  { icon: Clock, label: 'حجز فوري', sub: 'ضمان الاستجابة' },
  { icon: Smartphone, label: 'iOS & Android', sub: 'متاح على المنصتين' },
];

export function FanniPage() {
  const [slide, setSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* scroll to top on mount */
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  /* autoplay carousel */
  useEffect(() => {
    if (!autoplay) return;
    intervalRef.current = setInterval(() => {
      setSlide((s) => (s + 1) % SCREENSHOTS.length);
    }, 3200);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoplay, slide]);

  const prev = () => {
    setAutoplay(false);
    setSlide((s) => (s - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
  };
  const next = () => {
    setAutoplay(false);
    setSlide((s) => (s + 1) % SCREENSHOTS.length);
  };

  return (
    <div
      className="product-shell product-shell-fanni min-h-screen"
      dir="rtl"
    >
      {/* Ambient background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div
          className="absolute -top-32 left-1/2 h-[50rem] w-[50rem] -translate-x-1/2 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,159,28,0.6) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute top-1/2 -right-32 h-[35rem] w-[35rem] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(91,77,255,0.7) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 h-[30rem] w-[30rem] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(255,159,28,0.5) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10">

        {/* ── Hero ── */}
        <section className="mx-auto grid max-w-screen-2xl items-center gap-12 px-5 pb-12 pt-10 md:px-12 md:pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.6 }}>

            {/* Logo + name */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-14 w-14 overflow-hidden rounded-2xl border border-amber-400/30 bg-white p-1.5 shadow-lg">
                <OptimizedImage
                  src="/assets/icons/Fanni_Clean_Icon.png"
                  alt=""
                  widths={[64, 128, 256]}
                  sizes="56px"
                  width={56}
                  height={56}
                  priority
                  className="h-full w-full object-contain"
                  draggable={false}
                />
              </div>
              <div>
                <p className="font-cairo text-2xl font-extrabold leading-tight text-ink-900 dark:text-white">فني</p>
                <p className="text-sm text-amber-700 dark:text-amber-400/80">خدمات الصيانة المنزلية</p>
              </div>
            </div>

            {/* Eyebrow */}
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              <Star className="h-3 w-3 fill-amber-400" />
              التطبيق الأكثر ثقة في مصر
            </span>

            {/* Headline */}
            <h1 className="font-cairo mt-5 text-4xl font-black page-title leading-[1.618] text-ink-900 dark:text-white md:text-5xl lg:text-6xl">
              في أقل من{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-amber-400">دقيقة،</span>
                <span className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-amber-400/30" />
              </span>
              <br />
              وطلبك حايكون وصل
              <br className="hidden sm:block" />
              <span className="gradient-text-fanni"> لأقرب فني حواليك</span>
            </h1>

            <p className="font-cairo mt-5 max-w-2xl text-lg leading-relaxed text-ink-600 dark:text-white/70">
              من السباكة للكهرباء للتكييف للنجارة — كل خدمات الصيانة المنزلية في تطبيق واحد.
              اطلب وانت في مكانك، والفني يجيلك حالاً.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#تحميل-التطبيق"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]"
              >
                <Smartphone className="h-4 w-4" />
                حمّل التطبيق الآن
              </a>
              <a
                href="#لقطات-الشاشة"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-white/20 bg-ink-100 dark:bg-white/5 px-7 py-3.5 text-sm font-bold text-ink-900 dark:text-white transition-all hover:bg-ink-100 dark:bg-white/10"
              >
                <Star className="h-4 w-4 text-amber-400" />
                شاهد لقطات الشاشة
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative flex min-w-0 justify-center"
            aria-label="معاينة تطبيق فني"
          >
            <div className="absolute inset-x-10 top-12 h-3/4 rounded-full bg-amber-400/10 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2.25rem] border border-amber-300/20 bg-[#0b1727] p-2 shadow-[0_28px_80px_-32px_rgba(245,158,11,0.55)]">
              <OptimizedImage
                src="/fanni_screenshots/app-hero.png"
                alt="واجهة تطبيق فني لتحديد الموقع ومتابعة طلبات الصيانة"
                widths={[360, 540, 720]}
                sizes="(max-width: 768px) 85vw, 380px"
                width={720}
                height={1280}
                priority
                className="golden-fanni-preview w-auto max-w-full rounded-[1.75rem] object-contain"
                draggable={false}
              />
            </div>
            <div className="absolute bottom-7 start-1 rounded-2xl border border-amber-300/20 bg-[#101c2b]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:start-6">
              <p className="font-cairo text-xs font-bold text-amber-200">فني موثوق قريب منك</p>
              <p className="font-cairo mt-1 text-[11px] text-white/55">تابع طلب الصيانة خطوة بخطوة</p>
            </div>
          </motion.div>
        </section>

        {/* ── Trust badges ── */}
        <section className="px-5 pb-12 md:px-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {BADGES.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="trust-badge-card rounded-2xl border border-ink-200/70 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400/15 text-amber-400">
                  <b.icon className="h-5 w-5" />
                </span>
                <p className="font-cairo text-sm font-bold text-ink-900 dark:text-white">{b.label}</p>
                <p className="text-xs text-ink-500 dark:text-white/50">{b.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section id="الميزات" className="px-5 pb-16 md:px-12 max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="font-cairo text-2xl font-black text-ink-900 dark:text-white md:text-3xl">لماذا تختار فني؟</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">مميزات صُمِّمت لتجعل حياتك أسهل</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="group relative title-fit-card overflow-visible rounded-2xl border border-ink-200 dark:border-[#3B1D66] bg-white dark:bg-white/[0.03] transition-all hover:border-amber-400/30 hover:bg-ink-100/80 dark:bg-white/[0.06]"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.glow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 shadow-[0_0_20px_-5px_rgba(255,159,28,0.5)]">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-cairo text-base font-bold text-ink-900 dark:text-white">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-white/55">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Service chips */}
          <div className="mt-8 rounded-2xl border border-ink-200 dark:border-[#3B1D66] bg-white dark:bg-white/[0.03] p-5">
            <p className="font-cairo mb-4 text-center text-sm font-bold text-ink-600 dark:text-white/70">الخدمات المتاحة</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['⚡ كهرباء', '🔧 سباكة', '❄️ تكييف', '🪵 نجارة', '🎨 دهانات', '🏠 أجهزة منزلية', '🐛 مكافحة حشرات', '🧱 أرضيات'].map((s) => (
                <span key={s} className="rounded-full border border-amber-400/20 bg-amber-400/[0.08] px-4 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Screenshots carousel ── */}
        <section id="لقطات-الشاشة" className="pb-16 max-w-5xl mx-auto">
          <div className="mb-8 px-5 text-center md:px-12">
            <p className="font-cairo text-2xl font-black text-ink-900 dark:text-white md:text-3xl">لقطات من داخل التطبيق</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">تجربة مصممة بعناية لك ولكل صنايعي</p>
          </div>

          {/* Phone frame */}
          <div className="relative mx-auto max-w-sm px-5">
            <div className="relative h-[540px] w-full overflow-hidden rounded-[2.8rem] border-[3px] border-ink-200/80 dark:border-white/15 bg-white dark:bg-[#0B0518] shadow-[0_0_80px_-20px_rgba(255,159,28,0.35),0_0_160px_-40px_rgba(91,77,255,0.25)] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={webpFallback(SCREENSHOTS[slide].src)}
                  srcSet={shotSrcSet(SCREENSHOTS[slide].src)}
                  sizes="(max-width: 640px) 80vw, 320px"
                  alt=""
                  width={720}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            {/* Caption */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`cap-${slide}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-5 text-center min-h-[3.5rem] flex flex-col justify-center"
              >
                <p className="font-cairo text-base font-bold text-ink-900 dark:text-white leading-snug">{SCREENSHOTS[slide].label}</p>
                <p className="mt-1 text-xs text-ink-500 dark:text-white/50">{SCREENSHOTS[slide].sub}</p>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink-200/80 dark:border-white/15 bg-ink-100 dark:bg-white/5 text-ink-600 dark:text-white/70 transition hover:bg-ink-100 dark:hover:bg-white/15 hover:text-ink-900 dark:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="flex gap-1.5">
                {SCREENSHOTS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setAutoplay(false); setSlide(i); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/25'}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink-200/80 dark:border-white/15 bg-ink-100 dark:bg-white/5 text-ink-600 dark:text-white/70 transition hover:bg-ink-100 dark:hover:bg-white/15 hover:text-ink-900 dark:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="mt-6 flex gap-3 overflow-x-auto px-5 pb-2 md:px-12 scrollbar-hide">
            {SCREENSHOTS.map((s, i) => (
              <button
                key={i}
                onClick={() => { setAutoplay(false); setSlide(i); }}
                className={`relative shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300 ${i === slide ? 'border-amber-400 shadow-[0_0_20px_-5px_rgba(255,159,28,0.8)]' : 'border-transparent opacity-50 hover:opacity-80'}`}
              >
                <img
                  src={webpFallback(s.src)}
                  srcSet={shotSrcSet(s.src)}
                  sizes="64px"
                  alt=""
                  width={64}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-16 object-contain bg-black/20"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </section>

        {/* ── Value props checklist ── */}
        <section className="px-5 pb-16 md:px-12 max-w-5xl mx-auto">
          <div
            className="rounded-3xl border border-ink-200 dark:border-[#3B1D66] bg-white dark:bg-white/[0.03] p-8"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
          >
            <p className="font-cairo mb-6 text-xl font-black text-ink-900 dark:text-white">كل ما تحتاجه في تطبيق واحد</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                'تسجيل دخول سريع بـ Google',
                'تتبع حي لمكان الفني على الخريطة',
                'اختيار موقعك بدقة عبر GPS',
                'إلغاء الطلب في أي وقت بضغطة واحدة',
                'عرض الطلبات الحالية والسابقة',
                'واجهة ثنائية اللغة (عربي / إنجليزي)',
                'خدمة عملاء متاحة على مدار الساعة',
                'فنيون معتمدون ومُقيَّمون من عملاء حقيقيين',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-ink-700 dark:text-white/75">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Download CTA ── */}
        <section
          id="تحميل-التطبيق"
          className="relative mx-5 mb-16 overflow-visible rounded-3xl p-12 text-center md:mx-12 md:p-16 max-w-5xl lg:mx-auto"
          style={{
            background: 'linear-gradient(135deg, #FF9F1C22 0%, #5B4DFF22 100%)',
            border: '1px solid rgba(255,159,28,0.2)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 60px -20px rgba(255,159,28,0.3)' }}
          />

          <p className="font-cairo relative text-3xl font-black text-ink-900 dark:text-white md:text-4xl">
            جاهز تجرب فني؟
          </p>
          <p className="font-cairo relative mt-3 text-base text-ink-500 dark:text-white/60">
            الإصدار الرسمي المعتمد (APK) {PRODUCTION_URLS.apkVersionLabel} — {PRODUCTION_URLS.apkSizeLabelAr}
          </p>

          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={PRODUCTION_URLS.webLoginUrl}
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.5)]"
            >
              <Smartphone className="h-6 w-6" />
              <div className="text-right">
                <p className="text-xs font-normal opacity-70">افتح على الويب</p>
                <p className="text-sm font-extrabold">app.upnexa-eg.com</p>
              </div>
            </a>

            <a
              href={PRODUCTION_URLS.apkDownloadUrl}
              download="fanni.apk"
              className="inline-flex items-center gap-3 rounded-2xl bg-amber-400 px-6 py-3.5 font-bold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]"
            >
              <Smartphone className="h-6 w-6" />
              <div className="text-right">
                <p className="text-xs font-normal opacity-70">تحميل APK</p>
                <p className="text-sm font-extrabold">fanni.apk</p>
              </div>
            </a>
          </div>

          <p className="relative mt-6 text-xs text-ink-500 dark:text-white/35">
            © 2026 Fanni App — جميع الحقوق محفوظة. مُطوَّر بواسطة UpNexa.
          </p>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-ink-200/60 dark:border-white/[0.06]">
        <Footer />
      </div>
    </div>
  );
}
