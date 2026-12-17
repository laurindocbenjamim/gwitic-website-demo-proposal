import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { sanitizeSafeUrl } from '../utils/contactSecurity';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);
  const safeSrc = sanitizeSafeUrl(src, true);

  if (errored || safeSrc === '#') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] bg-gradient-to-br from-[#eef3ec] to-[#dce7dc] flex flex-col items-center justify-center p-6 text-center text-[#14532d]"
      >
        <GraduationCap className="h-8 w-8 mb-2 opacity-80" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-[#14201a]">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
