import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  PieChart,
  Target,
  Bell,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  ShoppingBag,
  Coffee,
  Car,
  Home,
  Zap,
  CheckCircle2,
  Smartphone,
  BarChart3,
  RefreshCw,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { useLang } from '@/context/LanguageContext';

/* ─── Feature cards ────────────────────────────────── */
const FEATURES = [
  {
    icon: BarChart3,
    color: 'from-emerald-500/20 to-teal-500/10',
    iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    title: 'تتبع ذكي للمصاريف',
    desc: 'كل معاملة تُصنَّف تلقائياً. شوف بالضبط فين بتروح فلوسك — في الوقت الفعلي، من غير إدخال يدوي.',
  },
  {
    icon: Target,
    color: 'from-blue-500/20 to-indigo-500/10',
    iconBg: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
    title: 'ميزانيات ذكية',
    desc: 'حدد حدود الإنفاق لكل فئة. Spendy بيتعلم عاداتك ويكيّف الميزانية مع أسلوب حياتك.',
  },
  {
    icon: TrendingUp,
    color: 'from-violet-500/20 to-purple-500/10',
    iconBg: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
    title: 'رؤى مالية عميقة',
    desc: 'اتجاهات شهرية، إمكانيات توفير، وشذوذات في الإنفاق — كلها تطلع تلقائي عشان تتصرف على الفور.',
  },
  {
    icon: Bell,
    color: 'from-amber-500/15 to-orange-500/10',
    iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    title: 'تنبيهات استباقية',
    desc: 'اتنبّه قبل ما تزيد عن الميزانية — مش بعدها. إشعارات ذكية تحافظ على مصاريفك في المسار الصح.',
  },
];
const FEATURES_EN = [
  { icon: BarChart3, color: 'from-emerald-500/20 to-teal-500/10', iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', title: 'Smart expense tracking', desc: 'Every transaction is categorized automatically so you can see where your money goes in real time.' },
  { icon: Target, color: 'from-blue-500/20 to-indigo-500/10', iconBg: 'bg-blue-500/15 text-blue-400 border-blue-500/25', title: 'Smart budgets', desc: 'Set spending limits by category while Spendy adapts to your habits and lifestyle.' },
  { icon: TrendingUp, color: 'from-violet-500/20 to-purple-500/10', iconBg: 'bg-violet-500/15 text-violet-400 border-violet-500/25', title: 'Deeper financial insight', desc: 'Monthly trends, saving opportunities, and spending anomalies surface automatically.' },
  { icon: Bell, color: 'from-amber-500/15 to-orange-500/10', iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/25', title: 'Proactive alerts', desc: 'Get warned before you exceed a budget, not after, with alerts that keep spending on track.' },
];

/* ─── Spending categories ─────────────────────────── */
const CATEGORIES = [
  { icon: ShoppingBag, label: 'تسوق',        pct: 34, color: '#3B82F6', amount: '١٬٢٤٠ ج' },
  { icon: Home,        label: 'سكن',          pct: 28, color: '#10B981', amount: '١٬٠٢٠ ج' },
  { icon: Car,         label: 'مواصلات',      pct: 16, color: '#8B5CF6', amount: '٥٨٢ ج'   },
  { icon: Coffee,      label: 'أكل ومشروبات', pct: 12, color: '#F59E0B', amount: '٤٣٧ ج'   },
  { icon: Zap,         label: 'فواتير',       pct: 10, color: '#EC4899', amount: '٣٦٤ ج'   },
];
const CATEGORIES_EN = [
  { icon: ShoppingBag, label: 'Shopping', pct: 34, color: '#3B82F6', amount: '1,240 EGP' },
  { icon: Home, label: 'Housing', pct: 28, color: '#10B981', amount: '1,020 EGP' },
  { icon: Car, label: 'Transport', pct: 16, color: '#8B5CF6', amount: '582 EGP' },
  { icon: Coffee, label: 'Food and drinks', pct: 12, color: '#F59E0B', amount: '437 EGP' },
  { icon: Zap, label: 'Bills', pct: 10, color: '#EC4899', amount: '364 EGP' },
];

/* ─── How it works ────────────────────────────────── */
const STEPS = [
  {
    n: '٠١',
    icon: Smartphone,
    title: 'ربط حساباتك',
    desc: 'اربط البنك والبطاقات والمحافظ في ثوانٍ. Spendy بيقرأ المعاملات بأمان تام — قراءة فقط، دايماً.',
  },
  {
    n: '٠٢',
    icon: PieChart,
    title: 'افهم مصاريفك',
    desc: 'المعاملات بتتصنف تلقائياً. الداشبورد بيتحدث في الوقت الفعلي كل ما الفلوس بتتحرك.',
  },
  {
    n: '٠٣',
    icon: Target,
    title: 'حقق أهدافك المالية',
    desc: 'حدد أهداف ادخار وميزانيات. Spendy بيتابع التقدم ويقولك امتى تعدّل — بوضوح تام، من غير تعقيد.',
  },
];
const STEPS_EN = [
  { n: '01', icon: Smartphone, title: 'Connect your accounts', desc: 'Connect your bank, cards, and wallets in seconds. Spendy reads transactions securely and always read-only.' },
  { n: '02', icon: PieChart, title: 'Understand your spending', desc: 'Transactions are categorized automatically and the dashboard updates in real time.' },
  { n: '03', icon: Target, title: 'Reach your financial goals', desc: 'Set saving goals and budgets. Spendy tracks progress and shows you when to adjust.' },
];

/* ─── Trust badges ────────────────────────────────── */
const BADGES = [
  { icon: Shield,     label: 'أمان بنكي',       sub: 'تشفير ٢٥٦-بت' },
  { icon: RefreshCw,  label: 'مزامنة فورية',    sub: 'تحديثات لحظية' },
  { icon: BarChart3,  label: 'تحليلات ذكية',    sub: 'مدعومة بالذكاء الاصطناعي' },
  { icon: Smartphone, label: 'iOS و Android',   sub: 'متاح على المنصتين' },
];
const BADGES_EN = [
  { icon: Shield, label: 'Bank-grade security', sub: '256-bit encryption' },
  { icon: RefreshCw, label: 'Instant sync', sub: 'Live updates' },
  { icon: BarChart3, label: 'Smart analytics', sub: 'AI-powered insight' },
  { icon: Smartphone, label: 'iOS and Android', sub: 'Available on both' },
];

/* ─── Recent transactions ─────────────────────────── */
const TRANSACTIONS = [
  { icon: ShoppingBag, label: 'Amazon',    sub: 'تسوق',        amount: '-٨٤٫٥٠ ج', color: 'text-red-400',    dir: 'out' },
  { icon: Coffee,      label: 'Starbucks', sub: 'أكل ومشروبات', amount: '-٦٫٢٠ ج',  color: 'text-red-400',    dir: 'out' },
  { icon: TrendingUp,  label: 'راتب',     sub: 'دخل',          amount: '+٣٬٢٠٠ ج', color: 'text-emerald-400', dir: 'in' },
  { icon: Home,        label: 'إيجار',    sub: 'سكن',          amount: '-١٬٠٢٠ ج', color: 'text-red-400',    dir: 'out' },
  { icon: Car,         label: 'Uber',      sub: 'مواصلات',      amount: '-١٢٫٨٠ ج', color: 'text-red-400',    dir: 'out' },
];
const TRANSACTIONS_EN = [
  { icon: ShoppingBag, label: 'Shopping', sub: 'Shopping', amount: '-84.50 EGP', color: 'text-red-400', dir: 'out' },
  { icon: Coffee, label: 'Coffee shop', sub: 'Food and drinks', amount: '-6.20 EGP', color: 'text-red-400', dir: 'out' },
  { icon: TrendingUp, label: 'Salary', sub: 'Income', amount: '+3,200 EGP', color: 'text-emerald-400', dir: 'in' },
  { icon: Home, label: 'Rent', sub: 'Housing', amount: '-1,020 EGP', color: 'text-red-400', dir: 'out' },
  { icon: Car, label: 'Ride', sub: 'Transport', amount: '-12.80 EGP', color: 'text-red-400', dir: 'out' },
];

/* ─── Value checklist ─────────────────────────────── */
const CHECKLIST = [
  'استيراد تلقائي للمعاملات من أكثر من ١٠٬٠٠٠ بنك',
  'فئات مخصصة وقواعد إنفاق شخصية',
  'تقارير شهرية وأسبوعية ويومية',
  'أهداف ادخار مع تتبع التقدم',
  'ميزانيات مشتركة للأزواج والعائلات',
  'تصدير إلى CSV أو PDF أو جداول',
  'بنية بيانات صفرية المعرفة',
  'دعم متعدد العملات',
];
const CHECKLIST_EN = [
  'Automatic transaction import from 10,000+ banks', 'Custom categories and personal spending rules', 'Daily, weekly, and monthly reports', 'Saving goals with progress tracking',
  'Shared budgets for couples and families', 'Export to CSV, PDF, or spreadsheets', 'Zero-knowledge data architecture', 'Multi-currency support',
];

/* ─── Component ───────────────────────────────────── */
export function SpendyPage() {
  const { lang, isRTL } = useLang();
  const copy = lang === 'ar' ? {
    subtitle: 'الشؤون المالية الشخصية', eyebrow: 'مالك، بوضوح تام',
    headlineLead: 'اعرف بالضبط', headlineAccent: 'فين بتروح', headlineEnd: 'فلوسك.',
    intro: 'Spendy بيحوّل معاملاتك اليومية لرؤية واضحة وقابلة للتنفيذ. ميزانيات تتكيّف، تقارير تهم، وتنبيهات بتساعدك فعلاً.',
    earlyAccess: 'احجز وصولك المبكر', how: 'شوف كيف يشتغل', features: 'المميزات', featuresTitle: 'كل اللي تحتاجه عشان', featuresEnd: 'تتحكم في فلوسك.',
    howTitle: 'كيف يشتغل', ready: 'جاهز في دقائق.', simple: 'لا إدخال يدوي. لا جداول. لا تعقيد.',
    transactions: 'المعاملات الأخيرة', transparency: 'شفافية كاملة', counted: 'كل جنيه محسوب.',
    checklistTitle: 'كل شيء في تطبيق واحد.', checklistDesc: 'لا باقة مدفوعة مطلوبة للمميزات اللي بتهم فعلاً.',
    cta: 'مستعد تتحكم في مصاريفك؟', ctaDesc: 'انضم لقائمة الوصول المبكر — مجاناً على iOS و Android.', download: 'تحميل من', rights: 'جميع الحقوق محفوظة. مُطوَّر بواسطة UpNexa.',
  } : {
    subtitle: 'Personal finance', eyebrow: 'Own your money, clearly',
    headlineLead: 'Know exactly', headlineAccent: 'where your', headlineEnd: 'money goes.',
    intro: 'Spendy turns everyday transactions into clear, actionable insight. Adaptive budgets, useful reports, and alerts that help you act.',
    earlyAccess: 'Reserve early access', how: 'See how it works', features: 'FEATURES', featuresTitle: 'Everything you need to', featuresEnd: 'control your money.',
    howTitle: 'HOW IT WORKS', ready: 'Ready in minutes.', simple: 'No manual entry. No spreadsheets. No complexity.',
    transactions: 'Recent transactions', transparency: 'FULL TRANSPARENCY', counted: 'Every pound accounted for.',
    checklistTitle: 'Everything in one app.', checklistDesc: 'No paid plan required for the features that matter.',
    cta: 'Ready to take control of your spending?', ctaDesc: 'Join early access — free on iOS and Android.', download: 'Download from', rights: 'All rights reserved. Developed by UpNexa.',
  };
  const features = isRTL ? FEATURES : FEATURES_EN;
  const categories = isRTL ? CATEGORIES : CATEGORIES_EN;
  const steps = isRTL ? STEPS : STEPS_EN;
  const badges = isRTL ? BADGES : BADGES_EN;
  const transactions = isRTL ? TRANSACTIONS : TRANSACTIONS_EN;
  const checklist = isRTL ? CHECKLIST : CHECKLIST_EN;
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div
      className="spendy-page min-h-screen"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* ── Ambient orbs ── */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div
          className="absolute -top-40 left-0 h-[55rem] w-[55rem] rounded-full opacity-[0.12]"
          style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)', filter: 'blur(100px)' }}
        />
        <div
          className="absolute top-1/3 -right-32 h-[45rem] w-[45rem] rounded-full opacity-[0.10]"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)', filter: 'blur(90px)' }}
        />
        <div
          className="absolute bottom-0 left-1/4 h-[35rem] w-[35rem] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
      </div>

      {/* Fine grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 -z-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10">

        {/* ── Hero ── */}
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-12 md:pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Right — copy (RTL: right is first visually) */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {/* Logo */}
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-2xl border border-emerald-500/25 bg-white/5 p-2 shadow-lg">
                  <img src="/assets/icons/Spendy_Clean_Icon.png" alt="Spendy" className="h-full w-full object-contain" draggable="false" />
                </div>
                <div>
                  <p className="font-cairo text-2xl font-extrabold leading-tight text-white">Spendy</p>
                  <p className="font-cairo text-sm text-emerald-400/80">{copy.subtitle}</p>
                </div>
              </div>

              {/* Eyebrow */}
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                <Sparkles className="h-3 w-3" />
                {copy.eyebrow}
              </span>

              {/* Headline */}
              <h1 className="product-detail-title font-cairo mt-5 text-4xl font-black leading-[1.3] tracking-tight text-white md:text-5xl lg:text-6xl">
                {copy.headlineLead}{' '}
                <br />
                <span
                  className="inline-block"
                  style={{ background: 'linear-gradient(90deg, #10B981, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  {copy.headlineAccent}
                </span>
                {' '}{copy.headlineEnd}
              </h1>

              <p className="font-cairo mt-5 max-w-lg text-lg leading-relaxed text-white/60">
                {copy.intro}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#تحميل"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold text-white transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                    boxShadow: '0 0 30px -5px rgba(16,185,129,0.6)',
                  }}
                >
                  <Smartphone className="h-4 w-4" />
                  {copy.earlyAccess}
                </a>
                <a
                  href="#كيف-يعمل"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10"
                >
                  <BarChart3 className="h-4 w-4 text-emerald-400" />
                  {copy.how}
                </a>
              </div>
            </motion.div>

            {/* Left — live dashboard mockup (RTL: left comes second) */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              {/* Main card */}
              <div
                className="relative overflow-hidden rounded-3xl border border-white/[0.08] p-6"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                  boxShadow: '0 0 80px -20px rgba(16,185,129,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Dashboard header */}
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="font-cairo text-xs font-semibold uppercase tracking-wider text-white/40">{lang === 'ar' ? 'نظرة شهرية' : 'Monthly overview'}</p>
                    <p className="font-cairo mt-0.5 text-2xl font-extrabold text-white">{lang === 'ar' ? 'أغسطس ٢٠٢٦' : 'August 2026'}</p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
                    {lang === 'ar' ? '↑ وفّرت ١٢٪' : '↑ Saved 12%'}
                  </div>
                </div>

                {/* Balance row */}
                <div className="mb-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.04] p-4">
                    <p className="font-cairo text-xs text-white/40">{lang === 'ar' ? 'إجمالي الدخل' : 'Total income'}</p>
                    <p className="font-cairo mt-1 text-xl font-extrabold text-emerald-400">٣٬٦٤٠ ج</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-emerald-400/70">
                      <ArrowDownLeft className="h-3 w-3" />
                      {lang === 'ar' ? '+٢٤٠ ج عن الشهر اللي فات' : '+240 EGP vs last month'}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.04] p-4">
                    <p className="font-cairo text-xs text-white/40">{lang === 'ar' ? 'إجمالي المصاريف' : 'Total spending'}</p>
                    <p className="font-cairo mt-1 text-xl font-extrabold text-white">٢٬٦٤٠ ج</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-red-400/70">
                      <ArrowUpRight className="h-3 w-3" />
                      {lang === 'ar' ? '-١٨٠ ج عن الشهر اللي فات' : '-180 EGP vs last month'}
                    </div>
                  </div>
                </div>

                {/* Category bars */}
                <p className="font-cairo mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">{lang === 'ar' ? 'توزيع المصاريف' : 'Spending breakdown'}</p>
                <div className="space-y-2.5">
                  {categories.map((cat, i) => (
                    <motion.div
                      key={cat.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.07 }}
                      className="flex items-center gap-3"
                    >
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.06]" style={{ color: cat.color }}>
                        <cat.icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-cairo text-xs font-medium text-white/70">{cat.label}</p>
                          <p className="font-cairo text-xs font-bold text-white">{cat.amount}</p>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: cat.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${cat.pct}%` }}
                            transition={{ delay: 0.6 + i * 0.07, duration: 0.6, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                      <p className="shrink-0 text-xs text-white/30">{cat.pct}٪</p>
                    </motion.div>
                  ))}
                </div>

                {/* Savings goal */}
                <div className="mt-5 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-emerald-400" />
                      <p className="font-cairo text-xs font-semibold text-white/70">{lang === 'ar' ? 'هدف الادخار — إجازة ٢٠٢٧' : 'Savings goal — 2027 trip'}</p>
                    </div>
                    <p className="text-xs font-bold text-emerald-400">٦٨٪</p>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #10B981, #3B82F6)' }}
                      initial={{ width: 0 }}
                      animate={{ width: '68%' }}
                      transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="font-cairo mt-1.5 text-xs text-white/35">{lang === 'ar' ? 'وفّرت ٢٬٠٤٠ ج من هدف ٣٬٠٠٠ ج' : 'Saved 2,040 EGP of a 3,000 EGP goal'}</p>
                </div>
              </div>

              {/* Floating notification */}
              <motion.div
                initial={{ opacity: 0, y: 16, x: -16 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute -bottom-4 -right-4 rounded-2xl border border-amber-500/20 bg-[#0A1628]/95 px-4 py-3 shadow-xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 30px -10px rgba(245,158,11,0.3)' }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-xl bg-amber-500/15 text-amber-400">
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-cairo text-xs font-bold text-white">{lang === 'ar' ? 'تنبيه ميزانية' : 'Budget alert'}</p>
                    <p className="font-cairo text-xs text-white/50">{lang === 'ar' ? 'التسوق ٨٥٪ من الحد' : 'Shopping is at 85% of its limit'}</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, y: -16, x: 16 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="absolute -left-4 top-12 rounded-2xl border border-emerald-500/20 bg-[#0A1628]/95 px-4 py-3 shadow-xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 30px -10px rgba(16,185,129,0.3)' }}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="font-cairo text-xs font-bold text-emerald-400">{lang === 'ar' ? 'وفّرت ١٬٠٠٠ ج' : 'Saved 1,000 EGP'}</p>
                    <p className="font-cairo text-xs text-white/50">{lang === 'ar' ? 'الشهر ده' : 'This month'}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── Trust badges ── */}
        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-12">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {badges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] py-5 px-3 text-center backdrop-blur-sm"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                  <b.icon className="h-5 w-5" />
                </span>
                <p className="font-cairo text-sm font-bold text-white">{b.label}</p>
                <p className="font-cairo text-xs text-white/40">{b.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">{copy.features}</p>
            <p className="font-cairo mt-2 text-3xl font-black text-white md:text-4xl">
              {copy.featuresTitle}<br />{copy.featuresEnd}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 transition-all hover:border-emerald-500/20 hover:bg-white/[0.05]"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-bl ${f.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start gap-4">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border ${f.iconBg}`}>
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-cairo font-bold text-white">{f.title}</h3>
                    <p className="font-cairo mt-1 text-sm leading-relaxed text-white/50">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="كيف-يعمل" className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">{copy.howTitle}</p>
            <p className="font-cairo mt-2 text-3xl font-black text-white md:text-4xl">{copy.ready}</p>
            <p className="font-cairo mt-3 text-white/50">{copy.simple}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative flex flex-col gap-5 rounded-3xl border border-white/[0.07] bg-white/[0.03] p-7"
              >
                {i < STEPS.length - 1 && (
                  <div className="absolute left-0 top-12 hidden h-px w-full -translate-x-1/2 bg-gradient-to-l from-emerald-500/30 to-transparent md:block" />
                )}
                <div className="flex items-center gap-4">
                  <span
                    className="font-cairo text-4xl font-black leading-none"
                    style={{ background: 'linear-gradient(135deg, #10B981, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                  >
                    {step.n}
                  </span>
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <step.icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-cairo text-base font-bold text-white">{step.title}</h3>
                  <p className="font-cairo mt-1.5 text-sm leading-relaxed text-white/50">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Transactions mockup ── */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Transactions list */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03]"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
                <p className="font-cairo font-bold text-white">{copy.transactions}</p>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/40">{lang === 'ar' ? 'أغسطس ٢٠٢٦' : 'August 2026'}</span>
              </div>
              <ul className="divide-y divide-white/[0.04]">
                {transactions.map((tx, i) => (
                  <motion.li
                    key={tx.label + i}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-4 px-6 py-4"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-white/60">
                      {tx.dir === 'in'
                        ? <ArrowDownLeft className="h-4 w-4 text-emerald-400" />
                        : <tx.icon className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-cairo text-sm font-semibold text-white">{tx.label}</p>
                      <p className="font-cairo text-xs text-white/40">{tx.sub}</p>
                    </div>
                    <p className={`font-cairo shrink-0 text-sm font-bold ${tx.color}`}>{tx.amount}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">{copy.transparency}</p>
              <p className="font-cairo mt-2 text-3xl font-black text-white md:text-4xl">
                {copy.counted}
              </p>
              <p className="font-cairo mt-4 leading-relaxed text-white/55">
                Spendy بيجيب المعاملات من كل حساباتك في الوقت الفعلي.
                الفئات بتتطبق تلقائياً — وتقدر تعدّلها بضغطة واحدة.
                قصتك المالية، دايماً محدّثة.
              </p>
              <ul className="mt-6 space-y-3">
                {(isRTL ? ['تصنيف تلقائي للمعاملات', 'إشعارات فورية', 'اكتشاف المدفوعات المتكررة', 'تقسيم المصاريف مع الآخرين'] : ['Automatic transaction categories', 'Instant alerts', 'Recurring payment detection', 'Split spending with others']).map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="font-cairo">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* ── Checklist ── */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div
            className="rounded-3xl border border-white/[0.07] p-8 md:p-12"
            style={{
              background: 'linear-gradient(145deg, rgba(16,185,129,0.05) 0%, rgba(59,130,246,0.05) 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <div className="mb-8 text-center">
              <p className="font-cairo text-2xl font-black text-white md:text-3xl">{copy.checklistTitle}</p>
              <p className="font-cairo mt-2 text-sm text-white/45">{copy.checklistDesc}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {checklist.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-white/65">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="font-cairo">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Download CTA ── */}
        <section
          id="تحميل"
          className="relative mx-5 mb-16 overflow-hidden rounded-3xl p-10 text-center md:mx-12 md:p-16 max-w-6xl lg:mx-auto"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(59,130,246,0.10) 100%)',
            border: '1px solid rgba(16,185,129,0.15)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.07), 0 0 80px -20px rgba(16,185,129,0.25)' }}
          />
          <p className="font-cairo relative text-3xl font-black text-white md:text-4xl lg:text-5xl">
            {copy.cta}
          </p>
          <p className="font-cairo relative mt-3 text-base text-white/50">
            {copy.ctaDesc}
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            {/* App Store */}
            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#0A1628] shadow-[0_0_30px_-5px_rgba(255,255,255,0.25)] transition-all hover:scale-105"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-right">
                <p className="text-xs font-normal opacity-60">{copy.download}</p>
                <p className="text-sm font-extrabold">App Store</p>
              </div>
            </a>
            {/* Google Play */}
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 font-bold text-white transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                boxShadow: '0 0 30px -5px rgba(16,185,129,0.6)',
              }}
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.37.21.8.22 1.21.04l13.1-7.57-2.86-2.86-11.45 10.39zM.64 1.27C.24 1.7 0 2.35 0 3.19v17.62c0 .84.24 1.49.64 1.92l.1.1 9.87-9.87v-.23L.74 1.17l-.1.1zM20.65 10.48l-2.77-1.6-3.15 3.15 3.15 3.15 2.78-1.61c.79-.46.79-1.63-.01-2.09zM4.39.2L17.49 7.77l-2.86 2.86-3.15-3.15L14.63 6l-2.86-2.86L4.39.2z" />
              </svg>
              <div className="text-right">
                <p className="text-xs font-normal opacity-80">{copy.download}</p>
                <p className="text-sm font-extrabold">Google Play</p>
              </div>
            </a>
          </div>
          <p className="font-cairo relative mt-6 text-xs text-white/25">
            © 2026 Spendy — {copy.rights}
          </p>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.05]">
        <Footer />
      </div>
    </div>
  );
}
