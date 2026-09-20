import { useEffect } from 'react';
import { Router, Route, Switch, useLocation } from 'wouter';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { ServicePage } from '@/pages/ServicePage';
import { FanniPage } from '@/pages/FanniPage';
import { SpendyPage } from '@/pages/SpendyPage';
import { Maw3edPage } from '@/pages/Maw3edPage';
import NotFound from '@/pages/not-found';
import { useLang } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { SITE_ROUTES } from '@/constants/siteRoutes';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);
  return null;
}

function SiteSurface({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const isFanniTermsPage = location.startsWith('/products/fanni/');

  return <div className={isFanniTermsPage ? undefined : 'site-surface'}>{children}</div>;
}

function PageMeta() {
  const { lang, t } = useLang();
  const [location] = useLocation();
  const metaByPath = {
    '/': {
      ar: 'حلول رقمية وتطبيقات تطوّر أعمالك وحياتك',
      en: 'Digital solutions and apps built to grow your business',
      descriptionAr: 'UpNexa تطوّر تطبيقات ذكية وبنية تحتية رقمية متكاملة تساعدك على تبسيط حياتك وتطوير أعمالك.',
      descriptionEn: 'UpNexa builds intelligent apps and integrated digital infrastructure that simplify life and grow businesses.',
    },
    '/products': {
      ar: 'منتجات UpNexa وتطبيقاتها الذكية',
      en: 'UpNexa products and smart apps',
      descriptionAr: 'اكتشف منتجات UpNexa: فني وسبندي وموعد، حلول ذكية للخدمات المنزلية والمالية وإدارة المواعيد.',
      descriptionEn: 'Discover UpNexa products: Fanni, Spendy, and Maw3ed for services, finance, and appointment operations.',
    },
    '/services': {
      ar: 'خدمات المؤسسات والتحول الرقمي',
      en: 'Enterprise services and digital transformation',
      descriptionAr: 'حلول UpNexa للمباني الذكية والبنية التحتية والأمن السيبراني والتحول الرقمي والتدريب.',
      descriptionEn: 'UpNexa services for smart buildings, infrastructure, cybersecurity, digital transformation, and training.',
    },
    '/about': {
      ar: 'عن UpNexa',
      en: 'About UpNexa',
      descriptionAr: 'تعرف على قصة UpNexa ورسالتها ورؤيتها وقيمها في بناء برمجيات تتكيف مع الأعمال.',
      descriptionEn: 'Learn about UpNexa, its mission, vision, and values for building adaptable software.',
    },
    '/about-us': {
      ar: 'عن UpNexa',
      en: 'About UpNexa',
      descriptionAr: 'تعرف على قصة UpNexa ورسالتها ورؤيتها وقيمها في بناء برمجيات تتكيف مع الأعمال.',
      descriptionEn: 'Learn about UpNexa, its mission, vision, and values for building adaptable software.',
    },
    '/contact': {
      ar: 'تواصل مع UpNexa',
      en: 'Contact UpNexa',
      descriptionAr: 'تحدث مع UpNexa عن مشروعك أو احتياجك للحلول الرقمية والتحول الرقمي.',
      descriptionEn: 'Talk to UpNexa about your project and digital transformation needs.',
    },
  } as const;
  const base = location.split('/').slice(0, 2).join('/') || '/';
  const fallback = location.startsWith('/products/') ? metaByPath['/products'] : location.startsWith('/services/') ? metaByPath['/services'] : metaByPath['/'];
  const page = metaByPath[base as keyof typeof metaByPath] ?? fallback;
  const serviceSlug = location.split('/')[2];
  const serviceDetails = t.serviceDetails as Record<string, { title: string; subtitle: string; intro: string }>;
  const servicePage = serviceSlug ? serviceDetails[serviceSlug] : undefined;
  const productTitle = location === '/products/fanni'
    ? lang === 'ar' ? 'تطبيق فني (Fanni)' : 'Fanni App'
    : location === '/products/spendy'
      ? lang === 'ar' ? 'تطبيق سبندي (Spendy)' : 'Spendy App'
      : location === '/products/maw3ed'
        ? lang === 'ar' ? 'منصة موعد (Maw3ed)' : 'Maw3ed Platform'
      : undefined;
  const title = productTitle ?? servicePage?.title ?? (lang === 'ar' ? page.ar : page.en);
  const description = productTitle
    ? lang === 'ar'
      ? productTitle.includes('فني')
        ? 'تطبيق فني لخدمات الصيانة المنزلية وطلب الفنيين الموثوقين بسهولة.'
        : productTitle.includes('سبندي')
          ? 'تطبيق سبندي لإدارة المصروفات والميزانية الشخصية بوضوح وذكاء.'
          : 'منصة موعد لإدارة الحجوزات والخدمات والموظفين والعملاء من مكان واحد.'
      : productTitle.includes('Fanni')
        ? 'Fanni is UpNexa\'s home maintenance and technician services app.'
        : productTitle.includes('Spendy')
          ? 'Spendy is UpNexa\'s personal finance and budgeting app.'
          : 'Maw3ed is UpNexa\'s appointment and service operations platform.'
    : servicePage
    ? `${servicePage.subtitle} ${servicePage.intro}`
    : lang === 'ar'
      ? page.descriptionAr
      : page.descriptionEn;
  usePageMeta(lang, { title, description, path: location || '/' });
  return null;
}

export default function App() {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

  return (
    <ThemeProvider>
      <Router base={base}>
        <PageMeta />
        <ScrollToTop />
        <SiteSurface>
          <Navbar />
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/products" component={ProductsPage} />
            <Route path={SITE_ROUTES.about} component={AboutPage} />
            <Route path={SITE_ROUTES.aboutLegacy} component={AboutPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/services" component={ServicesPage} />
            <Route path="/services/:slug">
              {(params) => <ServicePage slug={params.slug} />}
            </Route>
            <Route path="/products/fanni" component={FanniPage} />
            <Route path="/products/spendy" component={SpendyPage} />
            <Route path="/products/maw3ed" component={Maw3edPage} />
            <Route component={NotFound} />
          </Switch>
          <Footer />
        </SiteSurface>
      </Router>
    </ThemeProvider>
  );
}
