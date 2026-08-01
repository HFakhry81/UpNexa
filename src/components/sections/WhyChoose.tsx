import { Section, SectionHeading } from '@/components/primitives/Section';
import { Stagger, RevealItem } from '@/components/primitives/Reveal';
import { WHY_CARDS } from '@/lib/content';

export function WhyChoose() {
  return (
    <Section id="why" className="section-alt">
      <SectionHeading
        eyebrow="Why UpNexa"
        title={<>Engineered for what comes next.</>}
        description="Every decision we make — from architecture to support — is guided by how a product will perform years from now, not just at launch."
      />

      <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {WHY_CARDS.map((card, i) => (
          <RevealItem key={card.title}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300/70 hover:shadow-lift dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-brand-400/40">
              {/* Hover gradient wash */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-400/0 blur-3xl transition-all duration-500 group-hover:bg-brand-400/20" />

              <div className="relative flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300">
                  <card.icon className="h-5 w-5" />
                </span>
                <span className="text-5xl font-extrabold text-ink-100 dark:text-white/5">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="relative mt-5 text-xl font-bold text-ink-900 dark:text-white">{card.title}</h3>
              <p className="relative mt-2 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
                {card.description}
              </p>
            </div>
          </RevealItem>
        ))}
      </Stagger>
    </Section>
  );
}
