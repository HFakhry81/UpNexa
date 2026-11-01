import type { ImgHTMLAttributes } from 'react';

type WidthVariant = number;

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'sizes'> & {
  /** Public path without extension query, e.g. `/assets/icons/Fanni_Clean_Icon.png` */
  src: string;
  widths: WidthVariant[];
  sizes: string;
  /** Prefer AVIF/WebP; keep original as ultimate fallback. */
  priority?: boolean;
};

function stemAndExt(src: string): { dir: string; stem: string; ext: string } {
  const clean = src.split('?')[0];
  const lastSlash = clean.lastIndexOf('/');
  const dir = lastSlash >= 0 ? clean.slice(0, lastSlash + 1) : '/';
  const file = lastSlash >= 0 ? clean.slice(lastSlash + 1) : clean;
  const dot = file.lastIndexOf('.');
  if (dot < 0) return { dir, stem: file, ext: '' };
  return { dir, stem: file.slice(0, dot), ext: file.slice(dot) };
}

function srcSetFor(dir: string, stem: string, widths: number[], format: 'webp' | 'avif'): string {
  return widths.map((w) => `${dir}${stem}-${w}w.${format} ${w}w`).join(', ');
}

/**
 * Serves AVIF → WebP → original with responsive srcset.
 * Optimized files are produced by `scripts/optimize-images.mjs`.
 */
export function OptimizedImage({
  src,
  widths,
  sizes,
  priority = false,
  alt = '',
  className,
  width,
  height,
  loading,
  decoding = 'async',
  ...rest
}: Props) {
  const { dir, stem, ext } = stemAndExt(src);
  const sorted = [...widths].sort((a, b) => a - b);
  const fallbackSrc = `${dir}${stem}.webp`;
  const originalSrc = `${dir}${stem}${ext}`;

  return (
    <picture>
      <source type="image/avif" srcSet={srcSetFor(dir, stem, sorted, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSetFor(dir, stem, sorted, 'webp')} sizes={sizes} />
      <img
        src={fallbackSrc}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading ?? (priority ? 'eager' : 'lazy')}
        decoding={decoding}
        fetchPriority={priority ? 'high' : undefined}
        onError={(e) => {
          const img = e.currentTarget;
          if (img.src.endsWith('.webp')) {
            img.src = originalSrc;
          }
        }}
        {...rest}
      />
    </picture>
  );
}
