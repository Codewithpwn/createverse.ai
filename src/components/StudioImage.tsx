import { useState } from 'react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function StudioImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'movie',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-light-surface-container-high to-light-surface-variant dark:from-dark-surface-container-high dark:to-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant p-2 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[24px] opacity-75" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm line-clamp-2 opacity-80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
