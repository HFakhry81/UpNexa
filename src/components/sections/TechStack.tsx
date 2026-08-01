import { Section, SectionHeading } from '@/components/primitives/Section';
import { Stagger, RevealItem } from '@/components/primitives/Reveal';
import { TECH_STACK } from '@/lib/content';

export function TechStack() {
  return (
    <Section id="stack" className="section-alt">
      <SectionHeading
        eyebrow="Technology stack"
        title={<>Tools we trust to build on.</>}
        description="A focused, proven stack. We choose technology based on the problem — never the other way around."
      />

      <Stagger className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.05}>
        {TECH_STACK.map((tech) => (
          <RevealItem key={tech.name}>
            <div className="group flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-ink-200/80 bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300/70 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-brand-400/40">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-all group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300">
                <tech.icon className="h-6 w-6" />
              </span>
              <span className="text-sm font-semibold text-ink-700 dark:text-ink-200">{tech.name}</span>
            </div>
          </RevealItem>
        ))}
      </Stagger>
    </Section>
  );
}
