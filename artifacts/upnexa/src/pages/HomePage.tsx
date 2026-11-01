import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Network,
  ShieldCheck,
  Workflow,
  GraduationCap,
  Sparkles,
  Apple,
  Smartphone,
  Star,
  Shield,
  Clock,
  Users,
  Zap,
  MapPin,
  Wrench,
  TrendingUp,
  Target,
  Bell,
  BarChart3,
} from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { ENTERPRISE_SERVICES } from '@/constants/enterpriseServices';
import { OptimizedImage } from '@/components/media/OptimizedImage';

const SERVICE_ICON_MAP = {
  Network,
  ShieldCheck,
  Workflow,
  Building2,
  GraduationCap,
} as const;

const TRUST_STATS = [
  { icon: Star, key: 'stat1', labelKey: 'stat1label' },
  { icon: Shield, key: 'stat2', labelKey: 'stat2label' },
  { icon: Clock, key: 'stat3', labelKey: 'stat3label' },
] as const;

export function HomePage() {
  const { t, isRTL, lang } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;

  return (
    <main className="home-page overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="homepage-hero relative isolate overflow-x-hidden pb-24 pt-28 sm:pb-28 sm:pt-36">
        {/* Aurora */}
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-2" />
          <div className="aurora aurora-3" />
        </div>
        <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

        <div className="container-px relative">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.94fr)_minmax(25rem,0.86fr)] lg:gap-16">
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="glass-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-brand-700 dark:text-brand-200"
                data-testid="badge-hero-positioning"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t.hero.badge}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mt-6 max-w-3xl text-4xl font-extrabold page-title leading-[1.618] tracking-[-0.035em] text-ink-900 dark:text-white sm:text-5xl md:text-6xl"
                data-testid="text-hero-title"
              >
                {t.hero.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16 }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 dark:text-ink-300"
                data-testid="text-hero-subtitle"
              >
                {t.hero.subtitle}
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24 }}
                className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              >
                <Link
                  href="/products/mawsed"
                  className="hero-cta group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}
                  data-testid="link-hero-mawsed"
                >
                  <OptimizedImage src="/assets/icons/Mawsed_Small_Icon.png" alt="" widths={[40, 80]} sizes="20px" width={20} height={20} priority className="h-5 w-5 rounded-md bg-white object-contain p-0.5" />
                  {t.products.mawsed}
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/products/fanni"
                  className="hero-cta hero-cta-fanni group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  data-testid="link-hero-fanni"
                >
                  <OptimizedImage src="/assets/icons/Fanni_Clean_Icon.png" alt="" widths={[40, 64]} sizes="20px" width={20} height={20} priority className="h-5 w-5 rounded-md bg-white object-contain p-0.5" />
                  {t.hero.ctaFanni}
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/products/spendy"
                  className="hero-cta hero-cta-spendy group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  data-testid="link-hero-spendy"
                >
                  <OptimizedImage src="/assets/icons/Spendy_Clean_Icon.png" alt="" widths={[40, 64]} sizes="20px" width={20} height={20} priority className="h-5 w-5 rounded-md bg-white object-contain p-0.5" />
                  {t.hero.ctaSpendy}
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>

              {/* Quick stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.36 }}
                className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {[
                  { label: t.hero.stat1, val: t.hero.stat1val },
                  { label: t.hero.stat2, val: t.hero.stat2val },
                  { label: t.hero.stat3, val: t.hero.stat3val },
                  { label: t.hero.stat4, val: t.hero.stat4val },
                ].map((s) => (
                  <div key={s.label} className="hero-stat glass rounded-2xl px-4 py-3" data-testid={`stat-hero-${s.label}`}>
                    <p className="text-sm font-bold text-ink-900 dark:text-white">{s.val}</p>
                    <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <HeroConsole t={t} lang={lang} />
          </div>
        </div>
      </section>

      {/* ── PRODUCT SPOTLIGHT ── */}
      <section className="relative py-20 sm:py-28">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="badge-soon">{t.spotlight.eyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.spotlight.title}
            </h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-300">{t.spotlight.desc}</p>
          </motion.div>

          <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Maw3ed card */}
            <ProductCard
              href="/products/mawsed"
              name={t.products.mawsed}
              tagline={t.spotlight.mawsedTagline}
              desc={t.spotlight.mawsedDesc}
              logoSrc="/assets/icons/Mawsed_Clean_Icon.png"
              accentFrom="#2563EB"
              accentTo="#1D4ED8"
              features={[
                { icon: Clock, key: 'Booking247' },
                { icon: CalendarDays, key: 'MultiStaff' },
                { icon: Building2, key: 'AllSectors' },
              ]}
              viewLabel={t.spotlight.viewDetails}
              Arrow={Arrow}
              lang={lang}
            />

            {/* Fanni card */}
            <ProductCard
              href="/products/fanni"
              name={t.products.fanni}
              tagline={t.spotlight.fanniTagline}
              desc={t.spotlight.fanniDesc}
              logoSrc="/assets/icons/Fanni_Clean_Icon.png"
              accentFrom="#F5A623"
              accentTo="#E8940F"
              features={[
                { icon: MapPin, key: 'GPS' },
                { icon: Users, key: 'Connect' },
                { icon: Zap, key: 'OneTap' },
              ]}
              viewLabel={t.spotlight.viewDetails}
              Arrow={Arrow}
              lang={lang}
            />

            {/* Spendy card */}
            <ProductCard
              href="/products/spendy"
              name={t.products.spendy}
              tagline={t.spotlight.spendyTagline}
              desc={t.spotlight.spendyDesc}
              logoSrc="/assets/icons/Spendy_Clean_Icon.png"
              accentFrom="#10B981"
              accentTo="#059669"
              features={[
                { icon: BarChart3, key: 'Track' },
                { icon: Target, key: 'Reports' },
                { icon: Shield, key: 'Secure' },
              ]}
              viewLabel={t.spotlight.viewDetails}
              Arrow={Arrow}
              lang={lang}
            />
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE SERVICES ── */}
      <section className="relative py-20 sm:py-28">
        {/* Subtle background shift */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-50/50 to-transparent dark:via-white/[0.02]" />
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="badge-soon">{t.services.eyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-300">{t.services.desc}</p>
          </motion.div>

          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ENTERPRISE_SERVICES.map((item, i) => {
              const Icon = SERVICE_ICON_MAP[item.iconName];
              const service = t.services[item.key];
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Link
                    href={`/services/${item.slug}`}
                    className="group relative flex h-full min-h-[16rem] flex-col overflow-visible rounded-3xl border border-ink-200/80 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:-translate-y-1 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                    data-testid={`link-service-${item.key}`}
                  >
                    {/* Glow on hover */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background: 'radial-gradient(400px circle at 50% 0%, rgba(99,102,241,0.08), transparent 60%)',
                      }}
                    />
                    <div className="relative flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-ink-900 dark:text-white">{service.title}</h3>
                        <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-300">{service.tagline}</p>
                      </div>
                    </div>
                    <p className="card-copy relative mt-4 flex-1 text-sm leading-relaxed">{service.desc}</p>
                    <div className="relative mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300">
                      {t.services.learnMore}
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TRUST BANNER ── */}
      <section className="relative py-20 sm:py-24">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-5xl overflow-visible rounded-3xl border border-ink-200/80 bg-gradient-to-br from-ink-50 to-white p-12 shadow-soft dark:border-white/10 dark:from-white/[0.04] dark:to-white/[0.01] sm:p-16"
          >
            <div className="text-center">
              <h2 className="text-2xl font-extrabold page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-3xl">
                {t.trust.title}
              </h2>
              <p className="mt-3 text-ink-500 dark:text-ink-400">{t.trust.desc}</p>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {TRUST_STATS.map((stat, i) => (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    <stat.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-3xl font-extrabold text-ink-900 dark:text-white">{t.trust[stat.key]}</p>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{t.trust[stat.labelKey]}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

type HeroConsoleProps = {
  t: ReturnType<typeof useLang>['t'];
  lang: 'ar' | 'en';
};

function HeroConsole({ t, lang }: HeroConsoleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: lang === 'ar' ? -24 : 24, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="hero-console-wrap"
      data-testid="hero-console"
    >
      <div className="hero-console-orbit hero-console-orbit-one" aria-hidden="true" />
      <div className="hero-console-orbit hero-console-orbit-two" aria-hidden="true" />
      <div className="hero-console-glow" aria-hidden="true" />

      <div className="hero-console relative">
        <div className="hero-console-topline">
          <span className="inline-flex items-center gap-2">
            <span className="hero-console-mark">
              <span />
              <span />
              <span />
            </span>
            {t.homeConsole.systemLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="hero-live-dot" />
            {t.homeConsole.liveStatus}
          </span>
        </div>

        <div className="hero-console-heading">
          <div>
            <p className="hero-console-kicker">{t.homeConsole.kicker}</p>
            <h2>{t.homeConsole.title}</h2>
          </div>
          <span className="hero-console-arrow" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="hero-console-chart" aria-hidden="true">
          <div className="hero-chart-labels">
            {t.homeConsole.series.map((label) => <span key={label}>{label}</span>)}
          </div>
          <div className="hero-chart-lines">
            <span />
            <span />
            <span />
            <span />
          </div>
          <svg className="hero-chart-line" viewBox="0 0 420 120" fill="none" preserveAspectRatio="none">
            <path d="M0 102 C38 96, 42 80, 76 87 S115 103, 142 66 S176 83, 208 56 S248 62, 276 35 S315 54, 342 25 S385 28, 420 8" />
            <path className="hero-chart-line-soft" d="M0 110 C38 104, 42 92, 76 98 S115 110, 142 78 S176 94, 208 67 S248 75, 276 46 S315 66, 342 37 S385 42, 420 20" />
          </svg>
          <span className="hero-chart-point" />
        </div>

        <div className="hero-console-metrics">
          <div className="hero-console-metric">
            <span>{t.hero.stat1}</span>
            <strong>{t.hero.stat1val}</strong>
            <i className="hero-metric-pulse hero-metric-pulse-purple" />
          </div>
          <div className="hero-console-metric">
            <span>{t.hero.stat2}</span>
            <strong>{t.hero.stat2val}</strong>
            <i className="hero-metric-pulse hero-metric-pulse-cyan" />
          </div>
        </div>

        <div className="hero-console-footer">
          <span>{t.homeConsole.longTerm}</span>
          <span className="hero-console-footer-track"><span /></span>
          <span>{t.homeConsole.readyToScale}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Product Spotlight Card ─── */
type ProductCardProps = {
  href: string;
  name: string;
  tagline: string;
  desc: string;
  logoSrc: string;
  accentFrom: string;
  accentTo: string;
  features: { icon: React.ComponentType<{ className?: string }>; key: string }[];
  viewLabel: string;
  Arrow: typeof ArrowRight;
  lang: 'ar' | 'en';
};

function ProductCard({ href, name, tagline, desc, logoSrc, accentFrom, accentTo, features, viewLabel, Arrow, lang }: ProductCardProps) {
  const featureLabels: Record<string, { ar: string; en: string }> = {
    GPS: { ar: 'تحديد الموقع', en: 'Geo-location' },
    Connect: { ar: 'ربط العملاء بالفنيين', en: 'Connect customers & pros' },
    OneTap: { ar: 'طلب بضغطة زر', en: 'Request in one tap' },
    Track: { ar: 'تتبع النفقات', en: 'Expense tracking' },
    Reports: { ar: 'تقارير مالية تفاعلية', en: 'Interactive reports' },
    Secure: { ar: 'أمان وسهولة', en: 'Secure & simple' },
    Booking247: { ar: 'موظف حجز 24/7', en: '24/7 Booking Assistant' },
    MultiStaff: { ar: 'تقويم متعدد الموظفين', en: 'Multi-Staff Calendar' },
    AllSectors: { ar: 'عيادات ومراكز وخدمات', en: 'Clinics & Services' },
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative min-h-[15rem] overflow-visible rounded-3xl border border-ink-200/80 bg-white p-9 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
      data-testid={`card-product-${name}`}
    >
      {/* Accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(400px circle at 50% 0%, ${accentFrom}15, transparent 60%)` }}
      />

      <div className="relative flex items-center gap-4">
        <div
          className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-ink-200/60 bg-white p-2 dark:border-white/15"
        >
          <OptimizedImage
            src={logoSrc}
            alt=""
            widths={[64, 128, 256]}
            sizes="64px"
            width={64}
            height={64}
            className="h-full w-full object-contain"
            draggable={false}
          />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-ink-900 dark:text-white">{name}</h3>
          <p className="mt-0.5 text-sm font-medium" style={{ color: accentFrom }}>{tagline}</p>
        </div>
      </div>

      <p className="card-copy relative mt-5 text-sm leading-relaxed">{desc}</p>

      {/* Feature pills — spaced clear of body copy */}
      <div className="relative z-10 mt-6 flex flex-wrap gap-2.5">
        {features.map((f) => (
          <span
            key={f.key}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold"
            style={{ borderColor: `${accentFrom}55`, background: `${accentFrom}18`, color: accentFrom }}
          >
            <f.icon className="h-3.5 w-3.5 shrink-0" />
            {featureLabels[f.key]?.[lang] ?? f.key}
          </span>
        ))}
      </div>

      {/* CTAs */}
      <div className="relative mt-7 flex flex-wrap items-center gap-3">
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:-translate-y-0.5"
          data-testid={`link-product-details-${name}`}
          style={{ background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})` }}
        >
          {viewLabel}
          <Arrow className="h-4 w-4" />
        </Link>
        <div className="flex items-center gap-2">
          <StoreBadge store="google" accent={accentFrom} />
          <StoreBadge store="apple" accent={accentFrom} />
        </div>
      </div>
    </motion.div>
  );
}

function StoreBadge({ store, accent }: { store: 'google' | 'apple'; accent: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold text-ink-600 dark:text-ink-300"
      style={{ borderColor: `${accent}25` }}
    >
      {store === 'apple' ? <Apple className="h-4 w-4" /> : <Smartphone className="h-4 w-4" />}
      {store === 'apple' ? 'App Store' : 'Google Play'}
    </span>
  );
}
