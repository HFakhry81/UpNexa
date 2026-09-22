import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { Link } from 'wouter';
import { useLang } from '@/context/LanguageContext';
import { ENTERPRISE_SERVICES } from '@/constants/enterpriseServices';

const SERVICE_ICON_MAP = {
  Network,
  ShieldCheck,
  Workflow,
  Building2,
  GraduationCap,
} as const;

const SERVICE_TONES = {
  infrastructure: 'from-indigo-500/15 to-blue-500/5',
  cybersecurity: 'from-cyan-500/15 to-indigo-500/5',
  'digital-transformation': 'from-purple-500/15 to-fuchsia-500/5',
  'smart-cities': 'from-emerald-500/15 to-teal-500/5',
  training: 'from-amber-500/15 to-orange-500/5',
} as const;

const SERVICES = ENTERPRISE_SERVICES.map((item) => ({
  slug: item.slug,
  key: item.key,
  icon: SERVICE_ICON_MAP[item.iconName],
  tone: SERVICE_TONES[item.slug],
}));

export function ServicesPage() {
  const { t, isRTL } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;

  return (
    <main className="overflow-hidden pt-28 sm:pt-32">
      <section className="relative isolate pb-16">
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-3" />
        </div>
        <div className="container-px relative">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="badge-soon">
              {t.servicesIndex.eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold leading-[1.3] tracking-tight text-ink-900 dark:text-white sm:text-5xl"
            >
              {t.servicesIndex.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 dark:text-ink-300"
            >
              {t.servicesIndex.desc}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-px">
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((item, index) => {
              const service = t.services[item.key];
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={`/services/${item.slug}`}
                    className={`group relative flex h-full min-h-64 flex-col overflow-hidden rounded-3xl border border-ink-200/80 bg-gradient-to-br ${item.tone} bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-slate-950/40`}
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h2 className="mt-5 text-lg font-bold text-ink-900 dark:text-white">{service.title}</h2>
                    <p className="mt-2 text-sm font-semibold text-brand-600 dark:text-brand-300">{service.tagline}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{service.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300">
                      {t.servicesIndex.viewDetails}
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}