import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { AuroraBackground } from '@/components/primitives/AuroraBackground';

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      <AuroraBackground />

      <div className="container-px relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="chip animate-fade-up"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
            Software engineering · AI · Cloud
            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse" />
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-display-xl font-extrabold tracking-tighter2 text-balance text-ink-900 dark:text-white"
          >
            Intelligent software,
            <br className="hidden sm:block" />
            <span className="gradient-text"> built to adapt.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-500 dark:text-ink-300 sm:text-xl"
          >
            UpNexa is a software engineering company building products that adapt to businesses —
            not the other way around. From AI and automation to cloud platforms and mobile apps,
            we engineer for the long term.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <a href="#about" className="btn-primary w-full sm:w-auto">
              Learn more
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#products" className="btn-outline w-full sm:w-auto">
              Explore products
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Floating stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 w-full max-w-3xl"
          >
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl glass shadow-soft sm:grid-cols-4">
              {[
                { label: 'AI Powered', value: 'Engineering' },
                { label: 'Cloud Ready', value: 'Scalable' },
                { label: 'Mobile', value: 'Cross-platform' },
                { label: 'Status', value: 'Launching soon' },
              ].map((item, i) => (
                <div key={item.label} className="bg-white/50 p-5 text-left dark:bg-ink-900/30">
                  <div className="text-xs font-medium uppercase tracking-wider text-ink-400">{item.label}</div>
                  <div className="mt-1.5 text-sm font-semibold text-ink-800 dark:text-ink-100">
                    {item.value}
                  </div>
                  {!reduceMotion && (
                    <motion.div
                      className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-ink-200/70 dark:bg-white/10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + i * 0.08 }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-brand-500 to-brand-300"
                        initial={{ x: '-100%' }}
                        animate={{ x: '0%' }}
                        transition={{ duration: 1.1, delay: 0.7 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-ink-300 dark:text-ink-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <motion.div
          className="flex h-9 w-5 items-start justify-center rounded-full border border-current p-1"
          animate={reduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="h-1.5 w-1 rounded-full bg-current" />
        </motion.div>
      </motion.div>
    </section>
  );
}
