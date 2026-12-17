import { ExternalLink } from 'lucide-react';
import { GWITC_CONTACT } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';

export function CambridgeLogo({ className = '' }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <a
      href={GWITC_CONTACT.cambridgeVerifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={t(
        'Verificar afiliação oficial da instituição (AO005) na Cambridge International',
        'Verify official school affiliation (AO005) on Cambridge International'
      )}
      className={`group inline-flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white text-[#14201a] border border-white/20 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 ${className}`}
    >
      {/* Crisp Vector Heraldic Cambridge Crest */}
      <svg
        viewBox="0 0 48 56"
        className="h-10 w-9 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M4 4h40v28c0 11.5-8.5 18.5-20 22C12.5 50.5 4 43.5 4 32V4z"
          fill="#a61c2e"
          stroke="#14201a"
          strokeWidth="2"
        />
        {/* White Cross */}
        <path d="M20 4h8v48h-8z" fill="#ffffff" />
        <path d="M4 21h40v8H4z" fill="#ffffff" />
        {/* Four Lions (Stylized Gold Charges) */}
        <circle cx="12" cy="12.5" r="3" fill="#e0b04b" />
        <circle cx="36" cy="12.5" r="3" fill="#e0b04b" />
        <circle cx="12" cy="36.5" r="3" fill="#e0b04b" />
        <circle cx="36" cy="36.5" r="3" fill="#e0b04b" />
        {/* Central Open Book */}
        <rect
          x="19"
          y="20"
          width="10"
          height="10"
          rx="1.5"
          fill="#14201a"
        />
        <path d="M24 21v8M20.5 23h2.5M25 23h2.5M20.5 26h2.5M25 26h2.5" stroke="#ffffff" strokeWidth="1" />
      </svg>

      <div className="leading-tight text-left">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-sm font-bold tracking-wider uppercase text-[#14201a]">
            CAMBRIDGE
          </span>
          <ExternalLink
            className="h-3 w-3 text-[#4a5a50] group-hover:text-[#14532d] transition-colors"
            aria-hidden="true"
          />
        </div>
        <div className="text-[10px] font-medium text-[#4a5a50]">
          Assessment International Education
        </div>
        <div className="text-[10px] font-mono font-bold text-[#14532d] mt-0.5">
          Cambridge International School · AO005
        </div>
      </div>
    </a>
  );
}
