import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Section } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';

export function Testimonials() {
  return (
    <Section id="testimonials" className="section-alt">
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">
          <Sparkles className="h-3.5 w-3.5" />
          Testimonials
        </span>
        <h2 className="mt-4 text-display-md font-bold tracking-tightish text-balance text-ink-900 dark:text-white">
          Your success story starts here.
        </h2>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-500 dark:text-ink-300">
          UpNexa is preparing for launch, so we don't have case studies to show yet — and we won't
          fabricate them. What we offer instead is a commitment to engineering that earns trust over
          time. We'd like the first success story here to be yours.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#contact" className="btn-primary w-full sm:w-auto">
            Start the conversation
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#products" className="btn-outline w-full sm:w-auto">
            See what we're building
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
