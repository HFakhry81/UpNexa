import { Suspense, lazy, useEffect } from 'react';
import { Router, Route, Switch, useLocation } from 'wouter';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { useLang } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

const ProductsPage = lazy(() =>
  import('@/pages/ProductsPage').then((m) => ({ default: m.ProductsPage })),
);
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const ServicePage = lazy(() =>
  import('@/pages/ServicePage').then((m) => ({ default: m.ServicePage })),
);
const FanniPage = lazy(() =>
  import('@/pages/FanniPage').then((m) => ({ default: m.FanniPage })),
);
const SpendyPage = lazy(() =>
  import('@/pages/SpendyPage').then((m) => ({ default: m.SpendyPage })),
);
const MawsedPage = lazy(() =>
  import('@/pages/MawsedPage').then((m) => ({ default: m.MawsedPage })),
);
const NotFound = lazy(() => import('@/pages/not-found'));

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location]);
  return null;
}

function PageMeta() {
  const { lang, t } = useLang();
  const [location] = useLocation();
  const metaByPath = {
    '/': {
      ar: 'شركة أنظمة وحلول ذكية',
      en: 'Digital Solutions & Intelligent Systems',
      descriptionAr: 'UpNexa — شركة أنظمة وحلول ذكية. من البنية التحتية للأنظمة الذكية — منظومة تكنولوجية متكاملة لأعمالك.',
      descriptionEn: 'UpNexa — Digital Solutions & Intelligent Systems. Empowering businesses with custom digital solutions, cloud infrastructure, and intelligent software systems.',
    },
    '/products': {
      ar: 'منتجات UpNexa وتطبيقاتها الذكية',
      en: 'UpNexa products and smart apps',
      descriptionAr: 'اكتشف منصة موعد، وتطبيق فني وسبندي — حلول UpNexa الذكية لإدارة المواعيد والخدمات والمالية.',
      descriptionEn: 'Discover Maw3ed platform, Fanni, and Spendy — UpNexa smart solutions for appointment management, home services, and personal finance.',
    },
    '/products/mawsed': {
      ar: 'منصة موعد (Maw3ed) — نظام إدارة الحجوزات والمواعيد 24/7',
      en: 'Maw3ed Platform — 24/7 Booking & Appointment Management System',
      descriptionAr: 'موعد (Maw3ed) — نظام SaaS متكامل وإدارة مواعيد وحجوزات ذكية للعيادات والمستشفيات والمراكز التعليمية والصالونات وكافة الأنشطة الخدمية.',
      descriptionEn: 'Maw3ed — An all-in-one SaaS booking and appointment management system for clinics, hospitals, training centers, salons, and all service-based businesses.',
    },
    '/services': {
      ar: 'خدمات المؤسسات والتحول الرقمي',
      en: 'Enterprise services and digital transformation',
      descriptionAr: 'حلول UpNexa للمباني الذكية والبنية التحتية والأمن السيبراني والتحول الرقمي والتدريب.',
      descriptionEn: 'UpNexa services for smart buildings, infrastructure, cybersecurity, digital transformation, and training.',
    },
        '/about': {
      ar: 'شركة أنظمة وحلول ذكية | هوية UpNexa',
      en: 'Digital Solutions & Intelligent Systems | UpNexa Identity',
      descriptionAr: 'عن UpNexa — شركة أنظمة وحلول ذكية. من البنية التحتية للأنظمة الذكية: شبكات ومراقبة وسحابة وتطبيقات وواجهات API في منظومة متكاملة.',
      descriptionEn: 'About UpNexa — Digital Solutions & Intelligent Systems. From infrastructure to intelligent systems: networks, surveillance, cloud, apps, and secure APIs in one integrated stack.',
    },
    '/contact': {
      ar: 'تواصل مع UpNexa',
      en: 'Contact UpNexa',
      descriptionAr: 'تواصل مع UpNexa عبر نموذج الرسالة أو Info@UpNexa-eg.com.',
      descriptionEn: 'Contact UpNexa via the message form or Info@UpNexa-eg.com.',
    },
  } as const;
  const base = location.split('/').slice(0, 2).join('/') || '/';
  const fallback = location.startsWith('/products/') ? (metaByPath[location as keyof typeof metaByPath] ?? metaByPath['/products']) : location.startsWith('/services/') ? metaByPath['/services'] : metaByPath['/'];
  const page = metaByPath[location as keyof typeof metaByPath] ?? metaByPath[base as keyof typeof metaByPath] ?? fallback;
  const serviceSlug = location.split('/')[2];
  const serviceDetails = t.serviceDetails as Record<string, { title: string; subtitle: string; intro: string }>;
  const servicePage = serviceSlug ? serviceDetails[serviceSlug] : undefined;
  const title = servicePage?.title ?? (lang === 'ar' ? page.ar : page.en);
  const description = servicePage
    ? `${servicePage.subtitle} ${servicePage.intro}`
    : lang === 'ar'
      ? page.descriptionAr
      : page.descriptionEn;
  usePageMeta(lang, { title, description, path: location || '/' });
  return null;
}

function RouteFallback() {
  return <div className="min-h-[40vh]" aria-hidden="true" />;
}

export default function App() {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

  return (
    <ThemeProvider>
      <Router base={base}>
        <div className="site-shell golden-page min-h-screen bg-white text-ink-900 transition-colors dark:bg-[#12102f] dark:text-ink-100">
        <PageMeta />
        <ScrollToTop />
        <Navbar />
        <Suspense fallback={<RouteFallback />}>
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/products" component={ProductsPage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/services" component={ServicesPage} />
            <Route path="/services/:slug">
              {(params) => <ServicePage slug={params.slug} />}
            </Route>
            <Route path="/products/fanni" component={FanniPage} />
            <Route path="/products/spendy" component={SpendyPage} />
            <Route path="/products/mawsed" component={MawsedPage} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
        <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}
