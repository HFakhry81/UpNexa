import { Target, Eye, Rocket } from 'lucide-react';
import { Section, SectionHeading } from '@/components/primitives/Section';
import { Reveal, Stagger, RevealItem } from '@/components/primitives/Reveal';
import { CORE_VALUES } from '@/lib/content';

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About UpNexa"
        title={<>A software company built for the long term.</>}
        description="UpNexa is an online-first software engineering company preparing for launch. We exist to build intelligent, adaptable software that fits the way businesses actually work — and to do so with the discipline and care that enterprise-grade products deserve."
      />

      {/* Story + mission + vision */}
      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        <Reveal>
          <article className="card h-full p-7">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <Target className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-ink-900 dark:text-white">Our mission</h3>
            <p className="mt-3 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
              Build intelligent software that adapts to businesses instead of forcing businesses
              to adapt to software.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="card h-full p-7">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <Eye className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-ink-900 dark:text-white">Our vision</h3>
            <p className="mt-3 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
              Become one of the world's most trusted software companies by building scalable
              digital products that simplify business and everyday life.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.2}>
          <article className="card h-full p-7">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <Rocket className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-ink-900 dark:text-white">Where we stand</h3>
            <p className="mt-3 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
              We are an online-only company preparing for launch. Our flagship products, Fanni and
              Spendy, are in active development — engineered carefully, not rushed to market.
            </p>
          </article>
        </Reveal>
      </div>

      {/* Core values */}
      <div className="mt-20">
        <Reveal className="mb-10 text-center">
          <span className="eyebrow">Core values</span>
          <h3 className="mt-3 text-display-md font-bold tracking-tightish text-balance text-ink-900 dark:text-white">
            What we build on.
          </h3>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {CORE_VALUES.map((value) => (
            <RevealItem key={value.title}>
              <div className="group card h-full p-6 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft transition-transform group-hover:scale-105">
                  <value.icon className="h-5 w-5" />
                </span>
                <h4 className="mt-5 text-lg font-bold text-ink-900 dark:text-white">{value.title}</h4>
                <p className="mt-2 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
                  {value.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
