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
import { useLang } from '@/context/LanguageContext';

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

const SCREENSHOTS_EN = SCREENSHOTS.map((shot, index) => ({
  ...shot,
  label: [
    'Request any repair from wherever you are.',
    'Every service in your pocket',
    'Secure sign-in with Google or password',
    'Your request reaches the nearest technician in under a minute',
    'Track current and previous requests with ease',
    'Choose your area and get started immediately',
    'Pin your location and request a technician now',
    'Your technician reaches you wherever you are',
    'Track your request status in real time',
  ][index],
  sub: [
    'Fanni home maintenance services',
    'Fast, trusted, and close at hand',
    'Fast and trusted service at your fingertips',
    'Reliable service at your fingertips',
    'Simple tracking from request to completion',
    'Choose your area and get started',
    'Precise GPS location with automatic street detection',
    'Live technician location tracking on the map',
    'Full transparency from acceptance to completion',
  ][index],
}));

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

const FEATURES_EN = [
  { icon: Zap, title: 'Booking in seconds', desc: 'Reach the nearest technician in under a minute. No waiting, no complexity.', glow: 'from-amber-500/20 to-orange-500/10' },
  { icon: MapPin, title: 'GPS and live maps', desc: 'Pin your location and follow the technician until they arrive.', glow: 'from-purple-500/20 to-violet-500/10' },
  { icon: Wrench, title: '8+ services in one place', desc: 'Electrical, plumbing, air conditioning, carpentry, painting, appliances, and pest control.', glow: 'from-amber-500/20 to-yellow-500/10' },
  { icon: Shield, title: 'Trusted technicians', desc: 'Every technician is reviewed and rated by real customers for dependable visits.', glow: 'from-emerald-500/20 to-teal-500/10' },
];

/* ─── Trust badges ────────────────────────────────── */
const BADGES = [
  { icon: HeadphonesIcon, label: 'دعم ٢٤/٧', sub: 'دائماً معك' },
  { icon: Users, label: '+٥٠٠ فني', sub: 'معتمد ومُدرَّب' },
  { icon: Clock, label: 'حجز فوري', sub: 'ضمان الاستجابة' },
  { icon: Smartphone, label: 'iOS & Android', sub: 'متاح على المنصتين' },
];

const BADGES_EN = [
  { icon: HeadphonesIcon, label: '24/7 support', sub: 'Always with you' },
  { icon: Users, label: '+500 technicians', sub: 'Verified and trained' },
  { icon: Clock, label: 'Instant booking', sub: 'Response assured' },
  { icon: Smartphone, label: 'iOS and Android', sub: 'Available on both' },
];

