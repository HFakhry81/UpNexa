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
  Globe,
  Download,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';

/* ─── Screenshot data ─────────────────────────────── */
const SCREENSHOTS = [
  {
    src: '/fanni_screenshots/welcome1.png',
    label: 'اطلب تصلح أي حاجة، وانت في مكانك.',
    sub: 'تطبيق فني — خدمات الصيانة المنزلية',
  },
  {
    src: '/fanni_screenshots/welcome2.png',
    label: 'كل الخدمات في جيبك',
    sub: 'سريع، موثوق، وفي متناول يدك',
  },
  {
    src: '/fanni_screenshots/login.png',
    label: 'اطلب تصلح أي حاجة، وانت في مكانك.',
    sub: 'تسجيل دخول آمن بـ Google أو بكلمة المرور',
  },
  {
    src: '/fanni_screenshots/orders-home.png',
    label: 'في أقل من دقيقة، وطلبك حايكون وصل لأقرب فني حواليك',
    sub: 'خدمة سريعة وموثوقة في متناول يدك',
  },
  {
    src: '/fanni_screenshots/orders-list.png',
    label: 'مش هاتحتار تجيب سباك منين دلوقتي. اطلبه وانت في مكانك...',
    sub: 'تتبع طلباتك الحالية والسابقة بسهولة تامة',
  },
  {
    src: '/fanni_screenshots/location-picker.png',
    label: 'لو كنت عميل عندك مشكلة — أو حتى صنايعي ويدور على باب رزق',
    sub: 'اختر منطقتك وابدأ فوراً',
  },
  {
    src: '/fanni_screenshots/location-map.png',
    label: 'حدد مكانك عالخريطة، واطلب أي صنايعي يجيلك حالاً...',
    sub: 'تحديد دقيق عبر GPS مع ملء تلقائي لاسم الشارع',
  },
  {
    src: '/fanni_screenshots/tech-location.png',
    label: 'الفني يصلك أينما كنت',
    sub: 'تتبع مكان الفني لحظة بلحظة على الخريطة',
  },
  {
    src: '/fanni_screenshots/tech-tracker.png',
    label: 'تابع حالة طلبك في الوقت الفعلي',
    sub: 'شفافية كاملة من قبول الطلب حتى إتمام الخدمة',
  },
];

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

  const webAppUrl = `${(import.meta.env.VITE_APP_URL || 'https://app.upnexa-eg.com').replace(/\/$/, '')}/login`;
  const apkDownloadUrl = import.meta.env.VITE_APK_DOWNLOAD_URL || 'https://app.upnexa-eg.com/fanni.apk';
  const apkVersion = 'v1.0.0';
  const apkFileSizeAr = '100.3 ميجابايت';
  const apkFileSizeEn = '100.3 MB';

  return (
    <div
      className="min-h-screen"
      style={{ background: 'linear-gradient(160deg, #0B0518 0%, #1A0B2E 40%, #2A124A 100%)' }}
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
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-12 md:pt-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.6 }}>

            {/* Logo + name */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-2xl border border-amber-400/30 bg-white/5 p-2 shadow-lg">
                <img src="/fanni_screenshots/logo.png" alt="فني" className="h-full w-full object-contain" draggable="false" />
              </div>
              <div>
                <p className="font-cairo text-2xl font-extrabold leading-tight text-white">فني</p>
                <p className="text-sm text-amber-400/80">خدمات الصيانة المنزلية</p>
              </div>
            </div>

            {/* Eyebrow */}
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-400">
              <Star className="h-3 w-3 fill-amber-400" />
              التطبيق الأكثر ثقة في مصر
            </span>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-200">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>الإصدار الرسمي المعتمد (APK) {apkVersion} · Official APK {apkVersion}</span>
            </div>

            {/* Headline */}
            <h1 className="product-detail-title font-cairo mt-5 text-4xl font-black leading-[1.3] tracking-tight text-white md:text-5xl lg:text-6xl">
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

            <p className="font-cairo mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
              من السباكة للكهرباء للتكييف للنجارة — كل خدمات الصيانة المنزلية في تطبيق واحد.
              اطلب وانت في مكانك، والفني يجيلك حالاً.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]"
              >
                <Globe className="h-4 w-4" />
                دخول منصة الويب
              </a>
              <a
                href={apkDownloadUrl}
                download="fanni.apk"
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-7 py-3.5 text-sm font-bold text-amber-300 transition-all hover:bg-amber-400/20"
              >
                <Download className="h-4 w-4" />
                تحميل تطبيق فني
              </a>
              <a
                href="#لقطات-الشاشة"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10"
              >
                <Star className="h-4 w-4 text-amber-400" />
                شاهد لقطات الشاشة
              </a>
            </div>
          </motion.div>
        </section>

        {/* ── Trust badges ── */}
        <section className="px-5 pb-12 md:px-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {BADGES.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07 }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] py-5 px-3 text-center backdrop-blur-sm"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400/15 text-amber-400">
                  <b.icon className="h-5 w-5" />
                </span>
                <p className="font-cairo text-sm font-bold text-white">{b.label}</p>
                <p className="text-xs text-white/50">{b.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section id="الميزات" className="px-5 pb-16 md:px-12 max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="font-cairo text-2xl font-black text-white md:text-3xl">لماذا تختار فني؟</p>
            <p className="mt-2 text-sm text-white/50">مميزات صُمِّمت لتجعل حياتك أسهل</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-[#3B1D66] bg-white/[0.03] p-6 transition-all hover:border-amber-400/30 hover:bg-white/[0.06]"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.glow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 shadow-[0_0_20px_-5px_rgba(255,159,28,0.5)]">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-cairo text-base font-bold text-white">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Service chips */}
          <div className="mt-8 rounded-2xl border border-[#3B1D66] bg-white/[0.03] p-5">
            <p className="font-cairo mb-4 text-center text-sm font-bold text-white/70">الخدمات المتاحة</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['⚡ كهرباء', '🔧 سباكة', '❄️ تكييف', '🪵 نجارة', '🎨 دهانات', '🏠 أجهزة منزلية', '🐛 مكافحة حشرات', '🧱 أرضيات'].map((s) => (
                <span key={s} className="rounded-full border border-amber-400/20 bg-amber-400/[0.08] px-4 py-1.5 text-xs font-semibold text-amber-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Screenshots carousel ── */}
        <section id="لقطات-الشاشة" className="pb-16 max-w-5xl mx-auto">
          <div className="mb-8 px-5 text-center md:px-12">
            <p className="font-cairo text-2xl font-black text-white md:text-3xl">لقطات من داخل التطبيق</p>
            <p className="mt-2 text-sm text-white/50">تجربة مصممة بعناية لك ولكل صنايعي</p>
          </div>

          {/* Phone frame */}
          <div className="relative mx-auto max-w-sm px-5">
            <div className="relative h-[540px] w-full overflow-hidden rounded-[2.8rem] border-[3px] border-white/15 bg-[#0B0518] shadow-[0_0_80px_-20px_rgba(255,159,28,0.35),0_0_160px_-40px_rgba(91,77,255,0.25)] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={SCREENSHOTS[slide].src}
                  alt={SCREENSHOTS[slide].label}
                  className="h-full w-full object-contain p-2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                  draggable="false"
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
                <p className="font-cairo text-base font-bold text-white leading-snug">{SCREENSHOTS[slide].label}</p>
                <p className="mt-1 text-xs text-white/50">{SCREENSHOTS[slide].sub}</p>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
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
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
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
                <img src={s.src} alt="" className="h-24 w-16 object-contain bg-black/20" draggable="false" />
              </button>
            ))}
          </div>
        </section>

        {/* ── Value props checklist ── */}
        <section className="px-5 pb-16 md:px-12 max-w-5xl mx-auto">
          <div
            className="rounded-3xl border border-[#3B1D66] bg-white/[0.03] p-8"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
          >
            <p className="font-cairo mb-6 text-xl font-black text-white">كل ما تحتاجه في تطبيق واحد</p>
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
                <div key={item} className="flex items-center gap-3 text-sm text-white/75">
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
          className="relative mx-5 mb-16 overflow-hidden rounded-3xl p-8 text-center md:mx-12 md:p-12 max-w-5xl lg:mx-auto"
          style={{
            background: 'linear-gradient(135deg, #FF9F1C22 0%, #5B4DFF22 100%)',
            border: '1px solid rgba(255,159,28,0.2)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 60px -20px rgba(255,159,28,0.3)' }}
          />

          <p className="font-cairo relative text-3xl font-black text-white md:text-4xl">
            جاهز تجرب فني؟
          </p>
          <p className="font-cairo relative mt-3 text-base text-white/60">
            استخدم التطبيق الآن عبر منصة الويب أو حمّل ملف APK المباشر بحجم {apkFileSizeAr} ({apkFileSizeEn})
          </p>

          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            {/* Web Platform Button */}
            <a
              href={webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.5)]"
            >
              <Globe className="h-6 w-6 text-amber-500" />
              <div className="text-right">
                <p className="text-xs font-normal opacity-70">استخدم بدون تثبيت</p>
                <p className="text-sm font-extrabold">منصة الويب المباشرة</p>
              </div>
            </a>

            {/* Direct APK Download Button */}
            <a
              href={apkDownloadUrl}
              download="fanni.apk"
              className="inline-flex items-center gap-3 rounded-2xl bg-amber-400 px-6 py-3.5 font-bold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]"
            >
              <Download className="h-6 w-6" />
              <div className="text-right">
                <p className="text-xs font-normal opacity-70">تحميل مباشر لأجهزة Android · Direct Android download</p>
                <p className="text-sm font-extrabold">تنزيل ملف APK</p>
                <p className="text-[11px] font-normal opacity-70">{apkVersion} · {apkFileSizeAr} / {apkFileSizeEn}</p>
              </div>
            </a>
          </div>

          <p className="relative mt-6 text-xs text-white/35">
            © 2026 Fanni App — جميع الحقوق محفوظة. مُطوَّر بواسطة UpNexa.
          </p>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.06]">
        <Footer />
      </div>
    </div>
  );
}