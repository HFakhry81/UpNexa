import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  PieChart,
  Target,
  Bell,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  ShoppingBag,
  Coffee,
  Car,
  Home,
  Zap,
  CheckCircle2,
  Smartphone,
  BarChart3,
  RefreshCw,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/Footer';

/* ─── Brand palette ────────────────────────────────── */
// Navy:    #0A1628  (base)   → #0F2247 (mid)  → #152E5E (highlight)
// Emerald: #10B981  (primary accent)
// Blue:    #3B82F6  (secondary accent)
// Muted:   rgba(255,255,255,0.06-0.50)

/* ─── Feature cards ────────────────────────────────── */
const FEATURES = [
  {
    icon: BarChart3,
    color: 'from-emerald-500/20 to-teal-500/10',
    iconBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    title: 'Smart Expense Tracking',
    desc: 'Every transaction automatically categorized. See exactly where your money goes — in real time, without manual entry.',
  },
  {
    icon: Target,
    color: 'from-blue-500/20 to-indigo-500/10',
    iconBg: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
    title: 'Intelligent Budgets',
    desc: 'Set spending limits by category. Spendy learns your habits and adapts your budget as your lifestyle changes.',
  },
  {
    icon: TrendingUp,
    color: 'from-violet-500/20 to-purple-500/10',
    iconBg: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
    title: 'Financial Insights',
    desc: 'Monthly trends, savings potential, and spending anomalies surfaced automatically so you can act on them.',
  },
  {
    icon: Bell,
    color: 'from-amber-500/15 to-orange-500/10',
    iconBg: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    title: 'Smart Alerts',
    desc: 'Get notified before you overspend — not after. Proactive nudges keep your budget on track every day.',
  },
];

/* ─── Spending categories mockup ──────────────────── */
const CATEGORIES = [
  { icon: ShoppingBag, label: 'Shopping',    pct: 34, color: '#3B82F6', amount: '£1,240' },
  { icon: Home,         label: 'Housing',     pct: 28, color: '#10B981', amount: '£1,020' },
  { icon: Car,          label: 'Transport',   pct: 16, color: '#8B5CF6', amount: '£582' },
  { icon: Coffee,       label: 'Food & Drink',pct: 12, color: '#F59E0B', amount: '£437' },
  { icon: Zap,          label: 'Utilities',   pct: 10, color: '#EC4899', amount: '£364' },
];

/* ─── How it works steps ──────────────────────────── */
const STEPS = [
  {
    n: '01',
    icon: Smartphone,
    title: 'Connect your accounts',
    desc: 'Link your bank, credit cards, and wallets in seconds. Spendy reads transactions securely — read-only, always.',
  },
  {
    n: '02',
    icon: PieChart,
    title: 'Understand your spending',
    desc: 'Transactions are categorized automatically. Your dashboard updates in real time as money moves.',
  },
  {
    n: '03',
    icon: Target,
    title: 'Reach your financial goals',
    desc: 'Set savings targets and budgets. Spendy keeps score and tells you when to adjust — clearly, without jargon.',
  },
];

/* ─── Trust badges ────────────────────────────────── */
const BADGES = [
  { icon: Shield,  label: 'Bank-grade Security',  sub: '256-bit encryption' },
  { icon: RefreshCw, label: 'Real-time Sync',     sub: 'Instant updates' },
  { icon: BarChart3, label: 'Smart Analytics',    sub: 'AI-powered insights' },
  { icon: Smartphone, label: 'iOS & Android',     sub: 'Native on both' },
];

/* ─── Recent transactions mockup ─────────────────── */
const TRANSACTIONS = [
  { icon: ShoppingBag, label: 'Amazon',       sub: 'Shopping',    amount: '-£84.50',  color: 'text-red-400',   dir: 'out' },
  { icon: Coffee,       label: 'Starbucks',   sub: 'Food & Drink',amount: '-£6.20',   color: 'text-red-400',   dir: 'out' },
  { icon: TrendingUp,   label: 'Salary',      sub: 'Income',      amount: '+£3,200',  color: 'text-emerald-400',dir: 'in' },
  { icon: Home,         label: 'Rent',        sub: 'Housing',     amount: '-£1,020',  color: 'text-red-400',   dir: 'out' },
  { icon: Car,          label: 'Uber',        sub: 'Transport',   amount: '-£12.80',  color: 'text-red-400',   dir: 'out' },
];

/* ─── Value checklist ─────────────────────────────── */
const CHECKLIST = [
  'Automatic transaction import from 10,000+ banks',
  'Custom categories and spending rules',
  'Monthly, weekly, and daily reports',
  'Savings goals with progress tracking',
  'Shared budgets for couples and families',
  'Export to CSV, PDF, or spreadsheet',
  'Zero-knowledge data architecture',
  'Multi-currency support',
];

