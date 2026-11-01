import { OptimizedImage } from '@/components/media/OptimizedImage';

type LogoProps = {
  className?: string;
  withWordmark?: boolean;
};

/**
 * UpNexa brand mark.
 * Uses the official UpNexa_Symbol (optimized WebP/AVIF).
 * Displayed at 36×36 with `object-contain` so the purple network
 * shape fills the frame cleanly without distortion.
 * In the Navbar a subtle white pill behind it makes it pop on
 * any background (scrolled glass or transparent).
 */
export function Logo({ className = '', withWordmark = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-soft transition-transform duration-200 hover:scale-105">
        <OptimizedImage
          src="/assets/icons/UpNexa_Symbol.jpg"
          alt=""
          widths={[36, 72, 128]}
          sizes="36px"
          width={30}
          height={30}
          priority
          className="h-[30px] w-[30px] rounded-lg object-contain"
          draggable={false}
        />
      </span>

      {withWordmark && (
        <span className="font-display text-xl font-extrabold tracking-tightish text-ink-900 dark:text-white">
          Up<span className="gradient-text">Nexa</span>
        </span>
      )}
    </div>
  );
}
