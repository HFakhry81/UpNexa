import {
  Activity,
  Blocks,
  Brain,
  Building2,
  Cloud,
  Code2,
  Container,
  Database,
  Gauge,
  Globe2,
  HeartPulse,
  HardHat,
  GraduationCap,
  ShoppingBag,
  Wallet,
  Store,
  Factory,
  Layers,
  Lightbulb,
  Network,
  Repeat,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Workflow,
  PencilRuler,
  CheckCircle2,
  Scale,
  Lock,
  type LucideIcon,
} from 'lucide-react';

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Why UpNexa', href: '#why' },
  { label: 'Products', href: '#products' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Process', href: '#process' },
  { label: 'Industries', href: '#industries' },
  { label: 'FAQ', href: '#faq' },
];

export type Value = { icon: LucideIcon; title: string; description: string };

export const CORE_VALUES: Value[] = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We explore emerging technology deliberately, adopting what creates real leverage for the businesses we serve.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust',
    description: 'Reliability and transparency are the foundation. We build relationships and software meant to last for years.',
  },
  {
    icon: Sparkles,
    title: 'Simplicity',
    description: 'Complexity is a cost. We reduce it wherever we can, in interfaces, architecture, and the way we work.',
  },
  {
    icon: Scale,
    title: 'Scalability',
    description: 'Every system we engineer is designed to grow with demand, from first users to enterprise scale.',
  },
  {
    icon: Repeat,
    title: 'Adaptability',
    description: 'Software should fit the business, not the other way around. We design for change from day one.',
  },
  {
    icon: Target,
    title: 'Long-term Thinking',
    description: 'We optimize for the next decade, not the next quarter. Sustainable decisions over shortcuts.',
  },
];

export type Feature = { icon: LucideIcon; label: string };

export type Product = {
  name: string;
  tagline: string;
  description: string;
  status: 'Coming Soon';
  icon: LucideIcon;
  accent: string;
  features: string[];
  roadmap: string[];
};

export const PRODUCTS: Product[] = [
  {
    name: 'Fanni',
    tagline: 'Customers and technicians, connected.',
    description:
      'A smart platform that connects customers with trusted technicians. From booking to payment, Fanni brings the entire service journey into one calm, reliable experience.',
    status: 'Coming Soon',
    icon: HardHat,
    accent: 'from-brand-500 to-brand-700',
    features: ['Booking', 'Tracking', 'Ratings', 'Payments', 'Location', 'Real-time communication'],
    roadmap: ['Public launch', 'Technician onboarding', 'City-by-city expansion'],
  },
  {
    name: 'Spendy',
    tagline: 'Personal finance, made clear.',
    description:
      'A personal finance application that turns everyday spending into clear insight. Spendy helps people understand where their money goes and plan with confidence.',
    status: 'Coming Soon',
    icon: Wallet,
    accent: 'from-brand-400 to-brand-600',
    features: ['Expense tracking', 'Budgets', 'Analytics', 'Financial insights', 'Reports'],
    roadmap: ['Closed beta', 'Public release', 'Cross-platform sync'],
  },
];

export type WhyCard = { icon: LucideIcon; title: string; description: string };

export const WHY_CARDS: WhyCard[] = [
  {
    icon: Scale,
    title: 'Scalable',
    description: 'Architecture designed to grow from first launch to enterprise load without rewrites.',
  },
  {
    icon: Lock,
    title: 'Secure',
    description: 'Security is built into every layer, not bolted on after the fact.',
  },
  {
    icon: Brain,
    title: 'AI Powered',
    description: 'Practical intelligence that reduces manual work and surfaces useful insight.',
  },
  {
    icon: Blocks,
    title: 'Modern Architecture',
    description: 'Composable, maintainable systems built on proven engineering patterns.',
  },
  {
    icon: Cloud,
    title: 'Cloud Ready',
    description: 'Deployed on resilient cloud infrastructure with observability from day one.',
  },
  {
    icon: Activity,
    title: 'Reliable Support',
    description: 'Clear communication and dependable maintenance throughout the product lifecycle.',
  },
];

export type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
};

