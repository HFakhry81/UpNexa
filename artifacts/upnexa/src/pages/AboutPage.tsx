import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  ArrowUpRight,
  Cable,
  Cloud,
  Layers,
  Network,
  ShieldCheck,
  Sparkles,
  Workflow,
  Server,
  Cpu,
  Camera,
  Code2,
  Database,
  Lock,
  Scale,
  Link2,
} from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

const VALUE_ICONS = [Link2, Scale, Lock] as const;
const VALUE_KEYS = ['integration', 'reliability', 'security'] as const;

const ECO_ICONS = [Cable, Network, Camera, Code2, Cloud, Database] as const;
const ECO_KEYS = ['sites', 'networks', 'security', 'software', 'cloud', 'apis'] as const;

export function AboutPage() {
  const { t, isRTL } = useLang();
  const Arrow = ArrowUpRight;

  return (
    <main className="overflow-x-hidden pt-28 sm:pt-32">
      {/* Hero */}
      <section className="relative isolate pb-16 sm:pb-20">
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
              className="badge-soon inline-flex items-center gap-2"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.about.eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl md:text-6xl"
            >
              {t.about.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="mx-auto mt-5 max-w-3xl text-xl font-bold leading-relaxed text-brand-700 dark:text-brand-300 sm:text-2xl"
            >
              {t.about.slogan}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-ink-600 dark:text-ink-300 sm:text-lg"
            >
              {t.about.desc}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Layers diagram */}
      <section className="py-12 sm:py-16">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="badge-soon inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5" />
              {t.about.layersEyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.about.layersTitle}
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">{t.about.layersDesc}</p>
          </motion.div>

          <div className="mx-auto mt-12 max-w-4xl space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-visible rounded-[2rem] border border-brand-200/80 bg-gradient-to-br from-brand-50 via-white to-white p-9 shadow-soft dark:border-brand-400/20 dark:from-brand-500/15 dark:via-white/[0.04] dark:to-white/[0.02] sm:p-12"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg dark:bg-brand-500">
                  <Cloud className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                    {t.about.superLabel}
                  </p>
                  <h3 className="text-xl font-extrabold text-ink-900 dark:text-white">{t.about.superTitle}</h3>
                </div>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-600 dark:text-ink-300 sm:text-base">
                {t.about.superDesc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {t.about.superItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-brand-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink-700 dark:border-brand-400/30 dark:bg-white/5 dark:text-ink-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="flex justify-center" aria-hidden="true">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-brand-600 shadow-soft dark:border-white/10 dark:bg-white/5 dark:text-brand-300">
                <Workflow className="h-4 w-4" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="relative overflow-visible rounded-[2rem] border border-ink-200/80 bg-gradient-to-br from-ink-50 via-white to-white p-9 shadow-soft dark:border-white/10 dark:from-white/[0.06] dark:via-white/[0.03] dark:to-transparent sm:p-12"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-900 text-white shadow-lg dark:bg-white dark:text-ink-900">
                  <Server className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                    {t.about.infraLabel}
                  </p>
                  <h3 className="text-xl font-extrabold text-ink-900 dark:text-white">{t.about.infraTitle}</h3>
                </div>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-600 dark:text-ink-300 sm:text-base">
                {t.about.infraDesc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {t.about.infraItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 dark:border-white/15 dark:bg-white/5 dark:text-ink-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="py-12 sm:py-16">
        <div className="container-px">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {[
              { title: t.about.vision, desc: t.about.visionDesc, icon: Cpu },
              { title: t.about.mission, desc: t.about.missionDesc, icon: ShieldCheck },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-[2rem] border border-ink-200/80 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <card.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-ink-900 dark:text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300 sm:text-base">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services ecosystem */}
      <section className="py-12 sm:py-20">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="badge-soon">{t.about.ecosystemEyebrow}</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.about.ecosystemTitle}
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">{t.about.ecosystemDesc}</p>
          </motion.div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ECO_KEYS.map((key, i) => {
              const Icon = ECO_ICONS[i];
              const item = t.about.ecosystem[key];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="group rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink-100 text-ink-700 transition-colors group-hover:bg-brand-50 group-hover:text-brand-700 dark:bg-white/5 dark:text-ink-200 dark:group-hover:bg-brand-500/15 dark:group-hover:text-brand-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-12 sm:py-20">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="badge-soon">{t.about.values}</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.about.valuesTitle}
            </h2>
          </motion.div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {VALUE_KEYS.map((key, i) => {
              const Icon = VALUE_ICONS[i];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-[2rem] border border-ink-200/80 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ink-900 dark:text-white">{t.about[key]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                    {t.about[`${key}Desc` as 'integrationDesc']}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-4xl overflow-visible rounded-[2rem] border border-brand-200/70 bg-gradient-to-br from-brand-600 via-brand-700 to-ink-900 p-12 text-center text-white shadow-soft sm:p-16"
          >
            <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
              <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-brand-300/30 blur-3xl" />
            </div>
            <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">{t.about.ctaTitle}</h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {t.about.ctaDesc}
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-800 shadow-lg transition-transform hover:-translate-y-0.5"
              >
                {t.about.ctaButton}
                <Arrow className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
              <a
                href="mailto:Info@UpNexa-eg.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/15"
              >
                Info@UpNexa-eg.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
