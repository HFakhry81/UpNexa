import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays,
  Users,
  BarChart3,
  Megaphone,
  Plug,
  Building2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Star,
  Clock,
  Smartphone,
  Shield,
  Play,
  Pause,
  TrendingUp,
  HeadphonesIcon,
  Zap,
  Globe,
  Lock,
  Unlock,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { useLang } from '@/context/LanguageContext';
import { OptimizedImage } from '@/components/media/OptimizedImage';

function webpFallback(src: string) {
  return src.replace(/\.(png|jpe?g)$/i, '.webp');
}

function shotSrcSet(src: string) {
  const stem = src.replace(/\.(png|jpe?g)$/i, '');
  return [480, 768, 1080].map((w) => `${stem}-${w}w.webp ${w}w`).join(', ');
}

/* ─── Screenshot data ─────────────────────────────── */
const SCREENSHOTS = [
  {
    src: '/mawsed_screenshots/calendar.jpg',
    labelKey: 'slide1Label',
    subKey: 'slide1Sub',
  },
  {
    src: '/mawsed_screenshots/dashboard2.png',
    labelKey: 'slide2Label',
    subKey: 'slide2Sub',
  },
  {
    src: '/mawsed_screenshots/services.jpg',
    labelKey: 'slide3Label',
    subKey: 'slide3Sub',
  },
  {
    src: '/mawsed_screenshots/staff.png',
    labelKey: 'slide4Label',
    subKey: 'slide4Sub',
  },
  {
    src: '/mawsed_screenshots/schedule.jpg',
    labelKey: 'slide5Label',
    subKey: 'slide5Sub',
  },
  {
    src: '/mawsed_screenshots/booking.jpg',
    labelKey: 'slide6Label',
    subKey: 'slide6Sub',
  },
  {
    src: '/mawsed_screenshots/entity.jpg',
    labelKey: 'slide7Label',
    subKey: 'slide7Sub',
  },
];

/* ─── Sectors ─────────────────────────────────────── */
const SECTORS = [
  { emoji: '🏥', labelKey: 'badgeHospital' },
  { emoji: '🩺', labelKey: 'badgeClinic' },
  { emoji: '💇', labelKey: 'badgeSalon' },
  { emoji: '📚', labelKey: 'badgeTraining' },
  { emoji: '💪', labelKey: 'badgeGym' },
  { emoji: '🦷', label: { ar: 'عيادات أسنان', en: 'Dental Clinics' } },
  { emoji: '🧘', label: { ar: 'مراكز سبا', en: 'Spa & Wellness' } },
  { emoji: '📸', label: { ar: 'استوديوهات تصوير', en: 'Photography Studios' } },
  { emoji: '🔬', label: { ar: 'مختبرات طبية', en: 'Medical Labs' } },
  { emoji: '👶', label: { ar: 'حضانات', en: 'Nurseries' } },
  { emoji: '🐾', label: { ar: 'عيادات بيطرية', en: 'Veterinary Clinics' } },
  { emoji: '🎨', label: { ar: 'مراكز تدريب', en: 'Training Centers' } },
  { emoji: '💼', labelKey: 'badgeConsulting' },
  { emoji: '🏊', label: { ar: 'أندية رياضية', en: 'Sports Clubs' } },
] as const;

/* ─── Features ────────────────────────────────────── */
const FEATURES = [
  { icon: CalendarDays, titleKey: 'feat1Title', descKey: 'feat1Desc', glow: 'from-blue-500/25 to-cyan-500/10' },
  { icon: Users,        titleKey: 'feat2Title', descKey: 'feat2Desc', glow: 'from-purple-500/25 to-violet-500/10' },
  { icon: BarChart3,    titleKey: 'feat3Title', descKey: 'feat3Desc', glow: 'from-emerald-500/25 to-teal-500/10' },
  { icon: Megaphone,    titleKey: 'feat4Title', descKey: 'feat4Desc', glow: 'from-orange-500/25 to-amber-500/10' },
  { icon: Plug,         titleKey: 'feat5Title', descKey: 'feat5Desc', glow: 'from-pink-500/25 to-rose-500/10' },
  { icon: Building2,    titleKey: 'feat6Title', descKey: 'feat6Desc', glow: 'from-blue-500/25 to-indigo-500/10' },
] as const;

