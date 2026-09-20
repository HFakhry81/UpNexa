import { motion } from 'framer-motion';
import { Lightbulb, ShieldCheck, Sparkles, Scale, Repeat, Target } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

const VALUE_ICONS = [Lightbulb, ShieldCheck, Sparkles, Scale, Repeat, Target];
const VALUE_KEYS = ['innovation', 'trust', 'simplicity', 'scalability', 'adaptability', 'longterm'] as const;

export function AboutPage() {
  const { t } = useLang();

  return (
    <main className="overflow-hidden pt-28 sm:pt-32">
      {/* ── Hero ── */}
      <section className="relative isolate pb-20">
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-2" />
        </div>
        <div className="container-px relative">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="badge-soon"
            >
              {t.about.eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold leading-[1.3] tracking-tight text-ink-900 dark:text-white sm:text-5xl"
            >
              {t.about.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 dark:text-ink-300"
            >
              {t.about.desc}
            </motion.p>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision / Where ── */}
      <section className="py-16 sm:py-20">
        <div className="container-px">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              { title: t.about.mission, desc: t.about.missionDesc },
              { title: t.about.vision, desc: t.about.visionDesc },
              { title: t.about.where, desc: t.about.whereDesc },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-ink-200/80 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/[0.03]"
              >
                <h3 className="text-lg font-bold text-ink-900 dark:text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-16 sm:py-24">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="badge-soon">{t.about.values}</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.3] tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              {t.about.valuesTitle}
            </h2>
          </motion.div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUE_KEYS.map((key, i) => {
              const Icon = VALUE_ICONS[i];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink-900 dark:text-white">{t.about[key]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{t.about[`${key}Desc`] as string}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
