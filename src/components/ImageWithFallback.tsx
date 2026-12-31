import { useState } from 'react';
import { Gem } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1c1514] text-[#8f8680] ${className}`}
      >
        <Gem className="h-7 w-7 stroke-[1.25] text-[#f5e4be]/60" />
        <span className="mt-2 px-4 text-center text-xs tracking-wide text-[#b7aea8]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
