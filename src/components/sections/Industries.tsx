import { Section, SectionHeading } from '@/components/primitives/Section';
import { Stagger, RevealItem } from '@/components/primitives/Reveal';
import { INDUSTRIES } from '@/lib/content';

export function Industries() {
  return (
    <Section id="industries" className="section-alt">
      <SectionHeading
        eyebrow="Industries"
        title={<>Built to fit the way you work.</>}
        description="Adaptability is the point. The same engineering discipline applies across very different industries."
      />

      <Stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {INDUSTRIES.map((industry) => (
          <RevealItem key={industry.name}>
            <div className="group flex h-full items-start gap-4 rounded-2xl border border-ink-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04]">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300">
                <industry.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-ink-900 dark:text-white">{industry.name}</h3>
                <p className="mt-1 text-pretty text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                  {industry.description}
                </p>
              </div>
            </div>
          </RevealItem>
        ))}
      </Stagger>
    </Section>
  );
}
