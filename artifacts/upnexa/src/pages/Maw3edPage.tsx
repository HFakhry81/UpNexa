import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BellRing,
  Building2,
  CalendarCheck2,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Globe2,
  LayoutDashboard,
  LockKeyhole,
  MousePointerClick,
  Play,
  Settings2,
  Smartphone,
  Sparkles,
  UsersRound,
  Workflow,
} from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

const SCREENSHOTS = [
  { src: '/maw3ed/dashboard.jpg', ar: 'لوحة تحكم واحدة ترى منها نبض منشأتك', en: 'One dashboard for the pulse of your business' },
  { src: '/maw3ed/calendar.png', ar: 'التقويم الذي يرتّب يومك قبل أن يبدأ', en: 'A calendar that organizes your day before it starts' },
  { src: '/maw3ed/calendar-detail.jpg', ar: 'أضف موعداً بكل تفاصيله في ثوانٍ', en: 'Add an appointment with every detail in seconds' },
  { src: '/maw3ed/services.jpg', ar: 'أدر خدماتك وأسعارك ومددها من مكان واحد', en: 'Manage services, pricing, and durations in one place' },
  { src: '/maw3ed/staff.png', ar: 'فريقك وجداوله وصلاحياته تحت السيطرة', en: 'Your team, schedules, and permissions in control' },
  { src: '/maw3ed/work-hours.jpg', ar: 'جداول عمل مرنة تناسب طريقة تشغيلك', en: 'Flexible work hours that fit how you operate' },
  { src: '/maw3ed/booking.jpg', ar: 'صفحة حجز تحمل هوية منشأتك', en: 'A booking page that carries your brand' },
  { src: '/maw3ed/organization.jpg', ar: 'خصص بيانات المنشأة ورحلة العميل', en: 'Customize your organization and customer journey' },
];

const FEATURES = [
  { icon: CalendarDays, ar: 'تقويم ومواعيد ذكية', en: 'Smart calendar and appointments', descAr: 'عرض يومي وأسبوعي واضح، مع حالات المواعيد وتنبيهاتها في مكان واحد.', descEn: 'Clear daily and weekly views with appointment statuses and alerts in one place.' },
  { icon: Workflow, ar: 'خدمات قابلة للتخصيص', en: 'Flexible services', descAr: 'حدد السعر والمدة ووقت التجهيز واربط كل خدمة بالموظف المناسب.', descEn: 'Set pricing, duration, buffer time, and connect each service to the right team member.' },
  { icon: UsersRound, ar: 'فريق يعمل بانسجام', en: 'A team in sync', descAr: 'أدر الموظفين والجداول والصلاحيات بدون جداول متفرقة أو رسائل ضائعة.', descEn: 'Manage staff, schedules, and permissions without scattered sheets or lost messages.' },
  { icon: BarChart3, ar: 'أرقام تساعدك تقرر', en: 'Insights that drive decisions', descAr: 'تابع الحجوزات والإيرادات والمصروفات والأداء من لوحة واحدة.', descEn: 'Track bookings, revenue, expenses, and performance from one connected view.' },
  { icon: Globe2, ar: 'حجز عام بهويتك', en: 'Public booking in your identity', descAr: 'صفحة حجز تحمل شعارك ومعلوماتك وتتيح للعميل الحجز في أي وقت.', descEn: 'A branded booking page lets customers book whenever they need you.' },
  { icon: BellRing, ar: 'تنبيهات في الوقت المناسب', en: 'Timely notifications', descAr: 'قلل المواعيد الفائتة وابقَ قريباً من عملائك مع إشعارات واضحة.', descEn: 'Reduce no-shows and stay close to customers with clear, timely notifications.' },
];

const USE_CASES = [
  { icon: Building2, ar: 'العيادات والمراكز الطبية', en: 'Clinics and medical centers' },
  { icon: Sparkles, ar: 'الصالونات ومراكز العناية', en: 'Salons and care centers' },
  { icon: UsersRound, ar: 'مراكز التدريب والاستشارات', en: 'Training and consulting centers' },
  { icon: Settings2, ar: 'كل نشاط يعيش على المواعيد', en: 'Any appointment-led business' },
];

const CHECKLIST_AR = [
  'صفحة حجز عامة باسم وشعار منشأتك',
  'إدارة العملاء والفئات وسجل التعاملات',
  'دفع نقدي أو بطاقة أو تحويل إلكتروني',
  'تكاملات جاهزة مع أدوات العمل اليومية',
  'تقارير مالية وإحصائيات قابلة للنمو',
  'صلاحيات مختلفة للمدير وفريق الاستقبال',
];

