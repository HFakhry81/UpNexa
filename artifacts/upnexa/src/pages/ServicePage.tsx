import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Building2,
  Cable,
  Check,
  CircleDot,
  CloudCog,
  Fingerprint,
  FlaskConical,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  Network,
  PhoneCall,
  Radar,
  Route,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { OptimizedImage } from '@/components/media/OptimizedImage';

type ServiceMode = 'smart' | 'infrastructure' | 'cybersecurity' | 'digital' | 'training';
type ServiceUi = ReturnType<typeof useLang>['t']['serviceUi'];

const SERVICE_MAP: Record<string, { key: string; mode: ServiceMode; icon: LucideIcon }> = {
  'smart-cities': { key: 'smartBuildings', mode: 'smart', icon: Building2 },
  'smart-buildings': { key: 'smartBuildings', mode: 'smart', icon: Building2 },
  infrastructure: { key: 'networks', mode: 'infrastructure', icon: Network },
  networks: { key: 'networks', mode: 'infrastructure', icon: Network },
  cybersecurity: { key: 'cybersecurity', mode: 'cybersecurity', icon: ShieldCheck },
  'digital-transformation': { key: 'digitalTransform', mode: 'digital', icon: Workflow },
  training: { key: 'training', mode: 'training', icon: GraduationCap },
};

const DETAIL_KEY: Record<string, string> = {
  'smart-cities': 'smart-cities',
  'smart-buildings': 'smart-cities',
  infrastructure: 'infrastructure',
  networks: 'infrastructure',
  cybersecurity: 'cybersecurity',
  'digital-transformation': 'digital-transformation',
  training: 'training',
};

const SERVICE_THEMES: Record<ServiceMode, string> = {
  smart: 'service-theme-smart-cities',
  infrastructure: 'service-theme-infrastructure',
  cybersecurity: 'service-theme-cybersecurity',
  digital: 'service-theme-digital',
  training: 'service-theme-training',
};

const HERO_IMAGES: Record<ServiceMode, string> = {
  smart: '/assets/services/smart-cities.jpg',
  infrastructure: '/assets/services/infrastructure.jpg',
  cybersecurity: '/assets/services/cybersecurity.jpg',
  digital: '/assets/services/digital-transformation.jpg',
  training: '/assets/services/training.jpg',
};

const MODE_LABELS: Record<ServiceMode, string> = {
  smart: 'URBAN SYSTEMS',
  infrastructure: 'NETWORK OPERATIONS',
  cybersecurity: 'DEFENSE SYSTEMS',
  digital: 'BUSINESS SYSTEMS',
  training: 'CAPABILITY LAB',
};

const modeIcons: Record<ServiceMode, LucideIcon[]> = {
  smart: [Route, Radar, Gauge],
  infrastructure: [PhoneCall, Cable, Server],
  cybersecurity: [LockKeyhole, Fingerprint, ShieldCheck],
  digital: [Boxes, Workflow, LayoutDashboard],
  training: [GraduationCap, BadgeCheck, FlaskConical],
};

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MetricStrip({ metrics }: { metrics: ReadonlyArray<{ readonly value: string; readonly label: string }> }) {
  return (
    <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-200/70 dark:border-white/10 bg-ink-100 dark:bg-white/10 sm:grid-cols-3">
      {metrics.map((metric, index) => (
        <div className="service-metric bg-ink-100 dark:bg-[#101824] px-5 py-5 sm:px-7" key={metric.label} data-testid={`metric-${index}`}>
          <p className="service-stat-number text-3xl font-black tracking-tight sm:text-4xl">{metric.value}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-ink-500 dark:text-slate-400">{metric.label}</p>
        </div>
      ))}
    </div>
  );
}

