import { useState } from 'react';
import { GWITC_LOGO_URL } from '../data/gwitcData';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 w-9' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`${className} inline-flex items-center justify-center rounded-full bg-[#14532d] text-white font-display text-sm font-bold tracking-tight shrink-0`}
        aria-hidden="true"
      >
        GW
      </span>
    );
  }

  return (
    <img
      src={GWITC_LOGO_URL}
      alt="Logótipo GWITC"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-contain bg-white border border-[#dcd8cb] shrink-0`}
    />
  );
}
