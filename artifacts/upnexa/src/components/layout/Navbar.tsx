import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  HardHat,
  Menu,
  Moon,
  Sun,
  Wallet,
  CalendarDays,
  X,
  Building2,
  Network,
  ShieldCheck,
  Workflow,
  GraduationCap,
  Languages,
} from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { Logo } from '@/components/primitives/Logo';
import { OptimizedImage } from '@/components/media/OptimizedImage';
import { useLang } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { ENTERPRISE_SERVICES } from '@/constants/enterpriseServices';

const PRODUCT_ITEMS = [
  {
    slug: 'fanni',
    logo: '/assets/icons/Fanni_Clean_Icon.png',
    icon: HardHat,
    color: '#F5A623',
    subAr: 'خدمات وصيانة منزلية',
    subEn: 'Home Maintenance',
  },
  {
    slug: 'spendy',
    logo: '/assets/icons/Spendy_Clean_Icon.png',
    icon: Wallet,
    color: '#10B981',
    subAr: 'إدارة المصروفات والميزانية',
    subEn: 'Expense & Budgeting',
  },
  {
    slug: 'mawsed',
    logo: '/assets/icons/Mawsed_Clean_Icon.png',
    icon: CalendarDays,
    color: '#2563EB',
    subAr: 'موظف حجز ذكي 24/7',
    subEn: '24/7 Booking Assistant',
  },
];

const SERVICE_ICONS = {
  Network,
  ShieldCheck,
  Workflow,
  Building2,
  GraduationCap,
} as const;

const SERVICE_ITEMS = ENTERPRISE_SERVICES.map((item) => ({
  slug: item.slug,
  key: item.key,
  icon: SERVICE_ICONS[item.iconName],
}));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { t, lang, isRTL, toggleLang } = useLang();
  const [location] = useLocation();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleDropdownEnter = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(id);
  };
  const handleDropdownLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const isSubpage = location !== '/' && location !== '';

  const arrowBack = isRTL ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5 rotate-180" />;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 transition-all duration-300 sm:px-5 ${
          scrolled ? 'glass shadow-soft py-2 sm:py-2.5' : 'bg-transparent py-3 sm:py-3.5'
        }`}
        style={{ width: 'calc(100% - 1.5rem)' }}
      >
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>

        {isSubpage ? (
          <>
            <nav className="hidden items-center gap-2 lg:flex" aria-label="Breadcrumb">
              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {arrowBack}
                {t.nav.back}
              </Link>
            </nav>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleLang}
                title="Switch language"
                className="flex items-center gap-1 rounded-full border border-ink-200 bg-ink-50 px-3 py-2 text-xs font-bold text-ink-700 transition-colors hover:bg-ink-100 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/15"
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
              </button>
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>
              <Link
                href="/"
                className="flex items-center gap-1.5 rounded-full border border-ink-200 bg-ink-50 px-4 py-2 text-sm font-medium text-ink-800 transition-colors hover:bg-ink-100 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/15 lg:hidden"
              >
                {arrowBack}
                {isRTL ? 'رجوع' : 'Back'}
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              <Link
                href="/"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {t.nav.home}
              </Link>

              {/* Products dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownEnter('products')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white">
                  {t.nav.products}
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </button>
                <AnimatePresence>
                  {openDropdown === 'products' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full pt-2"
                      style={{ [isRTL ? 'right' : 'left']: 0 } as React.CSSProperties}
                    >
                      <div className="glass w-72 rounded-2xl border border-ink-200/70 p-2 shadow-soft dark:border-white/10">
                        {PRODUCT_ITEMS.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/products/${item.slug}`}
                            className="group flex items-center gap-3.5 rounded-xl p-2.5 transition-all duration-200 hover:bg-ink-100 dark:hover:bg-white/10"
                          >
                            <div
                              className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl overflow-hidden p-1 transition-transform duration-200 group-hover:scale-105 bg-white"
                              style={{
                                border: `1px solid ${item.color}35`,
                                boxShadow: `0 0 15px -3px ${item.color}25`,
                              }}
                            >
                              <OptimizedImage
                                src={item.logo}
                                alt=""
                                widths={[40, 64, 128]}
                                sizes="44px"
                                width={44}
                                height={44}
                                className="h-full w-full object-contain rounded-lg"
                                draggable={false}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold text-ink-900 transition-colors dark:text-white">
                                {item.slug === 'fanni' ? t.products.fanni : item.slug === 'spendy' ? t.products.spendy : t.products.mawsed}
                              </p>
                              <p className="truncate text-xs text-ink-500 transition-colors dark:text-white/60">
                                {lang === 'ar' ? item.subAr : item.subEn}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Services dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownEnter('services')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white">
                  {t.nav.services}
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </button>
                <AnimatePresence>
                  {openDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full pt-2"
                      style={{ [isRTL ? 'right' : 'left']: 0 } as React.CSSProperties}
                    >
                      <div className="glass w-72 rounded-2xl p-2 shadow-soft">
                        {SERVICE_ITEMS.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/services/${item.slug}`}
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-ink-100 dark:hover:bg-white/10"
                          >
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-100 text-ink-600 dark:bg-white/5 dark:text-white/70">
                              <item.icon className="h-4.5 w-4.5" />
                            </span>
                            <span className="text-sm font-medium text-ink-700 dark:text-white/80">
                              {t.services[item.key].title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/about"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {t.nav.about}
              </Link>
              <Link
                href="/contact"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {t.nav.contact}
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              {/* Language switcher */}
              <button
                onClick={toggleLang}
                title="Switch language"
                className="flex items-center gap-1 rounded-full border border-ink-200 px-3 py-2 text-xs font-bold text-ink-600 transition-colors hover:bg-ink-100 dark:border-white/20 dark:text-ink-300 dark:hover:bg-white/5"
              >
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
              </button>

              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:text-ink-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>

              <Link href="/products/fanni" className="btn-primary hidden sm:inline-flex">
                {t.nav.tryApps}
              </Link>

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

      {/* Mobile drawer */}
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
                <li>
                  <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5">
                    {t.nav.home}
                  </Link>
                </li>
                <li className="mt-1 px-4 py-1 text-xs font-bold uppercase tracking-wider text-ink-400">{t.nav.products}</li>
                {PRODUCT_ITEMS.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3.5 rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5"
                    >
                      <div
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl p-1 overflow-hidden bg-white"
                        style={{ border: `1px solid ${item.color}35` }}
                      >
                        <OptimizedImage
                          src={item.logo}
                          alt=""
                          widths={[40, 64, 128]}
                          sizes="40px"
                          width={40}
                          height={40}
                          className="h-full w-full object-contain rounded-md"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-ink-900 dark:text-white leading-tight">
                          {item.slug === 'fanni' ? t.products.fanni : item.slug === 'spendy' ? t.products.spendy : t.products.mawsed}
                        </p>
                        <p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">
                          {lang === 'ar' ? item.subAr : item.subEn}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
                <li className="mt-3 px-4 py-1 text-xs font-bold uppercase tracking-wider text-ink-400">{t.nav.services}</li>
                {SERVICE_ITEMS.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5"
                    >
                      <item.icon className="h-4 w-4 text-ink-400" />
                      {t.services[item.key].title}
                    </Link>
                  </li>
                ))}
                <li className="mt-3">
                  <Link href="/about" onClick={() => setMobileOpen(false)} className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" onClick={() => setMobileOpen(false)} className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/5">
                    {t.nav.contact}
                  </Link>
                </li>
                <li className="mt-1 px-1">
                  <Link href="/products/fanni" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                    {t.nav.tryApps}
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      )}
    </header>
  );
}