/* ─── Component ───────────────────────────────────── */
export function SpendyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ background: 'linear-gradient(160deg, #060E1F 0%, #0A1628 45%, #0C1E3D 100%)' }}
    >
      {/* ── Ambient orbs ── */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div
          className="absolute -top-40 right-0 h-[55rem] w-[55rem] rounded-full opacity-[0.12]"
          style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)', filter: 'blur(100px)' }}
        />
        <div
          className="absolute top-1/3 -left-32 h-[45rem] w-[45rem] rounded-full opacity-[0.10]"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)', filter: 'blur(90px)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 h-[35rem] w-[35rem] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
      </div>

      {/* Fine grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 -z-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10">

        {/* ── Hero ── */}
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-12 md:pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* Left — copy */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {/* Logo */}
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-14 w-20 items-center justify-center overflow-hidden rounded-2xl border border-emerald-500/25 bg-white/5 p-2 shadow-lg">
                  <img src="/assets/icons/Spendy_Clean_Icon.png" alt="Spendy" className="h-full w-full object-contain" draggable="false" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold leading-tight text-white">Spendy</p>
                  <p className="text-sm text-emerald-400/80">Personal Finance</p>
                </div>
              </div>

              {/* Eyebrow */}
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
                <Sparkles className="h-3 w-3" />
                Personal finance, made clear
              </span>

              {/* Headline */}
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
                Know exactly{' '}
                <span className="relative inline-block">
                  <span
                    className="relative z-10"
                    style={{ background: 'linear-gradient(90deg, #10B981, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                  >
                    where your
                  </span>
                </span>
                <br />
                money goes.
              </h1>

              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/60">
                Spendy turns your transactions into clear, actionable insight.
                Budgets that adapt, reports that matter, and alerts that actually help.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#download"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold text-white transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                    boxShadow: '0 0 30px -5px rgba(16,185,129,0.6)',
                  }}
                >
                  <Smartphone className="h-4 w-4" />
                  Get Early Access
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10"
                >
                  <BarChart3 className="h-4 w-4 text-emerald-400" />
                  See how it works
                </a>
              </div>
            </motion.div>

            {/* Right — live dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              {/* Main card */}
              <div
                className="relative overflow-hidden rounded-3xl border border-white/[0.08] p-6"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                  boxShadow: '0 0 80px -20px rgba(16,185,129,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Dashboard header */}
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/40">Monthly Overview</p>
                    <p className="mt-0.5 text-2xl font-extrabold text-white">August 2026</p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
                    ↑ 12% saved
                  </div>
                </div>

                {/* Balance row */}
                <div className="mb-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.04] p-4">
                    <p className="text-xs text-white/40">Total Income</p>
                    <p className="mt-1 text-xl font-extrabold text-emerald-400">£3,640</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-emerald-400/70">
                      <ArrowDownLeft className="h-3 w-3" />
                      +£240 vs last month
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.04] p-4">
                    <p className="text-xs text-white/40">Total Spent</p>
                    <p className="mt-1 text-xl font-extrabold text-white">£2,640</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-red-400/70">
                      <ArrowUpRight className="h-3 w-3" />
                      -£180 vs last month
                    </div>
                  </div>
                </div>

                {/* Category bars */}
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">Spending breakdown</p>
                <div className="space-y-2.5">
                  {CATEGORIES.map((cat, i) => (
                    <motion.div
                      key={cat.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.07 }}
                      className="flex items-center gap-3"
                    >
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.06]" style={{ color: cat.color }}>
                        <cat.icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs font-medium text-white/70">{cat.label}</p>
                          <p className="text-xs font-bold text-white">{cat.amount}</p>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: cat.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${cat.pct}%` }}
                            transition={{ delay: 0.6 + i * 0.07, duration: 0.6, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                      <p className="shrink-0 text-xs text-white/30">{cat.pct}%</p>
                    </motion.div>
                  ))}
                </div>

                {/* Savings goal */}
                <div className="mt-5 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.06] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-emerald-400" />
                      <p className="text-xs font-semibold text-white/70">Savings Goal — Holiday 2027</p>
                    </div>
                    <p className="text-xs font-bold text-emerald-400">68%</p>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #10B981, #3B82F6)' }}
                      initial={{ width: 0 }}
                      animate={{ width: '68%' }}
                      transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-white/35">£2,040 saved of £3,000 goal</p>
                </div>
              </div>

              {/* Floating notification card */}
              <motion.div
                initial={{ opacity: 0, y: 16, x: 16 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 rounded-2xl border border-amber-500/20 bg-[#0A1628]/95 px-4 py-3 shadow-xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 30px -10px rgba(245,158,11,0.3)' }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-xl bg-amber-500/15 text-amber-400">
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Budget alert</p>
                    <p className="text-xs text-white/50">Shopping 85% of limit</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: -16, x: -16 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="absolute -right-4 top-12 rounded-2xl border border-emerald-500/20 bg-[#0A1628]/95 px-4 py-3 shadow-xl backdrop-blur-sm"
                style={{ boxShadow: '0 0 30px -10px rgba(16,185,129,0.3)' }}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-xs font-bold text-emerald-400">£1,000 saved</p>
                    <p className="text-xs text-white/50">this month</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── Trust badges ── */}
        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-12">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {BADGES.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] py-5 px-3 text-center backdrop-blur-sm"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                  <b.icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-bold text-white">{b.label}</p>
                <p className="text-xs text-white/40">{b.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Features ── */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Features</p>
            <p className="mt-2 text-3xl font-extrabold text-white md:text-4xl">
              Everything you need to<br />take control of your money.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 transition-all hover:border-emerald-500/20 hover:bg-white/[0.05]"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start gap-4">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border ${f.iconBg}`}>
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="how-it-works" className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">How it works</p>
            <p className="mt-2 text-3xl font-extrabold text-white md:text-4xl">Up and running in minutes.</p>
            <p className="mt-3 text-white/50">No manual entry. No spreadsheets. No confusion.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative flex flex-col gap-5 rounded-3xl border border-white/[0.07] bg-white/[0.03] p-7"
              >
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div className="absolute right-0 top-12 hidden h-px w-full translate-x-1/2 bg-gradient-to-r from-emerald-500/30 to-transparent md:block" />
                )}
                <div className="flex items-center gap-4">
                  <span
                    className="text-4xl font-black leading-none"
                    style={{ background: 'linear-gradient(135deg, #10B981, #3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                  >
                    {step.n}
                  </span>
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <step.icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/50">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Recent transactions mockup ── */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Left — transactions list */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03]"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
                <p className="font-bold text-white">Recent Transactions</p>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/40">Aug 2026</span>
              </div>
              <ul className="divide-y divide-white/[0.04]">
                {TRANSACTIONS.map((tx, i) => (
                  <motion.li
                    key={tx.label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-4 px-6 py-4"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-white/60">
                      {tx.dir === 'in'
                        ? <ArrowDownLeft className="h-4 w-4 text-emerald-400" />
                        : <tx.icon className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white">{tx.label}</p>
                      <p className="text-xs text-white/40">{tx.sub}</p>
                    </div>
                    <p className={`shrink-0 text-sm font-bold ${tx.color}`}>{tx.amount}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right — copy */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Crystal clear</p>
              <p className="mt-2 text-3xl font-extrabold text-white md:text-4xl">
                Every pound<br />accounted for.
              </p>
              <p className="mt-4 text-white/55 leading-relaxed">
                Spendy pulls transactions from all your accounts in real time.
                Categories are applied automatically — and you can always correct
                them with one tap. Your spending story, always up to date.
              </p>
              <ul className="mt-6 space-y-3">
                {['Transactions sorted automatically', 'Instant push notifications', 'Recurring payment detection', 'Split expenses with others'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* ── Value checklist ── */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-12">
          <div
            className="rounded-3xl border border-white/[0.07] p-8 md:p-12"
            style={{
              background: 'linear-gradient(145deg, rgba(16,185,129,0.05) 0%, rgba(59,130,246,0.05) 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <div className="mb-8 text-center">
              <p className="text-2xl font-extrabold text-white md:text-3xl">Everything in one app.</p>
              <p className="mt-2 text-sm text-white/45">No premium tier needed for the features that actually matter.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CHECKLIST.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-white/65">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Download CTA ── */}
        <section
          id="download"
          className="relative mx-5 mb-16 overflow-hidden rounded-3xl p-10 text-center md:mx-12 md:p-16 max-w-6xl lg:mx-auto"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(59,130,246,0.10) 100%)',
            border: '1px solid rgba(16,185,129,0.15)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.07), 0 0 80px -20px rgba(16,185,129,0.25)' }}
          />
          <p className="relative text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
            Ready to take control<br />of your finances?
          </p>
          <p className="relative mt-3 text-base text-white/50">
            Join the early access list — free on iOS & Android at launch.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            {/* App Store */}
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-3.5 font-bold text-[#0A1628] shadow-[0_0_30px_-5px_rgba(255,255,255,0.25)] transition-all hover:scale-105"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <p className="text-xs font-normal opacity-60">Download on the</p>
                <p className="text-sm font-extrabold">App Store</p>
              </div>
            </a>
            {/* Google Play */}
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 font-bold text-white transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                boxShadow: '0 0 30px -5px rgba(16,185,129,0.6)',
              }}
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.37.21.8.22 1.21.04l13.1-7.57-2.86-2.86-11.45 10.39zM.64 1.27C.24 1.7 0 2.35 0 3.19v17.62c0 .84.24 1.49.64 1.92l.1.1 9.87-9.87v-.23L.74 1.17l-.1.1zM20.65 10.48l-2.77-1.6-3.15 3.15 3.15 3.15 2.78-1.61c.79-.46.79-1.63-.01-2.09zM4.39.2L17.49 7.77l-2.86 2.86-3.15-3.15L14.63 6l-2.86-2.86L4.39.2z" />
              </svg>
              <div className="text-left">
                <p className="text-xs font-normal opacity-80">Get it on</p>
                <p className="text-sm font-extrabold">Google Play</p>
              </div>
            </a>
          </div>
          <p className="relative mt-6 text-xs text-white/25">
            © 2026 Spendy — All rights reserved. Built by UpNexa.
          </p>
        </section>

      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.05]">
        <Footer />
      </div>
    </div>
  );
}
