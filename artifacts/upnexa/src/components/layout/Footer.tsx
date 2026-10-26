import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { useLang } from '@/context/LanguageContext';
import { ENTERPRISE_SERVICES } from '@/constants/enterpriseServices';
import type { SVGProps } from 'react';

const PRODUCT_LINKS = [
  { slug: 'mawsed', key: 'mawsed' as const },
  { slug: 'fanni', key: 'fanni' as const },
  { slug: 'spendy', key: 'spendy' as const },
];

const SERVICE_LINKS = ENTERPRISE_SERVICES.map(({ slug, key }) => ({ slug, key }));

type SocialIcon = (props: SVGProps<SVGSVGElement>) => JSX.Element;

const LinkedInIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const FacebookIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const InstagramIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
  </svg>
);

const XIcon: SocialIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
  </svg>
);

const SOCIAL_LINKS: { label: string; Icon: SocialIcon; accent: string }[] = [
  { label: 'LinkedIn', Icon: LinkedInIcon, accent: 'text-[#0A66C2] dark:text-[#5B9BD5]' },
  { label: 'Facebook', Icon: FacebookIcon, accent: 'text-[#1877F2] dark:text-[#5B9FEF]' },
  { label: 'Instagram', Icon: InstagramIcon, accent: 'text-[#E4405F] dark:text-[#F777A0]' },
  { label: 'X', Icon: XIcon, accent: 'text-ink-900 dark:text-white' },
];

export function Footer() {
  const { t, isRTL } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;

  return (
    <footer className="relative border-t border-ink-200/70 bg-ink-50/60 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container-px py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + mission */}
          <div className="max-w-md">
            <div className="inline-flex rounded-xl bg-white shadow-soft">
              <img
                src="/assets/icons/UpNexa_Full_Logo.jpg"
                alt="UpNexa"
                width={160}
                height={49}
                className="h-12 w-auto rounded-xl object-contain"
                draggable="false"
              />
            </div>
            <p className="mt-5 text-pretty text-base leading-relaxed text-ink-500 dark:text-ink-300">
              {t.footer.mission}
            </p>
            <span className="badge-soon mt-6">{t.footer.builtToAdapt}</span>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{t.footer.productsCol}</h3>
            <ul className="mt-5 space-y-3">
              {PRODUCT_LINKS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="link-underline text-sm text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                  >
                    {t.products[p.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{t.footer.servicesCol}</h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="link-underline text-sm text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                  >
                    {t.services[s.key].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{t.footer.connect}</h3>
            <ul className="mt-5 space-y-3">
              {SOCIAL_LINKS.map(({ label, Icon, accent }) => (
                <li key={label}>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 text-sm text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                    aria-label={`${label} — ${t.footer.sendMsg}`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-soft ring-1 ring-ink-200/70 transition-transform group-hover:scale-105 dark:bg-white/10 dark:ring-white/10 ${accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="link-underline font-medium">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="mailto:Info@UpNexa-eg.com"
              className="mt-5 block text-sm font-medium text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
            >
              Info@UpNexa-eg.com
            </a>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
            >
              {t.footer.sendMsg}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink-200/70 pt-8 text-sm text-ink-400 dark:border-white/10 sm:flex-row sm:items-center">
          <p>{t.footer.rights}</p>
          <p className="text-ink-400">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