export function FanniPage() {
  const { lang, isRTL } = useLang();
  const copy = lang === 'ar' ? {
    subtitle: 'خدمات الصيانة المنزلية', badge: 'التطبيق الأكثر ثقة في مصر', official: 'الإصدار الرسمي المعتمد (APK)',
    minute: 'دقيقة،', headline: 'و طلبك حايكون وصل', nearby: 'لأقرب فني حواليك',
    intro: 'من السباكة للكهرباء للتكييف للنجارة — كل خدمات الصيانة المنزلية في تطبيق واحد. اطلب وانت في مكانك، والفني يجيلك حالاً.',
    web: 'دخول منصة الويب', download: 'تحميل تطبيق فني', screenshots: 'شاهد لقطات الشاشة',
    features: 'لماذا تختار فني؟', featuresDesc: 'مميزات صُمِّمت لتجعل حياتك أسهل', available: 'الخدمات المتاحة',
    screenshotsTitle: 'لقطات من داخل التطبيق', screenshotsDesc: 'تجربة مصممة بعناية لك ولكل صنايعي', checklist: 'كل ما تحتاجه في تطبيق واحد',
    ready: 'جاهز تجرب فني؟', downloadDesc: 'استخدم التطبيق الآن عبر منصة الويب أو حمّل ملف APK المباشر بحجم', webSub: 'استخدم بدون تثبيت', webTitle: 'منصة الويب المباشرة',
    apkSub: 'تحميل مباشر لأجهزة Android', apkTitle: 'تنزيل ملف APK', rights: 'جميع الحقوق محفوظة. مُطوَّر بواسطة UpNexa.',
  } : {
    subtitle: 'Home maintenance services', badge: 'Egypt\'s trusted home services app', official: 'Official certified APK',
    minute: 'minutes,', headline: 'your request reaches', nearby: 'the nearest technician',
    intro: 'From plumbing and electrical work to air conditioning and carpentry, every home maintenance service in one app. Request help from anywhere and get a trusted technician at your door.',
    web: 'Open web platform', download: 'Download Fanni', screenshots: 'View screenshots',
    features: 'Why choose Fanni?', featuresDesc: 'Features designed to make everyday maintenance easier', available: 'Available services',
    screenshotsTitle: 'Inside the app', screenshotsDesc: 'A carefully designed experience for customers and technicians', checklist: 'Everything you need in one app',
    ready: 'Ready to try Fanni?', downloadDesc: 'Use the web platform now or download the direct APK, sized', webSub: 'Use without installing', webTitle: 'Live web platform',
    apkSub: 'Direct Android download', apkTitle: 'Download APK', rights: 'All rights reserved. Developed by UpNexa.',
  };
  const screenshots = isRTL ? SCREENSHOTS : SCREENSHOTS_EN;
  const features = isRTL ? FEATURES : FEATURES_EN;
  const badges = isRTL ? BADGES : BADGES_EN;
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
      className="fanni-page min-h-screen"
      dir={isRTL ? 'rtl' : 'ltr'}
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
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-12 md:pt-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.6 }}>

            {/* Logo + name */}
            <div className="mb-8 flex items-center justify-center lg:justify-start gap-3">
              <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-2xl border border-amber-400/30 bg-white/5 p-2 shadow-lg">
                <img src="/fanni_screenshots/logo.png" alt="فني" className="h-full w-full object-contain" draggable="false" />
              </div>
              <div>
                <p className="font-cairo text-2xl font-extrabold leading-tight text-white">فني</p>
                <p className="text-sm text-amber-400/80">{copy.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              {/* Eyebrow */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-400">
                  <Star className="h-3 w-3 fill-amber-400" />
                  {copy.badge}
                </span>

                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold text-cyan-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{copy.official} {apkVersion}</span>
                </div>
              </div>

              {/* Headline and Hero Image Container */}
              <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-12 w-full">
                <div className="flex-1 text-center lg:text-right">
                  <h1 className="product-detail-title font-cairo text-4xl font-black leading-[1.4] tracking-tight text-white md:text-5xl lg:text-7xl">
                    {lang === 'ar' ? 'في أقل من ' : 'In less than '}
                    <span className="relative inline-block">
                      <span className="relative z-10 text-amber-400">{copy.minute}</span>
                      <span className="absolute inset-x-0 bottom-1 h-3 w-full rounded-full bg-amber-400/20 -z-0" />
                    </span>
                    <br />
                    {copy.headline}
                    <br className="hidden sm:block" />
                    <span className="gradient-text-fanni"> {copy.nearby}</span>
                  </h1>

                  <p className="font-cairo mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-white/70 mx-auto lg:mx-0">
                    {copy.intro}
                  </p>

                  {/* CTAs */}
                  <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <a
                      href={webAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 text-base font-extrabold text-[#1A0B2E] shadow-[0_0_30px_-5px_rgba(255,159,28,0.7)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(255,159,28,0.9)]"
                    >
                      <Globe className="h-5 w-5" />
                      {copy.web}
                    </a>
                    <a
                      href={apkDownloadUrl}
                      download="fanni.apk"
                      className="inline-flex items-center gap-3 rounded-full border border-amber-400/40 bg-amber-400/10 px-8 py-4 text-base font-bold text-amber-300 transition-all hover:bg-amber-400/20 hover:scale-105"
                    >
                      <Download className="h-5 w-5" />
                      {copy.download}
                    </a>
                    <a
                      href="#لقطات-الشاشة"
                      className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-bold text-white transition-all hover:bg-white/10 hover:scale-105"
                    >
                      <Star className="h-5 w-5 text-amber-400" />
                      {copy.screenshots}
                    </a>
                  </div>
                </div>

                {/* Hero Screenshot */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, x: isRTL ? -30 : 30 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                  className="relative group flex-1 max-w-[320px] lg:max-w-[400px] w-full"
                >
                  {/* Decorative background glow */}
                  <div className="absolute -inset-10 bg-gradient-to-tr from-amber-500/30 to-purple-600/30 blur-[100px] rounded-full opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Device mockup look */}
                  <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-white/10 bg-[#0B0518] shadow-2xl transition-all duration-500 group-hover:scale-[1.02] group-hover:rotate-2">
                    <img 
                      src="/fanni_screenshots/app-hero.png" 
                      alt="Fanni App Preview" 
                      className="w-full h-auto object-cover"
                      draggable="false"
                    />
                    {/* Glass overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                  
                  {/* Floating elements */}
                  <motion.div 
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-8 top-1/4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl hidden md:block z-20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                      {/* تم تغيير لون النص هنا ليكون مطابقاً للون الخلفية الداكنة */}
                      <span className="text-xs font-bold text-[#0B0518] uppercase tracking-wider font-cairo">فني متاح الآن</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -left-10 bottom-1/4 bg-amber-400/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl hidden md:block z-20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2 rtl:space-x-reverse">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-6 h-6 rounded-full border-2 border-amber-400 bg-amber-100 overflow-hidden">
                            <Users className="w-full h-full p-1 text-amber-600" />
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-[#1A0B2E] text-[#1A0B2E]" />
                          <span className="text-xs font-black text-[#1A0B2E]">4.9</span>
                        </div>
                        <span className="text-[10px] font-bold text-[#1A0B2E]/70 font-cairo">تقييم ممتاز</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Mobile-only background shape */}
                  <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-amber-400/5 rounded-full blur-3xl lg:hidden" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Trust badges ── */}
        <section className="px-5 pb-12 md:px-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {badges.map((b, i) => (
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
            <p className="font-cairo text-2xl font-black text-white md:text-3xl">{copy.features}</p>
            <p className="mt-2 text-sm text-white/50">{copy.featuresDesc}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {features.map((f, i) => (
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
            <p className="font-cairo mb-4 text-center text-sm font-bold text-white/70">{copy.available}</p>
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
            <p className="font-cairo text-2xl font-black text-white md:text-3xl">{copy.screenshotsTitle}</p>
            <p className="mt-2 text-sm text-white/50">{copy.screenshotsDesc}</p>
          </div>

          {/* Phone frame */}
          <div className="relative mx-auto max-w-sm px-5">
            <div className="relative h-[540px] w-full overflow-hidden rounded-[2.8rem] border-[3px] border-white/15 bg-[#0B0518] shadow-[0_0_80px_-20px_rgba(255,159,28,0.35),0_0_160px_-40px_rgba(91,77,255,0.25)] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={screenshots[slide].src}
                  alt={screenshots[slide].label}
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
                <p className="font-cairo text-base font-bold text-white leading-snug">{screenshots[slide].label}</p>
                <p className="mt-1 text-xs text-white/50">{screenshots[slide].sub}</p>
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
                {screenshots.map((_, i) => (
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
            {screenshots.map((s, i) => (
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
            <p className="font-cairo mb-6 text-xl font-black text-white">{copy.checklist}</p>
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
            {copy.ready}
          </p>
          <p className="font-cairo relative mt-3 text-base text-white/60">
            {copy.downloadDesc} {isRTL ? apkFileSizeAr : apkFileSizeEn}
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
                <p className="text-xs font-normal opacity-70">{copy.webSub}</p>
                <p className="text-sm font-extrabold">{copy.webTitle}</p>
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
                <p className="text-xs font-normal opacity-70">{copy.apkSub}</p>
                <p className="text-sm font-extrabold">{copy.apkTitle}</p>
                <p className="text-[11px] font-normal opacity-70">{apkVersion} · {isRTL ? apkFileSizeAr : apkFileSizeEn}</p>
              </div>
            </a>
          </div>

          <p className="relative mt-6 text-xs text-white/35">
            © 2026 Fanni App — {copy.rights}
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