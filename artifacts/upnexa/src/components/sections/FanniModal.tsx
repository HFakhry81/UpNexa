import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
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

/* ─── Screenshot data ─────────────────────────────── */
const SCREENSHOTS = [
  {
    src: '/fanni/welcome1.png',
    label: 'اطلب تصلح أي حاجة، وانت في مكانك.',
    sub: 'تطبيق فني — خدمات الصيانة المنزلية',
  },
  {
    src: '/fanni/welcome2.png',
    label: 'كل الخدمات في جيبك',
    sub: 'سريع، موثوق، وفي متناول يدك',
  },
  {
    src: '/fanni/login.png',
    label: 'اطلب تصلح أي حاجة، وانت في مكانك.',
    sub: 'تسجيل دخول آمن بـ Google أو بكلمة المرور',
  },
  {
    src: '/fanni/orders-home.png',
    label: 'في أقل من دقيقة، وطلبك حايكون وصل لأقرب فني حواليك',
    sub: 'خدمة سريعة وموثوقة في متناول يدك',
  },
  {
    src: '/fanni/orders-list.png',
    label: 'مش هاتحتار تجيب سباك منين دلوقتي. اطلبه وانت في مكانك...',
    sub: 'تتبع طلباتك الحالية والسابقة بسهولة تامة',
  },
  {
    src: '/fanni/location-picker.png',
    label: 'لو كنت عميل عندك مشكلة — أو حتى صنايعي ويدور على باب رزق',
    sub: 'اختر منطقتك وابدأ فوراً',
  },
  {
    src: '/fanni/location-map.png',
    label: 'حدد مكانك عالخريطة، واطلب أي صنايعي يجيلك حالاً...',
    sub: 'تحديد دقيق عبر GPS مع ملء تلقائي لاسم الشارع',
  },
  {
    src: '/fanni/tech-location.png',
    label: 'الفني يصلك أينما كنت',
    sub: 'تتبع مكان الفني لحظة بلحظة على الخريطة',
  },
  {
    src: '/fanni/tech-tracker.png',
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

/* ─── Component ───────────────────────────────────── */
interface Props {
  open: boolean;
  onClose: () => void;
}

export function FanniModal({ open, onClose }: Props) {
  const [slide, setSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* autoplay carousel */
  useEffect(() => {
    if (!open || !autoplay) return;
    intervalRef.current = setInterval(() => {
      setSlide((s) => (s + 1) % SCREENSHOTS.length);
    }, 3200);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [open, autoplay, slide]);

  /* lock body scroll */
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  /* keyboard close */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  /* scroll to top on open */
  useEffect(() => {
    if (open) scrollRef.current?.scrollTo({ top: 0 });
  }, [open]);

  const prev = () => { setAutoplay(false); setSlide((s) => (s - 1 + SCREENSHOTS.length) % SCREENSHOTS.length); };
  const next = () => { setAutoplay(false); setSlide((s) => (s + 1) % SCREENSHOTS.length); };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-x-0 bottom-0 top-[2vh] z-50 mx-auto flex max-w-5xl flex-col overflow-hidden rounded-t-3xl md:inset-4 md:rounded-3xl"
            style={{
              background: 'linear-gradient(160deg, #0B0518 0%, #1A0B2E 40%, #2A124A 100%)',
              boxShadow: '0 0 120px rgba(255,159,28,0.12), 0 0 60px rgba(91,77,255,0.18), inset 0 1px 0 rgba(255,255,255,0.07)',
            }}
            dir="rtl"
          >
            {/* Ambient orbs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -top-32 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, rgba(255,159,28,0.6) 0%, transparent 70%)', filter: 'blur(80px)' }} />
              <div className="absolute -bottom-20 right-0 h-[30rem] w-[30rem] rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, rgba(91,77,255,0.7) 0%, transparent 70%)', filter: 'blur(80px)' }} />
            </div>

            {/* ── Sticky header ── */}
            <div className="relative flex shrink-0 items-center justify-between border-b border-white/[0.07] px-5 py-4 md:px-8">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-xl border border-amber-400/30 bg-white/5 p-1 shadow-lg">
                  <img src="/fanni/logo.png" alt="فني" className="h-full w-full object-contain" draggable="false" />
                </div>
                <div>
                  <p className="font-cairo text-lg font-extrabold leading-tight text-white">فني</p>
                  <p className="text-xs text-amber-400/80">خدمات الصيانة المنزلية</p>
                </div>
              </div>

              {/* Nav pills — hidden on mobile */}
              <nav className="hidden gap-1 md:flex">
                {['الميزات', 'لقطات الشاشة', 'تحميل التطبيق'].map((item) => (
                  <a key={item} href={`#fanni-${item}`}
                    className="rounded-full px-4 py-1.5 text-xs font-semibold text-white/60 transition-colors hover:bg-white/10 hover:text-white">
                    {item}
                  </a>
                ))}
              </nav>

              {/* Close */}
              <button
                onClick={onClose}
                aria-label="إغلاق"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white/60 transition-all hover:bg-white/20 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* ── Scrollable body ── */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">

              {/* ── Hero ── */}
              <section className="relative px-5 pb-12 pt-10 md:px-12 md:pt-14">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
                  {/* Eyebrow */}
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-400">
                    <Star className="h-3 w-3 fill-amber-400" />
                    التطبيق الأكثر ثقة في مصر
                  </span>

                  {/* Headline */}
                  <h2 className="font-cairo mt-5 text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
                    في أقل من{' '}
                    <span className="relative inline-block">
                      <span className="relative z-10 text-amber-400">دقيقة،</span>
                      <span className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-amber-400/30" />
                    </span>
                    <br />
                    وطلبك حايكون وصل
                    <br className="hidden sm:block" />
                    <span className="gradient-text-fanni"> لأقرب فني حواليك</span>
                  </h2>

                  <p className="font-cairo mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                    من السباكة للكهرباء للتكييف للنجارة — كل خدمات الصيانة المنزلية في تطبيق واحد.
                    اطلب وانت في مكانك، والفني يجيلك حالاً.
                  </p>

                  {/* CTAs */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href="#fanni-تحميل التطبيق"
                      className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-extrabold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]">
                      <Smartphone className="h-4 w-4" />
                      حمّل التطبيق الآن
                    </a>
                    <a href="#fanni-لقطات الشاشة"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10">
                      <Star className="h-4 w-4 text-amber-400" />
                      شاهد لقطات الشاشة
                    </a>
                  </div>
                </motion.div>
              </section>

              {/* ── Trust badges ── */}
              <section className="px-5 pb-10 md:px-12">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {BADGES.map((b, i) => (
                    <motion.div key={b.label}
                      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.07 }}
                      className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] py-5 px-3 text-center backdrop-blur-sm"
                      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}>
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
              <section id="fanni-الميزات" className="px-5 pb-14 md:px-12">
                <div className="mb-8 text-center">
                  <p className="font-cairo text-2xl font-black text-white md:text-3xl">لماذا تختار فني؟</p>
                  <p className="mt-2 text-sm text-white/50">مميزات صُمِّمت لتجعل حياتك أسهل</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {FEATURES.map((f, i) => (
                    <motion.div key={f.title}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="group relative overflow-hidden rounded-2xl border border-[#3B1D66] bg-white/[0.03] p-6 transition-all hover:border-amber-400/30 hover:bg-white/[0.06]"
                      style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}>
                      {/* bg glow */}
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
                      <span key={s} className="rounded-full border border-amber-400/20 bg-amber-400/8 px-4 py-1.5 text-xs font-semibold text-amber-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── Screenshots carousel ── */}
              <section id="fanni-لقطات الشاشة" className="pb-14">
                <div className="mb-8 px-5 text-center md:px-12">
                  <p className="font-cairo text-2xl font-black text-white md:text-3xl">لقطات من داخل التطبيق</p>
                  <p className="mt-2 text-sm text-white/50">تجربة مصممة بعناية لك ولكل صنايعي</p>
                </div>

                {/* Main display */}
                <div className="relative mx-auto max-w-sm px-5">
                  {/* Phone frame */}
                  <div className="relative overflow-hidden rounded-[2.8rem] border-[3px] border-white/15 bg-[#0B0518] shadow-[0_0_80px_-20px_rgba(255,159,28,0.35),0_0_160px_-40px_rgba(91,77,255,0.25)]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={slide}
                        src={SCREENSHOTS[slide].src}
                        alt={SCREENSHOTS[slide].label}
                        className="w-full"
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
                    <motion.div key={`cap-${slide}`}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="mt-5 text-center">
                      <p className="font-cairo text-base font-bold text-white leading-snug">{SCREENSHOTS[slide].label}</p>
                      <p className="mt-1 text-xs text-white/50">{SCREENSHOTS[slide].sub}</p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Controls */}
                  <div className="mt-5 flex items-center justify-center gap-4">
                    <button onClick={prev}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white">
                      <ChevronRight className="h-5 w-5" />
                    </button>

                    {/* Dots */}
                    <div className="flex gap-1.5">
                      {SCREENSHOTS.map((_, i) => (
                        <button key={i} onClick={() => { setAutoplay(false); setSlide(i); }}
                          className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/25'}`} />
                      ))}
                    </div>

                    <button onClick={next}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Thumbnail strip */}
                <div className="mt-6 flex gap-3 overflow-x-auto px-5 pb-2 md:px-12 scrollbar-hide">
                  {SCREENSHOTS.map((s, i) => (
                    <button key={i} onClick={() => { setAutoplay(false); setSlide(i); }}
                      className={`relative shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300 ${i === slide ? 'border-amber-400 shadow-[0_0_20px_-5px_rgba(255,159,28,0.8)]' : 'border-transparent opacity-50 hover:opacity-80'}`}>
                      <img src={s.src} alt="" className="h-24 w-auto" draggable="false" />
                    </button>
                  ))}
                </div>
              </section>

              {/* ── Value props checklist ── */}
              <section className="px-5 pb-14 md:px-12">
                <div className="rounded-3xl border border-[#3B1D66] bg-white/[0.03] p-8"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}>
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
              <section id="فني-تحميل التطبيق"
                className="relative mx-5 mb-10 overflow-hidden rounded-3xl p-8 text-center md:mx-12 md:p-12"
                style={{ background: 'linear-gradient(135deg, #FF9F1C22 0%, #5B4DFF22 100%)', border: '1px solid rgba(255,159,28,0.2)' }}>
                {/* glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 0 60px -20px rgba(255,159,28,0.3)' }} />

                <p className="font-cairo relative text-3xl font-black text-white md:text-4xl">
                  جاهز تجرب فني؟
                </p>
                <p className="font-cairo relative mt-3 text-base text-white/60">
                  حمّل التطبيق الآن — مجاناً على iOS و Android
                </p>

                <div className="relative mt-8 flex flex-wrap justify-center gap-4">
                  {/* App Store */}
                  <a href="#"
                    className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,255,255,0.5)]">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    <div className="text-right">
                      <p className="text-xs font-normal opacity-70">تحميل من</p>
                      <p className="text-sm font-extrabold">App Store</p>
                    </div>
                  </a>

                  {/* Google Play */}
                  <a href="#"
                    className="inline-flex items-center gap-3 rounded-2xl bg-amber-400 px-6 py-3.5 font-bold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.18 23.76c.37.21.8.22 1.21.04l13.1-7.57-2.86-2.86-11.45 10.39zM.64 1.27C.24 1.7 0 2.35 0 3.19v17.62c0 .84.24 1.49.64 1.92l.1.1 9.87-9.87v-.23L.74 1.17l-.1.1zM20.65 10.48l-2.77-1.6-3.15 3.15 3.15 3.15 2.78-1.61c.79-.46.79-1.63-.01-2.09zM4.39.2L17.49 7.77l-2.86 2.86L3.18.24c.4-.19.85-.17 1.21-.04z"/>
                    </svg>
                    <div className="text-right">
                      <p className="text-xs font-normal opacity-70">تحميل من</p>
                      <p className="text-sm font-extrabold">Google Play</p>
                    </div>
                  </a>
                </div>

                <p className="relative mt-6 text-xs text-white/35">
                  © 2026 Fanni App — جميع الحقوق محفوظة. مُطوَّر بواسطة UpNexa.
                </p>
              </section>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