export const CAPABILITIES: Capability[] = [
  {
    icon: Brain,
    title: 'Artificial Intelligence',
    description:
      'We apply AI where it earns its place — automating decisions, summarizing information, and helping people move faster without sacrificing control.',
    points: ['Applied machine learning', 'Intelligent assistants', 'Decision support'],
  },
  {
    icon: Workflow,
    title: 'Automation',
    description:
      'Repetitive work is a tax on your team. We design automations that handle the predictable so people can focus on the work that matters.',
    points: ['Workflow orchestration', 'Integration pipelines', 'Event-driven systems'],
  },
  {
    icon: Building2,
    title: 'Business Systems',
    description:
      'The software that runs a company should fit how it actually operates. We build internal systems that bring order to complex processes.',
    points: ['Custom platforms', 'Operational tooling', 'Data unification'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Native-feeling mobile experiences that work reliably across devices, designed for real-world conditions and offline resilience.',
    points: ['Cross-platform delivery', 'Offline-first design', 'Polished UX'],
  },
  {
    icon: Cloud,
    title: 'Cloud Software',
    description:
      'Resilient, observable cloud platforms built to scale. We treat infrastructure as a product, with reliability as a first-class metric.',
    points: ['Cloud-native design', 'Observability', 'Elastic scaling'],
  },
  {
    icon: Network,
    title: 'Enterprise Solutions',
    description:
      'For larger organizations, we engineer systems that integrate cleanly with existing investments and adapt as needs evolve.',
    points: ['System integration', 'Compliance-aware design', 'Long-term maintainability'],
  },
];

export type Tech = { name: string; icon: LucideIcon };

export const TECH_STACK: Tech[] = [
  { name: 'React', icon: Code2 },
  { name: 'React Native', icon: Smartphone },
  { name: 'Node.js', icon: Network },
  { name: 'TypeScript', icon: Layers },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Cloud', icon: Cloud },
  { name: 'Docker', icon: Container },
  { name: 'AI', icon: Brain },
  { name: 'REST APIs', icon: Workflow },
  { name: 'Automation', icon: Repeat },
];

export type ProcessStep = { icon: LucideIcon; title: string; description: string };

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: Search,
    title: 'Discovery',
    description: 'We start by understanding the problem in depth — the people, the constraints, and the outcomes that matter.',
  },
  {
    icon: PencilRuler,
    title: 'Design',
    description: 'We shape the experience around real use, iterating on flows and interfaces until they feel effortless.',
  },
  {
    icon: Layers,
    title: 'Architecture',
    description: 'We design systems built to last — modular, observable, and ready to scale without rewrites.',
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'We write clear, maintainable code with continuous integration and review baked into every change.',
  },
  {
    icon: CheckCircle2,
    title: 'Testing',
    description: 'We verify behavior at every layer — automated checks, real-world scenarios, and edge-case coverage.',
  },
  {
    icon: Rocket,
    title: 'Deployment',
    description: 'We ship with confidence using safe, reversible releases and observability from the first deploy.',
  },
  {
    icon: Activity,
    title: 'Support',
    description: 'We stay engaged after launch — maintaining, refining, and evolving the product as needs change.',
  },
];

export type Industry = { icon: LucideIcon; name: string; description: string };

export const INDUSTRIES: Industry[] = [
  { icon: HeartPulse, name: 'Healthcare', description: 'Systems that respect privacy and support better care.' },
  { icon: HardHat, name: 'Construction', description: 'Operational tooling for complex, field-first work.' },
  { icon: GraduationCap, name: 'Education', description: 'Learning platforms that scale without losing clarity.' },
  { icon: ShoppingBag, name: 'Retail', description: 'Commerce experiences that convert and retain.' },
  { icon: Wallet, name: 'Finance', description: 'Compliance-aware software for money and data.' },
  { icon: Store, name: 'Service Marketplaces', description: 'Marketplaces that connect people reliably.' },
  { icon: Factory, name: 'Manufacturing', description: 'Automation and visibility across the production line.' },
];

export type Stat = { icon: LucideIcon; label: string; value: string };

export const STATS: Stat[] = [
  { icon: Gauge, label: 'Projects', value: 'Growing' },
  { icon: Building2, label: 'Clients', value: 'Building Trust' },
  { icon: Globe2, label: 'Countries', value: 'Future Ready' },
  { icon: Rocket, label: 'Availability', value: 'Launching Soon' },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: 'Is UpNexa available for new projects?',
    a: 'UpNexa is preparing for launch. Our flagship products, Fanni and Spendy, are in active development. For partnerships or custom software inquiries, the contact form is the fastest way to reach us.',
  },
  {
    q: 'When will Fanni and Spendy be available?',
    a: 'Both products are currently marked Coming Soon. We are taking a deliberate, quality-first approach to launch and will share availability updates as each product reaches readiness.',
  },
  {
    q: 'Do you work with enterprise clients?',
    a: 'Yes. UpNexa is structured to deliver enterprise-grade solutions — scalable architecture, cloud-native deployment, security-aware design, and long-term maintainability are part of how we build from the start.',
  },
  {
    q: 'What technologies do you use?',
    a: 'Our core stack includes React, React Native, Node.js, TypeScript, PostgreSQL, cloud platforms, Docker, and applied AI. We choose technology based on the problem, not the other way around.',
  },
  {
    q: 'How does UpNexa approach AI?',
    a: 'We apply AI where it creates real value — automating repetitive work, surfacing useful insight, and supporting decisions — without overpromising. The goal is practical leverage, not novelty for its own sake.',
  },
  {
    q: 'How can I get in touch?',
    a: 'Use the contact form on this site. We are an online-only company, and the form is the primary channel for inquiries. A company email and additional channels will follow as we grow.',
  },
];


