import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  isCrest?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'PTF Visual Asset',
  fallbackIcon = 'sports_martial_arts',
  isCrest = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isCrest) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-light-surface-container-lowest text-light-primary font-headline font-bold ${className}`}
        >
          <svg viewBox="0 0 40 40" className="w-7 h-7" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="none" stroke="#903F00" strokeWidth="2" />
            <circle cx="20" cy="20" r="13" fill="none" stroke="#006A63" strokeWidth="1.5" />
            <text
              x="20"
              y="23"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#1C1C19"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              PTF
            </text>
          </svg>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-light-surface-variant text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-light-primary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-mono text-mono-sm uppercase tracking-wider text-light-on-surface-variant">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
