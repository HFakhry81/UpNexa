import { type ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

/** Standard vertical-section wrapper with consistent padding + max width. */
export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="container-px">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

/** Eyebrow + title + optional description block, consistent across the site. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignClass} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-display-md font-bold tracking-tightish text-balance text-ink-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="text-lg leading-relaxed text-ink-500 dark:text-ink-300 text-pretty">
          {description}
        </p>
      )}
    </Reveal>
  );
}
