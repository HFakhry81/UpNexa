import { Section, SectionHeading } from '@/components/primitives/Section';
import { Stagger, RevealItem } from '@/components/primitives/Reveal';
import { CAPABILITIES } from '@/lib/content';

export function Capabilities() {
  return (
    <Section id="capabilities">
      <SectionHeading
        eyebrow="Capabilities"
        title={<>Where we focus our engineering.</>}
        description="Six disciplines shape how UpNexa delivers software — each one applied where it creates measurable value, not as a checkbox."
      />

      <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {CAPABILITIES.map((cap) => (
          <RevealItem key={cap.title}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04]">
              <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300">
                <cap.icon className="h-5 w-5" />
              </span>

              <h3 className="mt-5 text-xl font-bold text-ink-900 dark:text-white">{cap.title}</h3>
              <p className="mt-2.5 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
                {cap.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {cap.points.map((point) => (
                  <li key={point} className="chip">{point}</li>
                ))}
              </ul>
            </article>
          </RevealItem>
        ))}
      </Stagger>
    </Section>
  );
}
