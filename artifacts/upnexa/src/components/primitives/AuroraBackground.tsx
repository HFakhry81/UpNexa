/**
 * AuroraBackground — hero-section aurora layer.
 *
 * Light mode: warm brand-tinted washes on pure white.
 * Dark mode:  amplifies the global purple canvas with a dense
 *             hero-local glow — the global fixed layer already handles
 *             the full-page atmosphere, so this adds depth only at the top.
 */
export function AuroraBackground({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* ── Light mode ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/70 via-white/95 to-white dark:hidden" />
      <div className="absolute -top-32 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-brand-400/25 blur-[130px] animate-aurora dark:hidden" />
      <div className="absolute top-16 -left-16 h-[28rem] w-[28rem] rounded-full bg-brand-300/20 blur-[110px] animate-aurora dark:hidden" style={{ animationDelay: '5s' }} />
      <div className="absolute -right-16 top-8 h-[26rem] w-[26rem] rounded-full bg-violet-300/20 blur-[110px] animate-aurora dark:hidden" style={{ animationDelay: '10s' }} />

      {/* Light mode grid + bottom fade */}
      <div className="absolute inset-0 dark:hidden" style={{
        backgroundImage: 'linear-gradient(to right, rgba(17,17,17,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 100%)',
        maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 100%)',
      }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-white dark:hidden" />

      {/* ── Dark mode: extra-dense crown for the hero ── */}
      <div className="absolute -top-16 left-1/2 hidden h-[32rem] w-[32rem] -translate-x-1/2 rounded-full dark:block"
        style={{ background: 'radial-gradient(circle, rgba(91,77,255,0.5) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      {/* Bottom fade merging into dark canvas */}
      <div className="absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-b from-transparent to-ink-950 dark:block" />
    </div>
  );
}
