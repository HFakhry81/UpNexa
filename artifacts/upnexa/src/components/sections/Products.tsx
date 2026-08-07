import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import { Section, SectionHeading } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { PRODUCTS } from '@/lib/content';

/**
 * Product icon display rules (based on actual image properties):
 *
 * Fanni_Clean_Icon.png  — 1024×1024 RGBA, white rounded-square bg
 *   → 64×64 container, object-contain, no extra padding needed
 *
 * Spendy_Clean_Icon.png — 768×512 RGB (wider than tall), white bg
 *   → 80×64 container (wider), object-contain keeps proportions
 *     without cropping the 3D cube
 */
const PRODUCT_ICON_PATHS: Record<string, string> = {
  Fanni: '/assets/icons/Fanni_Clean_Icon.png',
  Spendy: '/assets/icons/Spendy_Clean_Icon.png',
};

/* Map each product name to its subpage route */
const PRODUCT_ROUTES: Record<string, string> = {
  Fanni: '/fanni',
  Spendy: '/spendy',
};

export function Products() {
  return (
    <Section id="products">
      <SectionHeading
        eyebrow="Products"
        title={<>What we're building.</>}
        description="Two products are in active development. Each is engineered with the same standards we bring to enterprise work — and launched only when it's genuinely ready."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {PRODUCTS.map((product, idx) => {
          const route = PRODUCT_ROUTES[product.name];

          return (
            <Reveal key={product.name} delay={idx * 0.12}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-4xl border border-ink-200/80 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/[0.04]"
              >
                {/* Decorative gradient header wash */}
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-br ${product.accent} opacity-[0.05] transition-opacity duration-500 group-hover:opacity-[0.10]`} />

                <div className="relative flex items-start justify-between gap-4">
                  {/* Product icon */}
                  <div className={`shrink-0 overflow-hidden rounded-2xl border border-ink-200/70 bg-white shadow-soft ${product.name === 'Spendy' ? 'w-20 h-[3.4rem]' : 'h-[3.4rem] w-[3.4rem]'} flex items-center justify-center p-1`}>
                    <img
                      src={PRODUCT_ICON_PATHS[product.name]}
                      alt={`${product.name} app icon`}
                      className="h-full w-full object-contain"
                      draggable="false"
                    />
                  </div>
                  <span className="badge-soon">
                    <Clock className="h-3 w-3" />
                    {product.status}
                  </span>
                </div>

                <div className="relative mt-6">
                  {/* عنوان المنتج أصبح قابلاً للنقر أيضاً لدعم محركات البحث */}
                  {route ? (
                    <Link href={route} className="hover:underline">
                      <h3 className="font-display text-3xl font-extrabold tracking-tightish text-ink-900 dark:text-white">
                        {product.name}
                      </h3>
                    </Link>
                  ) : (
                    <h3 className="font-display text-3xl font-extrabold tracking-tightish text-ink-900 dark:text-white">
                      {product.name}
                    </h3>
                  )}

                  <p className="mt-1 text-sm font-medium text-brand-700 dark:text-brand-300">{product.tagline}</p>
                  <p className="mt-4 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="relative mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Roadmap */}
                <div className="relative mt-7 border-t border-ink-200/70 pt-6 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
                    <MapPin className="h-3.5 w-3.5" />
                    Future roadmap
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.roadmap.map((step, i) => (
                      <span key={step} className="chip">
                        <span className="text-brand-600 dark:text-brand-400">{i + 1}</span>
                        {step}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA — links to subpage if route exists */}
                {route && (
                  <div className="relative mt-6">
                    <Link href={route}>
                      <motion.span
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group/btn relative flex w-full cursor-pointer overflow-hidden rounded-2xl px-6 py-3.5 text-sm font-bold transition-all duration-300"
                        style={{
                          background: 'linear-gradient(135deg, #1A0B2E 0%, #2A124A 100%)',
                          border: '1px solid rgba(255,159,28,0.35)',
                          boxShadow: '0 0 24px -8px rgba(255,159,28,0.4)',
                          color: '#FF9F1C',
                        }}
                      >
                        {/* hover glow sweep */}
                        <span className="pointer-events-none absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-amber-400/10 to-transparent transition-transform duration-700 group-hover/btn:translate-x-[100%]" />
                        <span className="relative flex items-center justify-center gap-2">
                          <Sparkles className="h-4 w-4" />
                          {product.name === 'Fanni'
                            ? 'اكتشف تطبيق فني — شاهد كل المميزات ولقطات الشاشة'
                            : 'اكتشف Spendy — تحكّم في مصاريفك بذكاء'}
                        </span>
                      </motion.span>
                    </Link>
                  </div>
                )}
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}