import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  HardHat,
  Wallet,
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

const SERVICE_KEYS = [
  'smartBuildings',
  'networks',
  'cybersecurity',
  'digitalTransform',
  'training',
] as const;

const SERVICE_ICONS = [
  Building2,
  Network,
  ShieldCheck,
  Workflow,
  GraduationCap,
];

const SERVICE_SLUGS = [
  'smart-cities',
  'infrastructure',
  'cybersecurity',
  'digital-transformation',
  'training',
];

const TRUST_STATS = [
  { icon: Star, key: 'stat1', labelKey: 'stat1label' },
  { icon: Shield, key: 'stat2', labelKey: 'stat2label' },
  { icon: Clock, key: 'stat3', labelKey: 'stat3label' },
] as const;

export function HomePage() {
  const { t, isRTL } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;

  return (
    <main className="overflow-hidden">
      {/* ── HERO ── */}
      <section className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-40">
        {/* Aurora */}
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-2" />
          <div className="aurora aurora-3" />
        </div>

        <div className="container-px relative">
          <div className="mx-auto max-w-4xl text-center">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-badge inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-brand-700 dark:text-brand-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.hero.badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink-900 dark:text-white sm:text-5xl md:text-6xl"
            >
              {t.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 dark:text-ink-300"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                href="/products/fanni"
                className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #FF9F1C 0%, #F6730B 100%)',
                  boxShadow: '0 4px 24px -4px rgba(255,159,28,0.5)',
                }}
              >
                <HardHat className="h-4.5 w-4.5" />
                {t.hero.ctaFanni}
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/products/spendy"
                className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                  boxShadow: '0 4px 24px -4px rgba(16,185,129,0.5)',
                }}
              >
                <Wallet className="h-4.5 w-4.5" />
                {t.hero.ctaSpendy}
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Quick stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {[
                { label: t.hero.stat1, val: t.hero.stat1val },
                { label: t.hero.stat2, val: t.hero.stat2val },
                { label: t.hero.stat3, val: t.hero.stat3val },
                { label: t.hero.stat4, val: t.hero.stat4val },
              ].map((s) => (
                <div key={s.label} className="glass rounded-2xl px-4 py-3 text-center">
                  <p className="text-sm font-bold text-ink-900 dark:text-white">{s.val}</p>
                  <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">{s.label}</p>
                </div>
              ))}
            </motion.div>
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
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.spotlight.title}
            </h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-300">{t.spotlight.desc}</p>
          </motion.div>

          <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-2">
            {/* Fanni card */}
            <ProductCard
              href="/products/fanni"
              name={t.products.fanni}
              tagline={t.spotlight.fanniTagline}
              desc={t.spotlight.fanniDesc}
              logoSrc="/assets/icons/Fanni_Clean_Icon.png"
              accentFrom="#FF9F1C"
              accentTo="#F6730B"
              features={[
                { icon: MapPin, key: 'GPS' },
                { icon: Users, key: 'Connect' },
                { icon: Zap, key: 'OneTap' },
              ]}
              viewLabel={t.spotlight.viewDetails}
              Arrow={Arrow}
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
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-300">{t.services.desc}</p>
          </motion.div>

          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_KEYS.map((key, i) => {
              const Icon = SERVICE_ICONS[i];
              const service = t.services[key];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Link
                    href={`/services/${SERVICE_SLUGS[i]}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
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
                    <p className="relative mt-4 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{service.desc}</p>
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
            className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-ink-200/80 bg-gradient-to-br from-ink-50 to-white p-10 shadow-soft dark:border-white/10 dark:from-white/[0.04] dark:to-white/[0.01] sm:p-14"
          >
            <div className="text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-3xl">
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

/* ─── Product Spotlight Card ─── */
type ProductCardProps = {
  href: string;
  name: string;
  tagline: string;
  desc: string;
  logoSrc: string;
  accentFrom: string;
  accentTo: string;
  features: { icon: typeof MapPin; key: string }[];
  viewLabel: string;
  Arrow: typeof ArrowRight;
};

function ProductCard({ href, name, tagline, desc, logoSrc, accentFrom, accentTo, features, viewLabel, Arrow }: ProductCardProps) {
  const featureLabels: Record<string, { ar: string; en: string }> = {
    GPS: { ar: 'تحديد الموقع', en: 'Geo-location' },
    Connect: { ar: 'ربط العملاء بالفنيين', en: 'Connect customers & pros' },
    OneTap: { ar: 'طلب بضغطة زر', en: 'Request in one tap' },
    Track: { ar: 'تتبع النفقات', en: 'Expense tracking' },
    Reports: { ar: 'تقارير مالية تفاعلية', en: 'Interactive reports' },
    Secure: { ar: 'أمان وسهولة', en: 'Secure & simple' },
  };
  const lang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
    >
      {/* Accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(400px circle at 50% 0%, ${accentFrom}15, transparent 60%)` }}
      />

      <div className="relative flex items-center gap-4">
        <div
          className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border p-2"
          style={{ borderColor: `${accentFrom}40`, background: `${accentFrom}15` }}
        >
          <img src={logoSrc} alt={name} className="h-full w-full object-contain" draggable="false" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-ink-900 dark:text-white">{name}</h3>
          <p className="mt-0.5 text-sm font-medium" style={{ color: accentFrom }}>{tagline}</p>
        </div>
      </div>

      <p className="relative mt-5 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{desc}</p>

      {/* Feature pills */}
      <div className="relative mt-5 flex flex-wrap gap-2">
        {features.map((f) => (
          <span
            key={f.key}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold"
            style={{ borderColor: `${accentFrom}30`, background: `${accentFrom}10`, color: accentFrom }}
          >
            <f.icon className="h-3.5 w-3.5" />
            {featureLabels[f.key]?.[lang] ?? f.key}
          </span>
        ))}
      </div>

      {/* CTAs */}
      <div className="relative mt-7 flex flex-wrap items-center gap-3">
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.03]"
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
