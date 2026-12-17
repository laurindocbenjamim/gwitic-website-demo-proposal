import { Mail, MessageCircle } from 'lucide-react';
import { GWITC_CONTACT } from '../data/gwitcData';

interface SocialLinksProps {
  variant?: 'topbar' | 'footer' | 'card';
  className?: string;
}

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.31-.14-2.48-.14-2.46 0-4.14 1.5-4.14 4.25v2.35H7.4v3.2h2.77V22h3.33Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SocialLinks({ variant = 'footer', className = '' }: SocialLinksProps) {
  if (variant === 'topbar') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <a
          href={GWITC_CONTACT.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook GWITC"
          title="Facebook GWITC"
          className="inline-flex items-center justify-center p-1 text-white/90 hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <FacebookIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={GWITC_CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram @gwitc.angola"
          title="Instagram @gwitc.angola"
          className="inline-flex items-center justify-center p-1 text-white/90 hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={GWITC_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp GWITC"
          title="WhatsApp GWITC (+244 914 522 274)"
          className="inline-flex items-center justify-center p-1 text-white/90 hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <a
          href={GWITC_CONTACT.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook GWITC"
          title="Facebook GWITC"
          className="inline-flex items-center justify-center p-1.5 text-white hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <FacebookIcon className="h-5 w-5" />
        </a>
        <a
          href={GWITC_CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram @gwitc.angola"
          title="Instagram @gwitc.angola"
          className="inline-flex items-center justify-center p-1.5 text-white hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <InstagramIcon className="h-5 w-5" />
        </a>
        <a
          href={GWITC_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp GWITC"
          title="WhatsApp GWITC"
          className="inline-flex items-center justify-center p-1.5 text-white hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
        <a
          href="mailto:info@gwitc.co.ao"
          aria-label="Email info@gwitc.co.ao"
          title="info@gwitc.co.ao"
          className="inline-flex items-center justify-center p-1.5 text-white hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
        >
          <Mail className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  // Footer variant (clean icon-only without background fill)
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <a
        href={GWITC_CONTACT.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook GWITC"
        title="Facebook GWITC"
        className="inline-flex items-center justify-center p-1 text-[#b9c4bc] hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
      >
        <FacebookIcon className="h-4 w-4" />
      </a>
      <a
        href={GWITC_CONTACT.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram @gwitc.angola"
        title="Instagram @gwitc.angola"
        className="inline-flex items-center justify-center p-1 text-[#b9c4bc] hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
      >
        <InstagramIcon className="h-4 w-4" />
      </a>
      <a
        href={GWITC_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp GWITC"
        title="WhatsApp (+244 914 522 274)"
        className="inline-flex items-center justify-center p-1 text-[#b9c4bc] hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href="mailto:info@gwitc.co.ao"
        aria-label="Email info@gwitc.co.ao"
        title="info@gwitc.co.ao"
        className="inline-flex items-center justify-center p-1 text-[#b9c4bc] hover:text-[#e0b04b] hover:-translate-y-0.5 transition-all duration-200"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
