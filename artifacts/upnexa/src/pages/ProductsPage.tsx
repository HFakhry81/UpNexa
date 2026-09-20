import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CalendarDays, HardHat, Wallet } from 'lucide-react';
import { Link } from 'wouter';
import { useLang } from '@/context/LanguageContext';

const PRODUCTS = [
  {
    slug: 'fanni',
    icon: HardHat,
    logo: '/assets/icons/Fanni_Clean_Icon.png',
    accent: '#FF9F1C',
    titleKey: 'fanni',
    ar: {
      tagline: 'شريكك الموثوق في الخدمات والصيانة المنزلية المباشرة.',
      description: 'اربطك بفني موثوق قريب منك، من طلب الخدمة لحد المتابعة والتقييم في تجربة واحدة بسيطة.',
      highlights: ['ربط لحظي حسب الموقع الجغرافي', 'طلب الخدمة بضغطة زر', 'نظام تقييم واضح وشفاف'],
    },
    en: {
      tagline: 'Your trusted partner for on-demand home services and maintenance.',
      description: 'Connect with a trusted nearby technician and follow the whole service journey in one simple experience.',
      highlights: ['Real-time location matching', 'Request a service in one tap', 'Clear and transparent ratings'],
    },
  },
  {
    slug: 'spendy',
    icon: Wallet,
    logo: '/assets/icons/Spendy_Clean_Icon.png',
    accent: '#10B981',
    titleKey: 'spendy',
    ar: {
      tagline: 'ميزانيتك ومصروفاتك الشخصية تحت السيطرة بذكاء.',
      description: 'افهم مصاريفك اليومية، خطط لميزانيتك، وخد قرارات مالية أهدى ببيانات واضحة.',
      highlights: ['تتبع النفقات والميزانيات', 'تقارير مالية تفاعلية', 'أمان عالي للبيانات'],
    },
    en: {
      tagline: 'Keep your personal budget and expenses intelligently under control.',
      description: 'Understand daily spending, plan your budget, and make calmer financial decisions with clear insight.',
      highlights: ['Expense and budget tracking', 'Interactive financial reports', 'High data security'],
    },
  },
  {
    slug: 'maw3ed',
    icon: CalendarDays,
    logo: '/maw3ed/logo.png',
    accent: '#1769D8',
    titleKey: 'maw3ed',
    ar: {
      tagline: 'منصة تشغيل متكاملة لكل نشاط يعيش على المواعيد.',
      description: 'اجمع الحجوزات والخدمات والموظفين والعملاء والتقارير في مكان واحد، وامنح فريقك وقتاً أكبر للعمل الحقيقي.',
      highlights: ['تقويم وحجز عام بهويتك', 'إدارة الخدمات والموظفين والعملاء', 'تقارير وإشعارات تساعدك على النمو'],
    },
    en: {
      tagline: 'The operating platform for every appointment-led business.',
      description: 'Bring bookings, services, staff, customers, and reporting into one place, so your team has more time for real work.',
      highlights: ['Calendar and branded public booking', 'Services, staff, and customer management', 'Reports and notifications built for growth'],
    },
  },
] as const;

export function ProductsPage() {
  const { t, isRTL } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;
  const lang = isRTL ? 'ar' : 'en';

  return (
    <main className="site-index-page overflow-hidden pt-28 sm:pt-32">
      <section className="relative isolate pb-16">
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-2" />
        </div>
        <div className="container-px relative">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="badge-soon">
              {t.productsIndex.eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="site-index-title mt-6 text-4xl font-extrabold leading-[1.3] tracking-tight text-ink-900 dark:text-white sm:text-5xl"
            >
              {t.productsIndex.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 dark:text-ink-300"
            >
              {t.productsIndex.desc}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-px">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
            {PRODUCTS.map((product, index) => {
              const copy = product[lang];
              const Icon = product.icon;
              return (
                <motion.article
                  key={product.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl border border-ink-200/80 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/[0.03] sm:p-9"
                >
                  <div
                    className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-35"
                    style={{ backgroundColor: product.accent }}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="grid h-14 w-14 place-items-center rounded-2xl"
                        style={{ backgroundColor: `${product.accent}20`, color: product.accent }}
                      >
                        <Icon className="h-7 w-7" />
                      </span>
                      <img src={product.logo} alt={product.slug} className="h-14 w-14 rounded-2xl object-contain" />
                    </div>
                    <h2 className="mt-7 text-2xl font-extrabold text-ink-900 dark:text-white">
                      {t.products[product.titleKey]}
                    </h2>
                    <p className="mt-2 text-lg font-bold" style={{ color: product.accent }}>
                      {copy.tagline}
                    </p>
                    <p className="mt-4 leading-relaxed text-ink-500 dark:text-ink-300">{copy.description}</p>
                    <ul className="mt-6 space-y-3">
                      {copy.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2 text-sm text-ink-700 dark:text-ink-200">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: product.accent }} />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/products/${product.slug}`} className="btn-primary mt-8 inline-flex">
                      {t.productsIndex.viewDetails}
                      <Arrow className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}