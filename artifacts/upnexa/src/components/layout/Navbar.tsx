import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { Logo } from '@/components/primitives/Logo';
import { NAV_LINKS } from '@/lib/content';
import { useTheme } from '@/context/ThemeContext';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  /* Are we on a subpage (not home)? */
  const isSubpage = location !== '/' && location !== '';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass shadow-soft py-2 sm:py-2.5'
            : 'bg-transparent py-3 sm:py-3.5'
        }`}
        style={{ width: 'calc(100% - 1.5rem)' }}
      >
        {/* Logo — always links to home root */}
        <Link href="/" className="flex items-center" aria-label="UpNexa home">
          <Logo />
        </Link>

        {isSubpage ? (
          /* ── Subpage: back link + breadcrumb ── */
          <>
            <nav className="hidden items-center gap-2 lg:flex" aria-label="Breadcrumb">
              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                العودة لـ UpNexa
              </Link>
              <span className="text-white/25">/</span>
              <span
                className="rounded-full border px-4 py-2 text-sm font-bold"
                style={
                  location === '/fanni'
                    ? { borderColor: 'rgba(255,159,28,0.30)', background: 'rgba(255,159,28,0.10)', color: '#FF9F1C' }
                    : location === '/spendy'
                    ? { borderColor: 'rgba(16,185,129,0.30)', background: 'rgba(16,185,129,0.10)', color: '#10B981' }
                    : { borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'white' }
                }
              >
                {location === '/fanni' ? 'تطبيق فني' : location === '/spendy' ? 'Spendy' : location.replace('/', '')}
              </span>
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="grid h-9 w-9 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>

              {/* Mobile back */}
              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15 lg:hidden"
              >
                <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                رجوع
              </Link>
            </div>
          </>
        ) : (
          /* ── Home: standard nav links ── */
          <>
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>

              <a href="#contact" className="btn-primary hidden sm:inline-flex">
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5 lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </>
        )}
      </motion.div>

      {/* Mobile drawer — only on home */}
      {!isSubpage && (
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-3 mt-2 overflow-hidden rounded-3xl glass p-3 shadow-soft lg:hidden"
              aria-label="Mobile"
            >
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5"
                    >
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 text-ink-400" />
                    </a>
                  </li>
                ))}
                <li className="mt-1 px-1">
                  <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                    Get in touch
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      )}
    </header>
  );
}
