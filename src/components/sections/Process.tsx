import { Section, SectionHeading } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { PROCESS_STEPS } from '@/lib/content';

export function Process() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow="Development process"
        title={<>From idea to support — one disciplined path.</>}
        description="A clear, repeatable process that keeps quality high at every stage and leaves nothing to chance."
      />

      <div className="mt-16">
        {/* Desktop timeline */}
        <div className="relative hidden lg:block">
          <div className="absolute left-0 right-0 top-9 h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent dark:via-brand-500/40" />
          <div className="grid grid-cols-7 gap-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="group relative flex flex-col items-center text-center">
                  <div className="relative z-10 grid h-[4.5rem] w-[4.5rem] place-items-center rounded-2xl border border-ink-200/80 bg-white shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand-300 group-hover:shadow-lift dark:border-white/10 dark:bg-ink-900">
                    <step.icon className="h-6 w-6 text-brand-600 dark:text-brand-400" />
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-sm font-bold text-ink-900 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-500 dark:text-ink-300">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / tablet vertical timeline */}
        <div className="relative lg:hidden">
          <div className="absolute bottom-0 left-[1.75rem] top-0 w-px bg-gradient-to-b from-brand-300 via-brand-300 to-transparent dark:via-brand-500/40" />
          <ul className="space-y-6">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="relative flex gap-5">
                  <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-ink-200/80 bg-white shadow-soft dark:border-white/10 dark:bg-ink-900">
                    <step.icon className="h-6 w-6 text-brand-600 dark:text-brand-400" />
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="text-base font-bold text-ink-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1.5 text-pretty text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
