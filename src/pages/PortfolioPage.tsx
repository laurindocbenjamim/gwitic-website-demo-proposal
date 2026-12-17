import { useEffect, useState } from 'react';
import { ExternalLink, X, ArrowUpRight } from 'lucide-react';
import {
  getPortfolioItems,
  GWITC_CONTACT,
  PortfolioCategory,
  PortfolioItem,
} from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SEOHead } from '../components/SEOHead';
import { SocialLinks } from '../components/SocialLinks';

export function PortfolioPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<PortfolioCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const portfolioFilters: { id: PortfolioCategory; label: string }[] = [
    { id: 'all', label: t('Tudo (@gwitc.angola)', 'All (@gwitc.angola)') },
    { id: 'cerimonias', label: t('Cerimónias', 'Ceremonies') },
    { id: 'pratica', label: t('Treinamento Prático', 'Practical Training') },
    { id: 'corporativo', label: t('Corporativo', 'Corporate') },
    { id: 'academia', label: t('Vida Académica', 'Academic Life') },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const items = getPortfolioItems(lang);
  const visibleItems =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  return (
    <div className="pt-32 pb-20">
      <SEOHead
        title={t(
          'Portfólio @gwitc.angola | Cerimónias & Treinamento – GWITC',
          'Portfolio @gwitc.angola | Ceremonies & Training – GWITC'
        )}
        description={t(
          'Galeria institucional e registos da comunidade @gwitc.angola e Facebook GWITC em Angola: entregas de certificados NEBOSH e IOSH, simulados de incêndio, seminários e vida académica.',
          'Institutional gallery from @gwitc.angola and Facebook GWITC in Angola: NEBOSH and IOSH award ceremonies, live fire drills, seminars, and academic life.'
        )}
        path="/portfolio"
        schemaType="CollectionPage"
      />

      {/* Header */}
      <section className="bg-[#eef3ec] border-b border-[#dcd8cb] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
              {t(
                `Galeria Institucional · ${GWITC_CONTACT.instagramHandle} & Facebook`,
                `Institutional Gallery · ${GWITC_CONTACT.instagramHandle} & Facebook`
              )}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#14532d] leading-[1.12] text-balance">
              {t(
                'Momentos de formação, certificações e comunidade',
                'Training highlights, certifications, and community'
              )}
            </h1>
            <p className="text-base text-[#4a5a50] leading-relaxed">
              {t(
                'Destaques das nossas turmas, entregas de diplomas e simulados práticos partilhados com formandos, famílias e empresas nos canais oficiais da GWITC em Angola.',
                'Highlights from our cohorts, diploma ceremonies, and hands-on safety drills shared with learners, families, and corporate partners across GWITC Angola social channels.'
              )}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={GWITC_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14532d] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#114425] transition-all duration-200 whitespace-nowrap"
              >
                <span>Instagram {GWITC_CONTACT.instagramHandle}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={GWITC_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#14201a] bg-white border border-[#dcd8cb] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#faf8f2] transition-all duration-200 whitespace-nowrap"
              >
                <span>Facebook GWITC</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <SocialLinks variant="card" />
          </div>
        </div>
      </section>

      {/* Filter & Bento Gallery */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#eef3ec] border border-[#dcd8cb] rounded-xl shadow-sm w-fit mb-10">
            {portfolioFilters.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#14532d] text-white shadow-md'
                      : 'text-[#14201a] hover:bg-white hover:shadow-sm hover:-translate-y-0.5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <Reveal
                key={item.id}
                delayMs={idx * 50}
                className={idx === 0 && filter === 'all' ? 'lg:col-span-2' : ''}
              >
                {item.image ? (
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group w-full h-full text-left bg-white border border-[#dcd8cb] rounded-2xl overflow-hidden flex flex-col shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_16px_38px_-10px_rgba(20,83,45,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532d]"
                  >
                    <div
                      className={`overflow-hidden bg-[#eef3ec] w-full ${
                        idx === 0 && filter === 'all' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4a5a50]">
                          <span className="font-semibold text-[#7a5410]">
                            {item.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                        </div>
                        <h2 className="font-display text-xl font-bold text-[#14201a] group-hover:text-[#14532d] transition-colors">
                          {item.title}
                        </h2>
                        <p className="text-sm text-[#4a5a50] leading-relaxed">{item.caption}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532d] pt-1">
                        <span>{t('Ampliar registo', 'Expand photo')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="h-full bg-[#14532d] text-white border border-[#14532d] rounded-2xl p-7 flex flex-col justify-between space-y-5 shadow-[0_10px_30px_-8px_rgba(20,83,45,0.3)]">
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-[#e0b04b]">
                        {item.categoryLabel} · {item.location}
                      </div>
                      <h2 className="font-display text-2xl font-bold text-white">{item.title}</h2>
                      <p className="text-sm text-[#e8ede9] leading-relaxed">{item.caption}</p>
                    </div>
                    {item.highlightStat && (
                      <div className="pt-4 border-t border-white/15 font-mono text-xs font-semibold text-[#e0b04b]">
                        {item.highlightStat}
                      </div>
                    )}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#dcd8cb]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label={t('Fechar pré-visualização', 'Close preview')}
              className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-black/75 text-white shadow-md hover:shadow-lg hover:scale-105 hover:bg-black flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {lightboxItem.image && (
              <div className="aspect-[16/10] bg-[#14201a]">
                <SafeImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4a5a50]">
                <span className="font-semibold text-[#7a5410]">{lightboxItem.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{lightboxItem.date}</span>
                <span aria-hidden="true">·</span>
                <span>{lightboxItem.location}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#14201a]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#4a5a50] leading-relaxed">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
