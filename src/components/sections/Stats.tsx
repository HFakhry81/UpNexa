import { motion } from 'framer-motion';
import { Section } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { STATS } from '@/lib/content';

export function Stats() {
  return (
    <Section id="stats">
      <div className="relative overflow-hidden rounded-4xl border border-ink-200/80 bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white shadow-glow sm:p-12">
        {/* Decorative animated glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        <div className="relative">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-100">
              Where we stand
            </span>
            <h2 className="mt-3 text-display-md font-bold tracking-tightish text-balance">
              A young company with a long-term horizon.
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-brand-100/90">
              UpNexa is preparing for launch. Rather than fabricate achievements, we share where we
              genuinely are — and where we're headed.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <stat.icon className="h-6 w-6 text-brand-100" />
                  <div className="mt-4 text-xl font-extrabold tracking-tightish sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-brand-100/80">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
