import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn, getInitials } from '../../utils/helpers';

const TONE_MAP = {
  forest: 'bg-forest text-white',
  sage: 'bg-[#DDD6FE] text-forest-dark',
  sand: 'bg-[#ECE8F8] text-forest-dark',
  coral: 'bg-[#FFDBCE] text-forest-dark',
};

/**
 * Resilient Image & Portrait placeholder.
 * Shows the actual image if provided and loaded; otherwise gracefully renders
 * an editorial typographic placeholder without broken-image icons.
 */
export default function ImagePlaceholder({
  src,
  alt = 'Placeholder visual',
  name,
  label,
  tone = 'forest',
  className = '',
  imgClassName = '',
  aspect = '',
  variant = 'photo', // 'photo' | 'portrait'
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  if (showImage) {
    return (
      <div className={cn('relative overflow-hidden bg-sand-light', aspect, className)}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn('w-full h-full object-cover', imgClassName)}
        />
      </div>
    );
  }

  if (variant === 'portrait') {
    const initials = getInitials(name || alt);
    return (
      <div
        className={cn(
          'relative overflow-hidden flex flex-col items-center justify-center select-none',
          TONE_MAP[tone] || TONE_MAP.forest,
          aspect,
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, currentColor 1px, transparent 1px), radial-gradient(circle at 80% 80%, currentColor 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <span className="relative font-serif text-4xl sm:text-5xl font-normal tracking-tight opacity-90">
          {initials || 'CC'}
        </span>
        <span className="relative mt-3 text-[10px] uppercase tracking-[0.22em] opacity-65">
          {label || 'Portrait Pending'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden flex flex-col items-center justify-center gap-2 bg-sand text-forest-dark/60',
        aspect,
        className
      )}
      role="img"
      aria-label={alt}
    >
      <ImageOff className="w-6 h-6 opacity-50" />
      <span className="text-[11px] uppercase tracking-[0.18em]">
        {label || 'Visual Placeholder'}
      </span>
    </div>
  );
}