/* ─── Trust badges ────────────────────────────────── */
const BADGES = [
  { icon: HeadphonesIcon, valKey: 'stat4val', labelKey: 'stat4label' },
  { icon: TrendingUp,     valKey: 'stat1val', labelKey: 'stat1label' },
  { icon: Globe,          valKey: 'stat2val', labelKey: 'stat2label' },
  { icon: Star,           valKey: 'stat3val', labelKey: 'stat3label' },
] as const;

/* ─── Pricing Plans ───────────────────────────────── */
const PLANS = [
  { nameKey: 'planStarter', priceKey: 'planStarterPrice', periodKey: 'planStarterPeriod', featuresKey: 'planStarterFeatures', highlighted: false, lockIcon: null },
  { nameKey: 'planPro',     priceKey: 'planProPrice',     periodKey: 'planProPeriod',     featuresKey: 'planProFeatures',     highlighted: true,  lockIcon: null },
  { nameKey: 'planBusiness',priceKey: 'planBusinessPrice',periodKey: 'planBusinessPeriod',featuresKey: 'planBusinessFeatures',highlighted: false, lockIcon: null },
] as const;

/* ═══════════════════════════════════════════════════ */
export function MawsedPage() {
  const { t, isRTL } = useLang();
  const m = t.mawsedPage;
  const lang = isRTL ? 'ar' : 'en';

  const [slide, setSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  /* autoplay carousel */
  useEffect(() => {
    if (!autoplay) return;
    intervalRef.current = setInterval(() => {
      setSlide((s) => (s + 1) % SCREENSHOTS.length);
    }, 3500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [autoplay, slide]);

  const prev = () => { setAutoplay(false); setSlide((s) => (s - 1 + SCREENSHOTS.length) % SCREENSHOTS.length); };
  const next = () => { setAutoplay(false); setSlide((s) => (s + 1) % SCREENSHOTS.length); };

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setVideoPlaying(true))
        .catch((err) => {
          console.warn('Video playback notice:', err);
        });
    } else {
      videoRef.current.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <div
      className="product-shell product-shell-mawsed min-h-screen"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* ── Ambient orbs ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div className="absolute -top-32 left-1/2 h-[55rem] w-[55rem] -translate-x-1/2 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.8) 0%, transparent 70%)', filter: 'blur(90px)' }} />
        <div className="absolute top-1/3 -right-32 h-[40rem] w-[40rem] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.9) 0%, transparent 70%)', filter: 'blur(90px)' }} />
        <div className="absolute bottom-0 left-0 h-[35rem] w-[35rem] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.5) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      <div className="relative z-10">

        {/* ══════════════════════════════════════
            HERO
        ══════════════════════════════════════ */}
        <section className="mx-auto grid max-w-screen-2xl items-center gap-12 px-5 pb-12 pt-14 md:px-12 md:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

            {/* Logo + name */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-16 w-16 overflow-hidden rounded-2xl border border-blue-400/30 bg-ink-100 dark:bg-white/5 p-1.5 shadow-lg shadow-blue-500/20">
                <OptimizedImage
                  src="/assets/icons/Mawsed_Clean_Icon.png"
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
                <p className="font-cairo text-2xl font-extrabold leading-tight text-ink-900 dark:text-white">موعد <span className="text-blue-700 dark:text-blue-300 font-normal text-lg">/ Maw3ed</span></p>
                <p className="text-sm text-blue-700 dark:text-blue-300/70">{m.badge}</p>
              </div>
            </div>

            {/* Eyebrow badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-300">
              <Zap className="h-3 w-3 fill-blue-400" />
              {m.eyebrow}
            </span>

            {/* Headline */}
            <h1 className="font-cairo mt-5 text-4xl font-black page-title leading-[1.618] text-ink-900 dark:text-white md:text-5xl lg:text-6xl">
              {m.heroTitle}{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-blue-400">{m.heroTitleAccent}</span>
                <span className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-blue-400/30" />
              </span>
            </h1>

            <p className="font-cairo mt-5 max-w-2xl text-lg leading-relaxed text-ink-600 dark:text-white/65">
              {m.heroSubtitle}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#الخطط"
                className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-sm font-extrabold text-ink-900 dark:text-white shadow-[0_0_30px_-5px_rgba(37,99,235,0.8)] transition-all hover:scale-105 hover:bg-blue-400 hover:shadow-[0_0_40px_-5px_rgba(37,99,235,1)]">
                <CalendarDays className="h-4 w-4" />
                {m.ctaFree}
              </a>
              <a href="#الفيديو"
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-white/20 bg-ink-100 dark:bg-white/5 px-7 py-3.5 text-sm font-bold text-ink-900 dark:text-white transition-all hover:bg-ink-100 dark:bg-white/10">
                <Play className="h-4 w-4 text-blue-700 dark:text-blue-300" />
                {m.ctaVideo}
              </a>
            </div>

            {/* Sector chips */}
            <div className="mt-8 flex flex-wrap gap-2">
              {SECTORS.map((s, i) => {
                const label = 'labelKey' in s
                  ? (m as unknown as Record<string, string>)[s.labelKey]
                  : s.label[lang];
                return (
                  <span key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-3.5 py-1.5 text-xs font-semibold text-blue-800 dark:text-blue-200 transition hover:bg-blue-400/15">
                    <span>{s.emoji}</span> {label}
                  </span>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -28 : 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative min-w-0"
            aria-label="معاينة لوحة موعد"
          >
            <div className="absolute -inset-5 rounded-[2.5rem] bg-blue-500/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-blue-400/20 bg-[#071027] p-2 shadow-[0_25px_70px_-30px_rgba(37,99,235,0.65)]">
              <div className="flex items-center gap-2 rounded-t-[1.25rem] bg-[#0d1830] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
                <span className="mx-2 flex-1 rounded-full bg-white/[0.06] px-3 py-1 text-center text-[10px] text-white/45">maw3ed.upnexa.com</span>
              </div>
              <OptimizedImage
                src="/mawsed_screenshots/dashboard2.png"
                alt="لوحة تحكم موعد وإدارة الحجوزات"
                widths={[480, 768, 1080]}
                sizes="(max-width: 1024px) 90vw, 520px"
                width={1080}
                height={810}
                priority
                className="aspect-[4/3] w-full rounded-b-[1.1rem] object-cover object-top"
                draggable={false}
              />
            </div>
            <div className="absolute -bottom-5 -start-3 rounded-2xl border border-blue-300/20 bg-[#101d3d]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-start-5">
              <p className="font-cairo text-xs font-bold text-blue-200">الحجوزات في مكان واحد</p>
              <p className="font-cairo mt-1 text-[11px] text-white/55">إدارة سهلة من لوحة تحكم واحدة</p>
            </div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════════
            TRUST BADGES
        ══════════════════════════════════════ */}
        <section className="px-5 pb-14 md:px-12 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {BADGES.map((b, i) => (
              <motion.div key={b.valKey}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.07 }}
                className="trust-badge-card rounded-2xl border border-ink-200/70 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-400/15 text-blue-400">
                  <b.icon className="h-5 w-5" />
                </span>
                <p className="font-cairo text-xl font-black text-ink-900 dark:text-white">{(m as unknown as Record<string, string>)[b.valKey]}</p>
                <p className="text-xs text-ink-500 dark:text-white/50">{(m as unknown as Record<string, string>)[b.labelKey]}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            "موظف حجز 24/7" BANNER
        ══════════════════════════════════════ */}
        <section className="px-5 pb-14 md:px-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-visible rounded-3xl border border-blue-500/30 p-10 md:p-14"
            style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.18) 0%, rgba(99,102,241,0.12) 100%)' }}>
            <div className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 80px -20px rgba(37,99,235,0.4)' }} />
            <div className="relative flex flex-col items-center gap-4 text-center md:flex-row md:text-start md:gap-8">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-500/20 border border-blue-400/30">
                <Clock className="h-10 w-10 text-blue-400" />
              </div>
              <div>
                <p className="font-cairo text-3xl font-black text-ink-900 dark:text-white md:text-4xl">
                  {isRTL ? 'موظف حجز' : 'Booking Assistant'}{' '}
                  <span className="text-blue-400">24/7</span>
                </p>
                <p className="mt-2 text-base text-ink-500 dark:text-white/60 max-w-xl">
                  {isRTL
                    ? 'عملاؤك يحجزون على مدار الساعة — حتى وأنت نايم. موعد يستقبل الحجوزات ويؤكدها ويذكّر العملاء تلقائياً بدون أي تدخل منك.'
                    : 'Your clients book around the clock — even while you sleep. Maw3ed receives bookings, confirms them and sends automatic reminders with zero intervention from you.'}
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════════
            FEATURES
        ══════════════════════════════════════ */}
        <section id="الميزات" className="px-5 pb-16 md:px-12 max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <p className="font-cairo text-2xl font-black text-ink-900 dark:text-white md:text-3xl">{m.featuresTitle}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">{m.featuresSub}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.div key={f.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group relative title-fit-card overflow-visible rounded-2xl border border-ink-200 dark:border-blue-900/60 bg-white dark:bg-white/[0.03] transition-all hover:border-blue-400/30 hover:bg-ink-100/80 dark:bg-white/[0.06]"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}>
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.glow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400 shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-cairo text-base font-bold text-ink-900 dark:text-white">{(m as unknown as Record<string, string>)[f.titleKey]}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-white/55">{(m as unknown as Record<string, string>)[f.descKey]}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            SCREENSHOTS CAROUSEL
        ══════════════════════════════════════ */}
        <section id="لقطات-الشاشة" className="pb-16 max-w-6xl mx-auto">
          <div className="mb-10 px-5 text-center md:px-12">
            <p className="font-cairo text-2xl font-black text-ink-900 dark:text-white md:text-3xl">{m.screenshotsTitle}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">{m.screenshotsSub}</p>
          </div>

          {/* Desktop frame */}
          <div className="relative mx-auto max-w-3xl px-5">
            <div className="relative overflow-hidden rounded-[1.4rem] border-2 border-ink-200/80 dark:border-white/15 bg-white dark:bg-[#060B28] shadow-[0_0_80px_-20px_rgba(37,99,235,0.5),0_0_160px_-40px_rgba(99,102,241,0.3)]"
              style={{ aspectRatio: '16/9' }}>
              {/* Window chrome */}
              <div className="flex items-center gap-2 border-b border-ink-200/70 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-red-500/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                <span className="h-3 w-3 rounded-full bg-green-500/70" />
                <span className="mx-2 flex-1 rounded-full bg-ink-100 dark:bg-white/5 px-3 py-1 text-center text-[10px] text-ink-400 dark:text-white/30">maw3ed.youcompany.com</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={webpFallback(SCREENSHOTS[slide].src)}
                  srcSet={shotSrcSet(SCREENSHOTS[slide].src)}
                  sizes="(max-width: 768px) 90vw, 720px"
                  alt=""
                  width={1080}
                  height={608}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover object-top"
                  style={{ height: 'calc(100% - 40px)' }}
                  initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRTL ? 30 : -30 }}
                  transition={{ duration: 0.35 }}
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            {/* Caption */}
            <AnimatePresence mode="wait">
              <motion.div key={`cap-${slide}`}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-5 text-center min-h-[3.5rem] flex flex-col justify-center">
                <p className="font-cairo text-base font-bold text-ink-900 dark:text-white leading-snug">
                  {(m as unknown as Record<string, string>)[SCREENSHOTS[slide].labelKey]}
                </p>
                <p className="mt-1 text-xs text-ink-500 dark:text-white/50">
                  {(m as unknown as Record<string, string>)[SCREENSHOTS[slide].subKey]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button onClick={prev}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink-200/80 dark:border-white/15 bg-ink-100 dark:bg-white/5 text-ink-600 dark:text-white/70 transition hover:bg-ink-100 dark:hover:bg-white/15 hover:text-ink-900 dark:text-white">
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="flex gap-1.5">
                {SCREENSHOTS.map((_, i) => (
                  <button key={i} onClick={() => { setAutoplay(false); setSlide(i); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-6 bg-blue-400' : 'w-1.5 bg-white/25'}`} />
                ))}
              </div>
              <button onClick={next}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink-200/80 dark:border-white/15 bg-ink-100 dark:bg-white/5 text-ink-600 dark:text-white/70 transition hover:bg-ink-100 dark:hover:bg-white/15 hover:text-ink-900 dark:text-white">
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="mt-6 flex gap-3 overflow-x-auto px-5 pb-2 md:px-12 scrollbar-hide">
            {SCREENSHOTS.map((s, i) => (
              <button key={i} onClick={() => { setAutoplay(false); setSlide(i); }}
                className={`relative shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${i === slide ? 'border-blue-400 shadow-[0_0_20px_-5px_rgba(37,99,235,0.9)]' : 'border-transparent opacity-50 hover:opacity-80'}`}>
                <img
                  src={webpFallback(s.src)}
                  srcSet={shotSrcSet(s.src)}
                  sizes="112px"
                  alt=""
                  width={112}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-28 object-cover object-top bg-black/20"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            PROMO VIDEO
        ══════════════════════════════════════ */}
        <section id="الفيديو" className="px-5 pb-16 md:px-12 max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <p className="font-cairo text-2xl font-black text-ink-900 dark:text-white md:text-3xl">{m.promoTitle}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">{m.promoSub}</p>
          </div>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-blue-500/25 shadow-[0_0_60px_-15px_rgba(37,99,235,0.4)] bg-black">
            <video
              ref={videoRef}
              src="/mawsed_screenshots/promo.mp4"
              poster="/mawsed_screenshots/dashboard2.webp"
              className="w-full aspect-video object-contain bg-black"
              controls={videoPlaying}
              preload="metadata"
              playsInline
              onPlay={() => setVideoPlaying(true)}
              onPause={() => setVideoPlaying(false)}
              onEnded={() => setVideoPlaying(false)}
            />
            {!videoPlaying && (
              <button
                type="button"
                onClick={toggleVideo}
                aria-label="Play promo video"
                className="absolute inset-0 flex items-center justify-center bg-black/40 transition hover:bg-black/25">
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="grid h-20 w-20 place-items-center rounded-full border-2 border-white/40 bg-blue-500/90 text-ink-900 dark:text-white shadow-[0_0_40px_-5px_rgba(37,99,235,0.9)] backdrop-blur-sm transition hover:scale-110 hover:bg-blue-400">
                  <Play className="h-8 w-8 fill-white ms-1" />
                </motion.span>
              </button>
            )}
          </div>
        </section>

        {/* ══════════════════════════════════════
            VALUE CHECKLIST
        ══════════════════════════════════════ */}
        <section className="px-5 pb-16 md:px-12 max-w-6xl mx-auto">
          <div className="rounded-3xl border border-ink-200 dark:border-blue-800/50 bg-white dark:bg-white/[0.03] p-8"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}>
            <p className="font-cairo mb-6 text-xl font-black text-ink-900 dark:text-white">
              {isRTL ? 'كل ما تحتاجه في منصة واحدة' : 'Everything you need in one platform'}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(isRTL ? [
                'صفحة حجز مخصصة تحمل هويتك',
                'تأكيد الحجز تلقائياً دون تدخل',
                'تذكيرات WhatsApp للعملاء',
                'تقارير مالية يومية وشهرية',
                'إدارة أكثر من فرع من لوحة واحدة',
                'تطبيقات iOS و Android',
                'دعم RTL وعربي كامل',
                'دفع إلكتروني وعربون مسبق',
                'أكواد خصم وبرامج ولاء',
                'API للربط مع أنظمتك الداخلية',
                'إشعارات فورية للحجوزات الجديدة',
                'صلاحيات مخصصة للموظفين',
              ] : [
                'Custom booking page with your brand',
                'Auto-confirm bookings without intervention',
                'WhatsApp reminders for clients',
                'Daily & monthly financial reports',
                'Manage multiple branches from one panel',
                'iOS & Android apps',
                'Full RTL & Arabic support',
                'Online payments & advance deposits',
                'Discount codes & loyalty programs',
                'API for external integrations',
                'Instant notifications for new bookings',
                'Custom staff permissions & roles',
              ]).map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-ink-700 dark:text-white/75">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            PRICING
        ══════════════════════════════════════ */}
        <section id="الخطط" className="px-5 pb-16 md:px-12 max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <p className="font-cairo text-2xl font-black text-ink-900 dark:text-white md:text-3xl">{m.pricingTitle}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">{m.pricingSub}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {PLANS.map((plan, i) => {
              const features = (m as unknown as Record<string, string[]>)[plan.featuresKey] as string[];
              return (
                <motion.div key={plan.nameKey}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative overflow-hidden rounded-3xl border p-7 flex flex-col ${plan.highlighted
                    ? 'border-blue-400/60 bg-blue-500/10 shadow-[0_0_50px_-10px_rgba(37,99,235,0.5)]'
                    : 'border-ink-200/70 dark:border-white/[0.08] bg-white dark:bg-white/[0.03]'}`}>

                  {plan.highlighted && (
                    <div className="absolute top-4 end-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-900 dark:text-white shadow-[0_0_15px_-3px_rgba(37,99,235,0.8)]">
                        <Star className="h-2.5 w-2.5 fill-white" />
                        {m.recommended}
                      </span>
                    </div>
                  )}

                  <div>
                    <p className="font-cairo text-sm font-bold uppercase tracking-widest text-ink-500 dark:text-white/50">{(m as unknown as Record<string, string>)[plan.nameKey]}</p>
                    <div className="mt-3 flex items-end gap-1">
                      <span className="font-cairo text-4xl font-black text-ink-900 dark:text-white">{(m as unknown as Record<string, string>)[plan.priceKey]}</span>
                      {(m as unknown as Record<string, string>)[plan.periodKey] && (
                        <span className="mb-1 text-sm text-ink-400 dark:text-white/40">{(m as unknown as Record<string, string>)[plan.periodKey]}</span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 flex-1">
                    {features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm text-ink-600 dark:text-white/70">
                        {i === 0 && fi >= 4
                          ? <Lock className="h-4 w-4 shrink-0 text-ink-300 dark:text-white/25 mt-0.5" />
                          : <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${plan.highlighted ? 'text-blue-400' : 'text-blue-500/70'}`} />}
                        <span className={i === 0 && fi >= 4 ? 'text-ink-400 dark:text-white/30 line-through' : ''}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a href="#"
                    className={`mt-7 inline-flex w-full items-center justify-center rounded-2xl py-3 text-sm font-bold transition-all hover:scale-[1.02] ${plan.highlighted
                      ? 'bg-blue-500 text-ink-900 dark:text-white shadow-[0_0_25px_-5px_rgba(37,99,235,0.8)] hover:bg-blue-400'
                      : 'border border-ink-200/80 dark:border-white/15 bg-ink-100 dark:bg-white/5 text-ink-900 dark:text-white hover:bg-ink-100 dark:bg-white/10'}`}>
                    {isRTL ? 'ابدأ الآن' : 'Get started'}
                  </a>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTORS FULL
        ══════════════════════════════════════ */}
        <section className="px-5 pb-16 md:px-12 max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="font-cairo text-xl font-black text-ink-900 dark:text-white">{m.sectorsTitle}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-white/50">{m.sectorsSub}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {SECTORS.map((s, i) => {
              const label = 'labelKey' in s
                ? (m as unknown as Record<string, string>)[s.labelKey]
                : s.label[lang];
              return (
                <motion.span key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-blue-400/20 bg-blue-400/[0.06] px-5 py-3 text-sm font-semibold text-blue-100 transition hover:bg-blue-400/15 hover:border-blue-400/40">
                  <span className="text-xl">{s.emoji}</span>
                  {label}
                </motion.span>
              );
            })}
          </div>
        </section>

        {/* ══════════════════════════════════════
            FINAL CTA
        ══════════════════════════════════════ */}
        <section className="relative mx-5 mb-16 overflow-visible rounded-3xl p-12 text-center md:mx-12 md:p-20 max-w-5xl lg:mx-auto"
          style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.25) 0%, rgba(99,102,241,0.18) 100%)', border: '1px solid rgba(37,99,235,0.3)' }}>
          <div className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 80px -20px rgba(37,99,235,0.5)' }} />

          {/* Ambient glow orb */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full opacity-30"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.8) 0%, transparent 70%)', filter: 'blur(40px)' }} />

          <span className="relative inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-300 mb-6">
            <Shield className="h-3 w-3" />
            {isRTL ? 'بدون بطاقة ائتمانية' : 'No credit card required'}
          </span>

          <p className="font-cairo relative text-3xl font-black text-ink-900 dark:text-white md:text-4xl">
            {m.ctaFinalTitle}
          </p>
          <p className="font-cairo relative mt-3 text-base text-ink-500 dark:text-white/60 max-w-lg mx-auto">
            {m.ctaFinalSub}
          </p>

          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <a href="#"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-500 px-8 py-4 font-bold text-ink-900 dark:text-white shadow-[0_0_35px_-5px_rgba(37,99,235,0.9)] transition-all hover:scale-105 hover:bg-blue-400">
              <CalendarDays className="h-5 w-5" />
              {m.ctaStartFree}
            </a>
            <a href="/contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-ink-200 dark:border-white/20 bg-ink-100 dark:bg-white/5 px-8 py-4 font-bold text-ink-900 dark:text-white transition-all hover:bg-ink-100 dark:bg-white/10">
              <Smartphone className="h-5 w-5" />
              {m.ctaContact}
            </a>
          </div>

          <p className="relative mt-6 text-xs text-ink-400 dark:text-white/30">
            © 2026 Maw3ed — موعد. {isRTL ? 'جميع الحقوق محفوظة. مُطوَّر بواسطة UpNexa.' : 'All rights reserved. Powered by UpNexa.'}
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