function StoryTimeline({ detail, ui }: { detail: any; ui: ServiceUi }) {
  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal>
        <div className="mb-12 max-w-2xl">
           <p className="service-kicker text-xs font-bold">{ui.masterPlan}</p>
           <h2 className="mt-3 text-3xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl">{ui.smartStoryTitle}</h2>
          <p className="service-muted mt-4 leading-8">{detail.intro}</p>
        </div>
      </Reveal>
      <div className="relative ms-3 border-s-0 sm:ms-8">
        <div className="service-timeline-line absolute start-[7px] top-3 h-[calc(100%-1.5rem)] w-px sm:start-[11px]" />
        <div className="space-y-10 sm:space-y-14">
          {detail.story.map((step: { label: string; title: string; body: string }, index: number) => {
            const Icon = modeIcons.smart[index];
            return (
              <Reveal key={step.label} delay={index * 0.08} className="relative ps-12 sm:ps-20">
                <span className="service-timeline-dot absolute start-0 top-1 grid h-4 w-4 place-items-center rounded-full sm:h-6 sm:w-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink-900 dark:bg-[#090d16]" />
                </span>
                <div className="grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
                  <div>
                    <p className="service-kicker text-[11px] font-bold">{step.label}</p>
                    <h3 className="mt-2 text-xl font-bold text-ink-900 dark:text-white sm:text-2xl">{step.title}</h3>
                  </div>
                  <div className="service-panel rounded-2xl p-5 sm:p-6">
                    <Icon className="h-6 w-6" style={{ color: 'var(--service-accent)' }} />
                    <p className="service-muted mt-4 text-sm leading-7">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection({ detail, ui }: { detail: any; ui: ServiceUi }) {
  const [activeCase, setActiveCase] = useState(0);
  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal>
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
             <p className="service-kicker text-xs font-bold">{ui.systemArchitecture}</p>
             <h2 className="mt-3 text-3xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl">{ui.architectureTitle}</h2>
          </div>
          <span className="service-chip inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold">
             <Activity className="h-3.5 w-3.5" /> {ui.monitored}
          </span>
        </div>
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="service-panel service-grid relative min-h-[390px] overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="absolute inset-0 opacity-50" style={{ background: 'radial-gradient(circle at center, var(--service-accent-soft), transparent 45%)' }} />
          <div className="relative flex h-full min-h-[345px] flex-col justify-between">
            <div className="flex items-center justify-between">
               <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400 dark:text-slate-500">{ui.coreToEdge}</span>
              <CloudCog className="h-5 w-5" style={{ color: 'var(--service-accent)' }} />
            </div>
            <div className="relative mx-auto flex w-full max-w-[260px] flex-col items-center gap-8 py-5">
              <div className="service-panel relative grid h-20 w-32 place-items-center rounded-xl border-ink-200 dark:border-white/20 bg-ink-100 dark:bg-[#172435]">
                <Server className="h-8 w-8" style={{ color: 'var(--service-accent)' }} />
                 <span className="absolute -bottom-6 text-[10px] uppercase tracking-widest text-ink-400 dark:text-slate-500">{ui.dataCore}</span>
              </div>
              <div className="h-8 w-px bg-gradient-to-b from-transparent via-[var(--service-accent)] to-transparent" />
              <div className="grid w-full grid-cols-3 gap-2">
                {['VOICE', 'VPN', 'IDENTITY'].map((label, index) => (
                  <div key={label} className="rounded-lg border border-ink-200/70 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-2 py-3 text-center">
                    <Network className="mx-auto h-4 w-4" style={{ color: 'var(--service-accent)' }} />
                    <span className="mt-2 block text-[9px] font-bold tracking-widest text-ink-400 dark:text-slate-500">{label}</span>
                    <span className="mt-1 block text-[10px] text-emerald-700 dark:text-emerald-300">{ui.online}</span>
                    {index < 2 && <span className="absolute" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-ink-200/70 dark:border-white/10 pt-4 text-[10px] font-bold uppercase tracking-widest text-ink-400 dark:text-slate-500">
               <span>{ui.failoverReady}</span><span className="text-emerald-700 dark:text-emerald-300">{ui.operational}</span>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-3">
          {detail.items.map((item: { label: string; title: string; body: string }, index: number) => {
            const Icon = modeIcons.infrastructure[index];
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="service-panel group flex gap-4 rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink-100/80 dark:bg-white/[0.06]">
                    <Icon className="h-5 w-5" style={{ color: 'var(--service-accent)' }} />
                  </span>
                  <div>
                    <p className="service-kicker text-[10px] font-bold uppercase">{item.label}</p>
                    <h3 className="mt-1 text-lg font-bold text-ink-900 dark:text-white">{item.title}</h3>
                    <p className="service-muted mt-1 text-sm leading-6">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <Reveal className="mt-16">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8" style={{ background: 'var(--service-accent)' }} />
           <p className="service-kicker text-xs font-bold">{ui.caseStudies}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2">
            {detail.cases.map((item: { title: string; body: string; stat: string }, index: number) => (
              <button
                type="button"
                key={item.title}
                onClick={() => setActiveCase(index)}
                className={`min-w-[190px] rounded-xl border border-ink-200/70 dark:border-white/10 bg-white dark:bg-white/[0.03] px-4 py-4 text-start transition-colors lg:w-full ${activeCase === index ? 'service-tab-active' : 'text-ink-500 dark:text-slate-400 hover:border-ink-200 dark:border-white/20 hover:text-ink-900 dark:text-white'}`}
                data-testid={`button-case-study-${index}`}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest">{item.stat}</span>
                <span className="mt-1 block text-sm font-bold">{item.title}</span>
              </button>
            ))}
          </div>
          <div className="service-panel rounded-2xl p-6 sm:p-8">
             <p className="service-kicker text-xs font-bold">{ui.selectedScenario}</p>
            <h3 className="mt-3 text-2xl font-bold text-ink-900 dark:text-white">{detail.cases[activeCase].title}</h3>
            <p className="service-muted mt-3 max-w-xl leading-7">{detail.cases[activeCase].body}</p>
             <div className="mt-7 flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300"><Check className="h-4 w-4" /> {ui.documentedPlan}</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function DefenseSection({ detail, ui }: { detail: any; ui: ServiceUi }) {
  const [activeLayer, setActiveLayer] = useState(0);
  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal className="mb-12 max-w-2xl">
         <p className="service-kicker text-xs font-bold">{ui.defenseInDepth}</p>
         <h2 className="mt-3 text-3xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl">{ui.defenseTitle}</h2>
        <p className="service-muted mt-4 leading-8">{detail.intro}</p>
      </Reveal>
      <div className="grid gap-8 lg:grid-cols-[0.52fr_0.48fr] lg:items-center">
        <Reveal className="relative mx-auto flex min-h-[460px] w-full max-w-[480px] items-center justify-center overflow-hidden rounded-3xl border border-ink-200/70 dark:border-white/10 bg-white dark:bg-[#0d1520] p-7">
          <div className="absolute inset-8 rounded-full border border-dashed border-ink-200/70 dark:border-white/10" />
          <div className="absolute inset-20 rounded-full border border-ink-200/70 dark:border-white/10" />
          <div className="absolute inset-32 rounded-full border border-[var(--service-accent-border)]" />
          <div className="relative grid h-36 w-36 place-items-center rounded-full border border-[var(--service-accent-border)] bg-[var(--service-accent-soft)]">
            <ShieldCheck className="h-16 w-16" style={{ color: 'var(--service-accent)' }} />
             <span className="absolute -bottom-8 text-[10px] font-bold tracking-[0.2em] text-ink-400 dark:text-slate-500">{ui.shieldLabel}</span>
          </div>
           <div className="absolute left-5 top-5 rounded-lg border border-ink-200/70 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-3 py-2 text-[10px] font-bold text-ink-500 dark:text-slate-400">{ui.threatMap} <span className="ms-2 text-emerald-700 dark:text-emerald-300">{ui.clear}</span></div>
           <div className="absolute bottom-5 right-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-ink-400 dark:text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-300" /> {ui.policyEngine}</div>
        </Reveal>
        <div className="space-y-2">
          {detail.layers.map((layer: { label: string; title: string; body: string }, index: number) => (
            <Reveal key={layer.label} delay={index * 0.05}>
              <button
                type="button"
                onClick={() => setActiveLayer(index)}
                className={`service-layer flex w-full items-center gap-4 rounded-xl border border-ink-200/70 dark:border-white/10 bg-white dark:bg-white/[0.03] p-4 text-start transition-all ${activeLayer === index ? 'service-tab-active' : 'text-ink-500 dark:text-slate-400 hover:border-ink-200 dark:border-white/20'}`}
                data-testid={`button-defense-layer-${index}`}
              >
                <span className="text-xs font-black tracking-widest">{layer.label}</span>
                <span className="min-w-0 flex-1"><strong className="block text-sm text-ink-900 dark:text-white">{layer.title}</strong><span className="mt-1 block text-xs leading-5 text-ink-400 dark:text-slate-500">{layer.body}</span></span>
                <CircleDot className="h-4 w-4 shrink-0" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className="mt-12 grid gap-4 sm:grid-cols-3">
        {detail.items.map((item: { label: string; title: string; body: string }, index: number) => (
          <div className="service-panel rounded-2xl p-5" key={item.title}>
            <p className="service-kicker text-[10px] font-bold uppercase">{item.label}</p>
            <h3 className="mt-2 font-bold text-ink-900 dark:text-white">{item.title}</h3>
            <p className="service-muted mt-2 text-sm leading-6">{item.body}</p>
            <div className="mt-5 h-1 overflow-hidden rounded-full bg-ink-100 dark:bg-white/10"><div className="h-full rounded-full" style={{ width: `${68 + index * 9}%`, background: 'var(--service-accent)' }} /></div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function DashboardSection({ detail, ui }: { detail: any; ui: ServiceUi }) {
  const [showAfter, setShowAfter] = useState(true);
  const dashboard = detail.dashboard;
  const content = showAfter ? dashboard.afterItems : dashboard.beforeItems;
  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal className="mb-10 max-w-2xl">
         <p className="service-kicker text-xs font-bold">{ui.executiveView}</p>
         <h2 className="mt-3 text-3xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl">{ui.executiveTitle}</h2>
        <p className="service-muted mt-4 leading-8">{detail.intro}</p>
      </Reveal>
      <Reveal className="service-panel service-dash-grid overflow-hidden rounded-3xl p-4 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-200/70 dark:border-white/10 pb-5">
           <div className="flex items-center gap-3"><LayoutDashboard className="h-5 w-5" style={{ color: 'var(--service-accent)' }} /><span className="text-sm font-bold text-ink-900 dark:text-white">{ui.executiveControl}</span></div>
          <div className="flex rounded-lg border border-ink-200/70 dark:border-white/10 bg-black/20 p-1">
            <button type="button" onClick={() => setShowAfter(false)} className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${!showAfter ? 'service-tab-active' : 'text-ink-400 dark:text-slate-500'}`} data-testid="button-dashboard-before">{dashboard.before}</button>
            <button type="button" onClick={() => setShowAfter(true)} className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${showAfter ? 'service-tab-active' : 'text-ink-400 dark:text-slate-500'}`} data-testid="button-dashboard-after">{dashboard.after}</button>
          </div>
        </div>
        <div className="grid gap-5 py-7 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-ink-200/70 dark:border-white/10 bg-white dark:bg-[#0d1520] p-5 sm:p-7">
             <p className="service-kicker text-[10px] font-bold uppercase">{ui.workflowMap}</p>
            <div className="mt-7 flex items-center gap-2">
              {[0, 1, 2, 3].map((step) => <span className="flex items-center" key={step}><span className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--service-accent-border)] bg-[var(--service-accent-soft)] text-xs font-bold" style={{ color: 'var(--service-accent)' }}>{String(step + 1).padStart(2, '0')}</span>{step < 3 && <span className="h-px w-7 bg-white/15 sm:w-14" />}</span>)}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {content.map((item: string) => <div className="rounded-lg border border-ink-200/70 dark:border-white/10 bg-white dark:bg-white/[0.035] px-3 py-3 text-xs font-semibold text-ink-600 dark:text-slate-300" key={item}>{item}</div>)}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
             {detail.metrics.map((metric: { value: string; label: string }, index: number) => <div className="rounded-2xl border border-ink-200/70 dark:border-white/10 bg-white dark:bg-white/[0.035] p-5" key={metric.label}><span className="text-[10px] font-bold uppercase tracking-widest text-ink-400 dark:text-slate-500">{ui.kpi} 0{index + 1}</span><strong className="service-stat-number mt-2 block text-3xl font-black">{metric.value}</strong><span className="mt-1 block text-xs text-ink-500 dark:text-slate-400">{metric.label}</span></div>)}
          </div>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {detail.items.map((item: { label: string; title: string; body: string }, index: number) => { const Icon = modeIcons.digital[index]; return <Reveal key={item.title} delay={index * 0.06}><div className="service-panel h-full rounded-2xl p-5"><Icon className="h-5 w-5" style={{ color: 'var(--service-accent)' }} /><p className="service-kicker mt-5 text-[10px] font-bold">{item.label}</p><h3 className="mt-2 font-bold text-ink-900 dark:text-white">{item.title}</h3><p className="service-muted mt-2 text-sm leading-6">{item.body}</p></div></Reveal>; })}
      </div>
    </section>
  );
}

function TrainingSection({ detail, ui }: { detail: any; ui: ServiceUi }) {
  const [activeRoadmap, setActiveRoadmap] = useState(0);
  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal className="mb-10 max-w-2xl">
         <p className="service-kicker text-xs font-bold">{ui.skillRoadmap}</p>
        <h2 className="mt-3 text-3xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl">مسار واضح من المعرفة إلى القدرة</h2>
        <p className="service-muted mt-4 leading-8">{detail.intro}</p>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="service-panel rounded-3xl p-5 sm:p-8">
           <div className="mb-8 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.18em] text-ink-400 dark:text-slate-500">{ui.trackProgress}</span><span className="service-chip rounded-full px-3 py-1 text-xs font-bold">{String(activeRoadmap + 1).padStart(2, '0')} / {String(detail.roadmap.length).padStart(2, '0')}</span></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {detail.roadmap.map((step: { label: string; title: string; body: string }, index: number) => (
              <button type="button" key={step.label} onClick={() => setActiveRoadmap(index)} className={`rounded-2xl border p-5 text-start transition-all ${activeRoadmap === index ? 'service-tab-active' : 'border-ink-200/70 dark:border-white/10 bg-white dark:bg-white/[0.03] text-ink-500 dark:text-slate-400 hover:border-ink-200 dark:border-white/20'}`} data-testid={`button-training-step-${index}`}>
                <span className="text-xs font-black tracking-widest">{step.label}</span><strong className="mt-7 block text-lg text-ink-900 dark:text-white">{step.title}</strong><span className="mt-2 block text-sm leading-6 text-ink-400 dark:text-slate-500">{step.body}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="service-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full border border-[var(--service-accent-border)]" />
          <div className="absolute -end-1 -top-1 h-24 w-24 rounded-full border border-ink-200/70 dark:border-white/10" />
          <FlaskConical className="h-8 w-8" style={{ color: 'var(--service-accent)' }} />
           <p className="service-kicker mt-12 text-[10px] font-bold">{ui.handsOnLab} {ui.selected}</p>
          <h3 className="mt-3 text-2xl font-bold text-ink-900 dark:text-white">{detail.roadmap[activeRoadmap].title}</h3>
          <p className="service-muted mt-3 leading-7">{detail.roadmap[activeRoadmap].body}</p>
           <div className="mt-10 space-y-3">{[ui.environmentReady, ui.mentorReview, ui.proofOfWork].map((item) => <div className="flex items-center gap-3 text-sm text-ink-600 dark:text-slate-300" key={item}><span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--service-accent-soft)]"><Check className="h-3.5 w-3.5" style={{ color: 'var(--service-accent)' }} /></span>{item}</div>)}</div>
        </Reveal>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {detail.items.map((item: { label: string; title: string; body: string }, index: number) => { const Icon = modeIcons.training[index]; return <Reveal key={item.title} delay={index * 0.06}><div className="service-panel h-full rounded-2xl p-5"><Icon className="h-5 w-5" style={{ color: 'var(--service-accent)' }} /><p className="service-kicker mt-5 text-[10px] font-bold">{item.label}</p><h3 className="mt-2 font-bold text-ink-900 dark:text-white">{item.title}</h3><p className="service-muted mt-2 text-sm leading-6">{item.body}</p></div></Reveal>; })}
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug?: string }) {
  const { t, isRTL } = useLang();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [slug]);

  const entry = slug ? SERVICE_MAP[slug] : undefined;
  const detailKey = slug ? DETAIL_KEY[slug] : undefined;
  const detail = detailKey ? t.serviceDetails[detailKey as keyof typeof t.serviceDetails] : undefined;
  if (!entry || !detail) {
    return <main className="pt-40 text-center"><p className="text-2xl font-bold text-ink-900 dark:text-white">404</p><Link href="/" className="mt-4 inline-block text-brand-700 dark:text-brand-300" data-testid="link-service-not-found">{isRTL ? 'العودة للرئيسية' : 'Back home'}</Link></main>;
  }

  const Icon = entry.icon;
  const Arrow = isRTL ? ArrowLeft : ArrowUpRight;
  const theme = SERVICE_THEMES[entry.mode];
  const ui = t.serviceUi;
  return (
    <main className={`enterprise-page ${theme} min-h-[100dvh] overflow-x-hidden pt-24 sm:pt-28`} data-testid={`service-page-${slug}`}>
      <section className="relative pb-16 sm:pb-20">
        <div className="service-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-px">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <p className="service-kicker text-[11px] font-black uppercase">{t.servicePage.eyebrow} <span className="mx-2 text-slate-600">/</span> {ui.modeLabels[entry.mode]}</p>
              <div className="mt-7 flex items-start gap-4">
                <span className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--service-accent-border)] bg-[var(--service-accent-soft)] sm:h-14 sm:w-14"><Icon className="h-6 w-6" style={{ color: 'var(--service-accent)' }} /></span>
                <h1 className="max-w-3xl text-4xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl lg:text-6xl">{detail.title}</h1>
              </div>
              <p className="mt-7 max-w-2xl text-lg font-semibold leading-8 text-ink-800 dark:text-slate-100 sm:text-xl">{detail.subtitle}</p>
              <p className="service-muted mt-5 max-w-2xl leading-8">{detail.intro}</p>
              <div className="relative z-10 mt-8 flex flex-wrap gap-2.5">{detail.chips.map((chip: string) => <span className="service-chip rounded-full px-3 py-1.5 text-[11px] font-bold" key={chip}>{chip}</span>)}</div>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="service-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-black transition-all" data-testid="link-service-contact">{t.servicePage.learnMore}<Arrow className="h-4 w-4" /></Link>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-ink-400 dark:text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-300" /> {ui.enterpriseResponse}</span>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="relative">
              <div className="service-image-frame group relative overflow-hidden rounded-[2rem] border border-ink-200/80 dark:border-white/15 bg-ink-100 dark:bg-[#111b29] p-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <OptimizedImage
                    src={HERO_IMAGES[entry.mode]}
                    alt=""
                    widths={[480, 768, 1200]}
                    sizes="(max-width: 1024px) 100vw, 560px"
                    width={1200}
                    height={800}
                    priority
                    className="h-full w-full object-cover opacity-80 grayscale-[15%] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#090d16] via-transparent to-[var(--service-accent-soft)]" />
                  <div className="absolute bottom-5 start-5 end-5 flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-500 dark:text-white/60">{ui.fieldSystem}</p><p className="mt-1 text-sm font-bold text-ink-900 dark:text-white">{detail.title}</p></div><span className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 dark:border-white/20 bg-black/20 backdrop-blur"><ArrowRight className="h-4 w-4 text-ink-900 dark:text-white" /></span></div>
                </div>
              </div>
              <div className="service-panel absolute -bottom-5 -start-3 hidden rounded-xl px-4 py-3 sm:block"><span className="text-[10px] font-bold uppercase tracking-widest text-ink-400 dark:text-slate-500">{ui.systemStatus}</span><div className="mt-1 flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-300" /> {ui.operationalMonitored}</div></div>
            </Reveal>
          </div>
          <MetricStrip metrics={detail.metrics} />
        </div>
      </section>

      {entry.mode === 'smart' && <StoryTimeline detail={detail} ui={ui} />}
      {entry.mode === 'infrastructure' && <ArchitectureSection detail={detail} ui={ui} />}
      {entry.mode === 'cybersecurity' && <DefenseSection detail={detail} ui={ui} />}
      {entry.mode === 'digital' && <DashboardSection detail={detail} ui={ui} />}
      {entry.mode === 'training' && <TrainingSection detail={detail} ui={ui} />}

      <section className="container-px pb-20 sm:pb-28">
        <Reveal className="service-panel relative overflow-visible rounded-3xl p-10 sm:p-14">
          <div className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full border border-[var(--service-accent-border)]" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl"><p className="service-kicker text-xs font-bold">{ui.nextMove}</p><h2 className="mt-3 text-3xl font-black page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-4xl">{detail.closingTitle}</h2><p className="service-muted mt-4 leading-7">{detail.closingDesc}</p></div>
            <Link href="/contact" className="service-cta inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-black transition-all" data-testid="link-service-bottom-contact">{t.contact.title}<Arrow className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}