const CHECKLIST_EN = [
  'A public booking page with your name and logo',
  'Customer management and interaction history',
  'Cash, card, and electronic payment options',
  'Integrations for the tools your team already uses',
  'Financial reports and scalable analytics',
  'Role-based access for managers and reception teams',
];

export function Maw3edPage() {
  const { lang, isRTL } = useLang();
  const [activeShot, setActiveShot] = useState(0);
  const isArabic = lang === 'ar';
  const copy = isArabic
    ? {
        eyebrow: 'منتج جديد من UpNexa',
        title: 'موعد… نظام التشغيل اليومي لمنشأتك.',
        intro: 'من أول حجز إلى آخر تقرير، اجمع مواعيدك وخدماتك وفريقك وعملاءك في منصة واحدة مصممة لتجعل التشغيل أبسط والقرار أسرع.',
        open: 'شغّل المنصة الآن',
        download: 'حمّل تطبيق الموبايل',
        playSoon: 'Google Play قريباً',
        overview: 'إدارة أذكى. مواعيد أكثر. وقت أقل ضياعاً.',
        overviewDesc: 'موعد يحول الفوضى اليومية إلى سير عمل واضح: العميل يحجز، الفريق يرى، والمنشأة تنمو.',
        capabilities: 'كل ما تحتاجه لتشغيل أفضل',
        capabilitiesDesc: 'أدوات مترابطة تعمل معاً حتى لا تقضي يومك في مطاردة التفاصيل.',
        cases: 'مصمم لواقع الأعمال الخدمية',
        casesDesc: 'ابدأ بنشاطك الحالي، ثم خصص المنصة بالطريقة التي تناسبك.',
        gallery: 'شاهد موعد من الداخل',
        galleryDesc: 'واجهات عملية، واضحة، ومبنية على احتياجات المنشآت التي تعمل بالمواعيد.',
        checklist: 'من الحجز إلى التقرير… كل شيء في مكانه.',
        ctaTitle: 'جاهز تجعل كل موعد محسوباً؟',
        ctaDesc: 'ابدأ من منصة الويب، واجعل فريقك أقرب إلى عملائك وأبعد عن الفوضى.',
        webLabel: 'منصة الويب المباشرة',
        webSub: 'بدون تثبيت',
        mobileLabel: 'تطبيق موعد للموبايل',
        mobileSub: 'متاح قريباً على Google Play',
        back: 'العودة إلى المنتجات',
      }
    : {
        eyebrow: 'A new UpNexa product',
        title: 'Maw3ed… the operating system for appointment-led businesses.',
        intro: 'From the first booking to the final report, bring appointments, services, teams, and customers into one platform built to make operations simpler and decisions faster.',
        open: 'Open the platform',
        download: 'Download the mobile app',
        playSoon: 'Google Play coming soon',
        overview: 'Smarter operations. More bookings. Less wasted time.',
        overviewDesc: 'Maw3ed turns daily operational noise into a clear workflow: customers book, teams see, and businesses grow.',
        capabilities: 'Everything you need to run better',
        capabilitiesDesc: 'Connected tools that work together, so your team can focus on the work instead of chasing details.',
        cases: 'Built for service businesses',
        casesDesc: 'Start with the way you work today, then shape the platform around your business.',
        gallery: 'See Maw3ed inside',
        galleryDesc: 'Practical, clear interfaces built around the needs of appointment-led organizations.',
        checklist: 'From booking to reporting… everything in its place.',
        ctaTitle: 'Ready to make every appointment count?',
        ctaDesc: 'Start on the web and bring your team closer to customers, and further from chaos.',
        webLabel: 'Live web platform',
        webSub: 'No installation required',
        mobileLabel: 'Maw3ed mobile app',
        mobileSub: 'Coming soon on Google Play',
        back: 'Back to products',
      };

  const webAppUrl = `${(import.meta.env.VITE_MAW3ED_APP_URL || 'https://app.upnexa-eg.com/maw3ed').replace(/\/$/, '')}`;
  const mobileUrl = import.meta.env.VITE_MAW3ED_GOOGLE_PLAY_URL || '#google-play-coming-soon';
  const screenshots = useMemo(() => SCREENSHOTS.map((shot) => ({ src: shot.src, label: isArabic ? shot.ar : shot.en })), [isArabic]);
  const features = isArabic ? FEATURES : FEATURES.map((feature) => ({ ...feature, ar: feature.en, descAr: feature.descEn }));
  const useCases = isArabic ? USE_CASES : USE_CASES.map((item) => ({ ...item, ar: item.en }));
  const checklist = isArabic ? CHECKLIST_AR : CHECKLIST_EN;
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const moveShot = (direction: number) => {
    setActiveShot((current) => (current + direction + screenshots.length) % screenshots.length);
  };

  return (
    <div className="maw3ed-page min-h-screen overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="maw3ed-ambient pointer-events-none fixed inset-0 -z-0" aria-hidden="true">
        <span className="maw3ed-orb maw3ed-orb-blue" />
        <span className="maw3ed-orb maw3ed-orb-cyan" />
        <span className="maw3ed-orb maw3ed-orb-gold" />
      </div>

      <main className="relative z-10">
        <section className="container-px maw3ed-hero pt-28 sm:pt-36">
          <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <div className="mb-7 flex items-center gap-3">
                <img src="/maw3ed/logo.png" alt="موعد" className="h-16 w-16 rounded-2xl object-cover shadow-[0_14px_35px_-15px_rgba(24,101,221,0.8)]" />
                <div>
                  <p className="font-cairo text-2xl font-black text-[#08295b] dark:text-white">موعد</p>
                  <p className="font-cairo text-sm font-semibold text-[#2879e7]">{isArabic ? 'إدارة الوقت بذكاء' : 'Manage time intelligently'}</p>
                </div>
              </div>
              <span className="maw3ed-badge"><Sparkles className="h-3.5 w-3.5" />{copy.eyebrow}</span>
              <h1 className="font-cairo mt-6 max-w-3xl text-4xl font-black leading-[1.35] tracking-tight text-[#08295b] dark:text-white sm:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className="font-cairo mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">{copy.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="maw3ed-button maw3ed-button-primary">
                  <Play className="h-4 w-4 fill-current" />{copy.open}<Arrow className="h-4 w-4" />
                </a>
                <a href="#تحميل-التطبيق" className="maw3ed-button maw3ed-button-secondary">
                  <Smartphone className="h-4 w-4" />{copy.download}
                </a>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="maw3ed-live-dot" />{copy.playSoon}
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
                {(isArabic ? [['١', 'منصة واحدة'], ['∞', 'تخصيص مرن'], ['٢٤/٧', 'حجز متاح']] : [['1', 'Connected platform'], ['∞', 'Flexible setup'], ['24/7', 'Booking access']]).map(([value, label]) => (
                  <div key={label} className="maw3ed-stat">
                    <strong>{value}</strong><span>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: isRTL ? -30 : 30, scale: 0.97 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }} className="relative">
              <div className="maw3ed-hero-glow" aria-hidden="true" />
              <div className="maw3ed-dashboard-frame">
                <div className="maw3ed-window-bar"><span /><span /><span /><small>maw3ed / dashboard</small></div>
                <img src="/maw3ed/dashboard-alt.png" alt={isArabic ? 'لقطة من لوحة تحكم موعد' : 'Maw3ed dashboard preview'} />
              </div>
              <div className="maw3ed-float-card maw3ed-float-card-top"><CalendarCheck2 className="h-5 w-5 text-[#1d70df]" /><span>{isArabic ? 'المواعيد مرتبة' : 'Appointments aligned'}</span><strong>+٢٤٪</strong></div>
              <div className="maw3ed-float-card maw3ed-float-card-bottom"><span className="maw3ed-float-icon"><CircleDollarSign className="h-5 w-5" /></span><span>{isArabic ? 'إيراد مؤكد' : 'Confirmed revenue'}</span><strong>٨٬٤٥٠ ج</strong></div>
            </motion.div>
          </div>
        </section>

        <section className="container-px py-20 sm:py-28">
          <div className="maw3ed-intro-card">
            <div className="max-w-2xl">
              <span className="maw3ed-section-kicker">MAW3ED / 01</span>
              <h2 className="font-cairo mt-3 text-3xl font-black text-[#08295b] dark:text-white sm:text-4xl">{copy.overview}</h2>
              <p className="font-cairo mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{copy.overviewDesc}</p>
            </div>
            <div className="maw3ed-intro-mark"><LayoutDashboard className="h-9 w-9" /><span>01</span></div>
          </div>
        </section>

        <section className="container-px pb-20 sm:pb-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="maw3ed-section-kicker">MAW3ED / 02</span>
            <h2 className="font-cairo mt-3 text-3xl font-black text-[#08295b] dark:text-white sm:text-4xl">{copy.capabilities}</h2>
            <p className="font-cairo mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{copy.capabilitiesDesc}</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.article key={feature.ar} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="maw3ed-feature-card">
                <span className="maw3ed-feature-icon"><feature.icon className="h-5 w-5" /></span>
                <h3 className="font-cairo mt-5 text-lg font-extrabold text-[#08295b] dark:text-white">{feature.ar}</h3>
                <p className="font-cairo mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{isArabic ? feature.descAr : feature.descEn}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="maw3ed-split-section">
          <div className="container-px grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="maw3ed-section-kicker">MAW3ED / 03</span>
              <h2 className="font-cairo mt-3 text-3xl font-black text-[#08295b] dark:text-white sm:text-4xl">{copy.cases}</h2>
              <p className="font-cairo mt-4 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{copy.casesDesc}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {useCases.map((item) => <div key={item.ar} className="maw3ed-case"><item.icon className="h-5 w-5 text-[#1769d8]" /><span>{item.ar}</span></div>)}
              </div>
            </div>
            <div className="maw3ed-booking-preview">
              <div className="maw3ed-booking-window"><span className="maw3ed-booking-logo"><img src="/maw3ed/logo.png" alt="" /></span><span className="maw3ed-booking-line w-28" /><span className="maw3ed-booking-line w-44" /></div>
              <img src="/maw3ed/booking.jpg" alt={isArabic ? 'صفحة الحجز العامة في موعد' : 'Maw3ed public booking page'} />
              <div className="maw3ed-booking-note"><MousePointerClick className="h-4 w-4" />{isArabic ? 'عميلك يحجز بسهولة… وأنت ترى الصورة كاملة.' : 'Customers book easily… you see the full picture.'}</div>
            </div>
          </div>
        </section>

        <section className="container-px py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="maw3ed-gallery">
              <div className="maw3ed-gallery-main">
                <AnimatePresence mode="wait">
                  <motion.img key={screenshots[activeShot].src} src={screenshots[activeShot].src} alt={screenshots[activeShot].label} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -22 }} transition={{ duration: 0.3 }} />
                </AnimatePresence>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="font-cairo min-h-12 flex-1 text-sm font-bold text-[#08295b] dark:text-white">{screenshots[activeShot].label}</p>
                <div className="flex gap-2">
                  <button type="button" aria-label={isArabic ? 'الصورة السابقة' : 'Previous screenshot'} onClick={() => moveShot(-1)} className="maw3ed-gallery-control"><ChevronRight className="h-4 w-4" /></button>
                  <button type="button" aria-label={isArabic ? 'الصورة التالية' : 'Next screenshot'} onClick={() => moveShot(1)} className="maw3ed-gallery-control"><ChevronLeft className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {screenshots.map((shot, index) => <button type="button" key={shot.src} aria-label={shot.label} onClick={() => setActiveShot(index)} className={`maw3ed-thumb ${index === activeShot ? 'maw3ed-thumb-active' : ''}`}><img src={shot.src} alt="" /></button>)}
              </div>
            </div>
            <div>
              <span className="maw3ed-section-kicker">MAW3ED / 04</span>
              <h2 className="font-cairo mt-3 text-3xl font-black text-[#08295b] dark:text-white sm:text-4xl">{copy.gallery}</h2>
              <p className="font-cairo mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{copy.galleryDesc}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {checklist.map((item) => <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e7f0ff] text-[#1769d8] dark:bg-[#1769d8]/20"><Check className="h-3 w-3" /></span><span>{item}</span></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="تحميل-التطبيق" className="container-px pb-20 sm:pb-28">
          <div className="maw3ed-cta">
            <div className="relative z-10 max-w-2xl">
              <span className="maw3ed-section-kicker maw3ed-section-kicker-light">MAW3ED / 05</span>
              <h2 className="font-cairo mt-4 text-3xl font-black text-white sm:text-5xl">{copy.ctaTitle}</h2>
              <p className="font-cairo mt-4 text-lg leading-relaxed text-blue-100/80">{copy.ctaDesc}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={webAppUrl} target="_blank" rel="noopener noreferrer" className="maw3ed-cta-button maw3ed-cta-button-light"><Globe2 className="h-5 w-5" /><span><small>{copy.webSub}</small><strong>{copy.webLabel}</strong></span></a>
                <a href={mobileUrl} target="_blank" rel="noopener noreferrer" className="maw3ed-cta-button maw3ed-cta-button-gold"><Smartphone className="h-5 w-5" /><span><small>{copy.mobileSub}</small><strong>{copy.mobileLabel}</strong></span></a>
              </div>
            </div>
            <div className="maw3ed-cta-icon" aria-hidden="true"><Clock3 className="h-24 w-24" /><LockKeyhole className="absolute bottom-4 right-4 h-8 w-8 rounded-full bg-[#ffb82e] p-1.5 text-[#123c95]" /></div>
          </div>
        </section>

        <div className="container-px pb-14 text-center">
          <a href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-[#1769d8] hover:underline"><Arrow className="h-4 w-4" />{copy.back}</a>
        </div>
      </main>
    </div>
  );
}