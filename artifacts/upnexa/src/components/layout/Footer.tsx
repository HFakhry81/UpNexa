import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { useLang } from '@/context/LanguageContext';
import { ENTERPRISE_SERVICES } from '@/constants/enterpriseServices';
import { CONTACT_FORM_HREF, SocialBrandLinks } from '@/components/SocialBrandLinks';
import { OptimizedImage } from '@/components/media/OptimizedImage';

const PRODUCT_LINKS = [
  { slug: 'mawsed', key: 'mawsed' as const },
  { slug: 'fanni', key: 'fanni' as const },
  { slug: 'spendy', key: 'spendy' as const },
];

const SERVICE_LINKS = ENTERPRISE_SERVICES.map(({ slug, key }) => ({ slug, key }));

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
              <OptimizedImage
                src="/assets/icons/UpNexa_Full_Logo.jpg"
                alt="UpNexa"
                widths={[160, 320, 480]}
                sizes="160px"
                width={160}
                height={49}
                className="h-12 w-auto rounded-xl object-contain"
                draggable={false}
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
            <SocialBrandLinks ariaActionLabel={t.footer.sendMsg} />
            <a
              href="mailto:Info@UpNexa-eg.com"
              className="mt-5 block text-sm font-medium text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
            >
              Info@UpNexa-eg.com
            </a>
            <Link
              href={CONTACT_FORM_HREF}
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