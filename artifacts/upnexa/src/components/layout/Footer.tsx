import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { useLang } from '@/context/LanguageContext';

const COMING_SOON_LINKS = ['LinkedIn', 'X', 'GitHub', 'Instagram'] as const;

const PRODUCT_LINKS = [
  { slug: 'fanni', key: 'fanni' as const },
  { slug: 'spendy', key: 'spendy' as const },
];

const SERVICE_LINKS = [
  { slug: 'smart-cities', key: 'smartBuildings' as const },
  { slug: 'infrastructure', key: 'networks' as const },
  { slug: 'cybersecurity', key: 'cybersecurity' as const },
  { slug: 'digital-transformation', key: 'digitalTransform' as const },
  { slug: 'training', key: 'training' as const },
];

const LEGAL_LINKS = [
  { href: '/terms-client.html', ar: 'شروط العملاء', en: 'Client terms' },
  { href: '/terms-tech.html', ar: 'شروط الفنيين', en: 'Technician terms' },
] as const;

export function Footer() {
  const { t, isRTL } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;

  return (
    <footer className="relative border-t border-ink-200/70 bg-ink-50/60 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container-px py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1fr_0.9fr]">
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
            <Link href="/products" className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400 transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              {t.footer.productsCol}
            </Link>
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
              {COMING_SOON_LINKS.map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="text-sm text-ink-500 dark:text-ink-400">{label}</span>
                  <span className="chip py-0.5 text-[10px]">{t.footer.soon || 'Soon'}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
            >
              {t.footer.sendMsg}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{t.footer.legalCol}</h3>
            <ul className="mt-5 space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline text-sm text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                  >
                    {isRTL ? link.ar : link.en}
                  </a>
                </li>
              ))}
            </ul>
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
