import { useState } from 'react';
import { Sun } from 'lucide-react';

interface BagniImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackLabel?: string;
}

export function BagniImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackLabel,
}: BagniImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} w-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#F5EBDD] via-[#E9D2B9] to-[#DFBFA0] text-[#7A3E26]`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-[2px] border border-[#7A3E26]/40 flex items-center justify-center bg-[#F5EBDD]">
          <Sun className="w-5 h-5 text-[#0C45B0]" aria-hidden="true" />
        </div>
        <span className="editorial-eyebrow text-[11px]">
          {fallbackLabel || 'BAGNI Coastal Archive'}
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
      className={`${aspectClass} w-full object-cover block ${className}`}
    />
  );
}
