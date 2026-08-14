import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Building2, Network, ShieldCheck, Workflow, GraduationCap, ArrowRight, ArrowUpRight, CircleCheck as CheckCircle2, Camera, DoorOpen, Cpu, Wifi, Server, Phone, Lock, ScanLine, KeyRound, FileSpreadsheet, Building, HeartPulse, Hotel, GraduationCap as GradCap, Award } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

const SERVICE_MAP: Record<string, { key: typeof SERVICE_KEYS[number]; icon: typeof Building2 }> = {
  'smart-buildings': { key: 'smartBuildings', icon: Building2 },
  'smart-cities': { key: 'smartBuildings', icon: Building2 },
  'networks': { key: 'networks', icon: Network },
  'infrastructure': { key: 'networks', icon: Network },
  'cybersecurity': { key: 'cybersecurity', icon: ShieldCheck },
  'digital-transformation': { key: 'digitalTransform', icon: Workflow },
  'training': { key: 'training', icon: GraduationCap },
};

const SERVICE_THEMES: Record<string, string> = {
  'smart-buildings': 'service-theme-smart-cities',
  'smart-cities': 'service-theme-smart-cities',
  networks: 'service-theme-infrastructure',
  infrastructure: 'service-theme-infrastructure',
  cybersecurity: 'service-theme-cybersecurity',
  'digital-transformation': 'service-theme-digital',
  training: 'service-theme-training',
};

const SERVICE_KEYS = ['smartBuildings', 'networks', 'cybersecurity', 'digitalTransform', 'training'] as const;

const FEATURE_ICONS: Record<string, typeof Camera[]> = {
  smartBuildings: [Camera, DoorOpen, Cpu],
  networks: [Wifi, Server, Phone],
  cybersecurity: [Lock, ScanLine, KeyRound],
  digitalTransform: [FileSpreadsheet, Building, HeartPulse],
  training: [GradCap, Award, KeyRound],
};

const FEATURE_TEXT: Record<string, { ar: string[]; en: string[] }> = {
  smartBuildings: {
    ar: ['منظومة مراقبة CCTV ذكية', 'بوابات دخول وبصمة منظمة', 'هندسة المساحات بذكاء'],
    en: ['Intelligent CCTV monitoring', 'Biometric access & gates', 'Smart space engineering'],
  },
  networks: {
    ar: ['شبكات عالية السعة (+2000 مستخدم)', 'ربط المقرات والفروع (VPN)', 'سنترالات VoIP وإدارة خوادم 24/7'],
    en: ['High-capacity networks (+2000 users)', 'Branch connectivity (VPN)', 'VoIP PBX & 24/7 server management'],
  },
  cybersecurity: {
    ar: ['جدران نارية متقدمة (Firewalls)', 'فحص واختبار الثغرات الدوري', 'توزيع محكم للصلاحيات'],
    en: ['Advanced firewalls', 'Periodic vulnerability scanning', 'Precise access control distribution'],
  },
  digitalTransform: {
    ar: ['استشارات التحول الرقمي', 'أنظمة ERP متكاملة', 'حلول المستشفيات والفنادق'],
    en: ['Digital transformation consulting', 'Integrated ERP systems', 'Hospital & hotel solutions'],
  },
  training: {
    ar: ['تأهيل سريع لفرق العمل', 'شهادات تقنية دولية معتمدة', 'بناء قدرات تقنية مستدامة'],
    en: ['Rapid team qualification', 'Accredited technical certifications', 'Sustainable tech capacity building'],
  },
};

export function ServicePage({ slug }: { slug?: string }) {
  const { t, isRTL } = useLang();
  const Arrow = isRTL ? ArrowRight : ArrowUpRight;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  const entry = slug ? SERVICE_MAP[slug] : undefined;

  if (!entry) {
    return (
      <main className="pt-40 text-center">
        <p className="text-2xl font-bold text-ink-900 dark:text-white">404</p>
        <Link href="/" className="mt-4 inline-block text-brand-700 dark:text-brand-300">← {t.nav.home}</Link>
      </main>
    );
  }

  const service = t.services[entry.key];
  const Icon = entry.icon;
  const featureIcons = FEATURE_ICONS[slug!] || [];
  const featureTexts = FEATURE_TEXT[slug!] || { ar: [], en: [] };
  const lang = isRTL ? 'ar' : 'en';

  return (
    <main className={`overflow-hidden pt-28 sm:pt-32 ${SERVICE_THEMES[slug!] ?? ''}`}>
      {/* Hero */}
      <section className="relative isolate pb-16">
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-2" />
        </div>
        <div className="container-px relative">
          <div className="mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge-soon">{t.servicePage.eyebrow}</span>
              <div className="mt-6 flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <Icon className="h-8 w-8" />
                </span>
                <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink-900 dark:text-white sm:text-4xl md:text-5xl">
                  {service.title}
                </h1>
              </div>
              <p className="mt-5 text-xl font-medium text-brand-600 dark:text-brand-300">{service.tagline}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-500 dark:text-ink-300">{service.desc}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="py-16 sm:py-20">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl"
          >
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 dark:text-white">{t.servicePage.keyFeatures}</h2>
          </motion.div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            {featureIcons.map((FeatureIcon, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <FeatureIcon className="h-6 w-6" />
                </span>
                <p className="mt-4 flex items-start gap-2 text-sm font-medium leading-relaxed text-ink-700 dark:text-ink-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {featureTexts[lang]?.[i] ?? ''}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="container-px">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-ink-200/80 bg-gradient-to-br from-ink-50 to-white p-10 text-center shadow-soft dark:border-white/10 dark:from-white/[0.04] dark:to-white/[0.01] sm:p-14"
          >
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-3xl">
              {t.contact.title}
            </h2>
            <p className="mt-3 text-ink-500 dark:text-ink-400">{t.contact.desc}</p>
            <Link href="/contact" className="btn-primary mt-7 inline-flex">
              {t.servicePage.learnMore}
              <Arrow className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
