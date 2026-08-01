import { ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '@/lib/content';

const COMING_SOON_LINKS = ['LinkedIn', 'X', 'GitHub', 'Instagram'] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-ink-200/70 bg-ink-50/60 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container-px py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + mission */}
          <div className="max-w-md">
            {/* Official UpNexa full logo (symbol + wordmark, 1801×551) */}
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
              UpNexa builds intelligent software that adapts to businesses instead of forcing
              businesses to adapt to software. Engineering for the long term.
            </p>
            <span className="badge-soon mt-6">Built to Adapt</span>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline text-sm text-ink-600 transition-colors hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Connect</h3>
            <ul className="mt-5 space-y-3">
              {COMING_SOON_LINKS.map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="text-sm text-ink-500 dark:text-ink-400">{label}</span>
                  <span className="chip py-0.5 text-[10px]">Soon</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
            >
              Send a message
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink-200/70 pt-8 text-sm text-ink-400 dark:border-white/10 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} UpNexa. All rights reserved.</p>
          <p className="text-ink-400">An online-first software company. Preparing for launch.</p>
        </div>
      </div>
    </footer>
  );
}
