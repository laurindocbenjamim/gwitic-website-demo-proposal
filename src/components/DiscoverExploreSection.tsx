import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getDiscoverExploreItems } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function DiscoverExploreSection() {
  const { lang, t } = useLanguage();
  const items = getDiscoverExploreItems(lang);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    if (direction === 'next') {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else {
      if (el.scrollLeft <= 16) {
        el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="descobrir-explorar" className="py-16 lg:py-22 bg-white border-b border-[#dcd8cb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#14532d]">
              {t('DESCOBRIR E EXPLORAR', 'DISCOVER & EXPLORE')}
            </h2>
            <p className="text-xs sm:text-sm text-[#4a5a50] max-w-md">
              {t(
                'Do Pré-Escolar ao Cambridge Advanced e Formação Profissional acreditada.',
                'From Early Years to Cambridge Advanced and accredited professional training.'
              )}
            </p>
          </div>
        </Reveal>

        <div className="relative">
          {/* Horizontal Carousel Track (4+ portrait cards visible across desktop) */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="group snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-[23.5%] flex flex-col focus-visible:outline-2 focus-visible:outline-[#14532d] rounded-lg"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#eef3ec] shadow-[0_8px_24px_-6px_rgba(20,32,26,0.14)]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#14532d] mt-4 group-hover:text-[#7a5410] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4a5a50] leading-relaxed mt-2">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>

          {/* Floating Circular Navigation Control (< >) */}
          <div className="hidden md:flex items-center justify-center gap-1 h-14 px-2.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#dcd8cb] shadow-[0_12px_30px_-6px_rgba(20,32,26,0.28)] absolute right-4 top-[36%] z-20">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label={t('Ver etapa anterior', 'View previous stage')}
              className="h-9 w-9 rounded-full flex items-center justify-center text-[#14532d] hover:bg-[#eef3ec] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label={t('Ver próxima etapa', 'View next stage')}
              className="h-9 w-9 rounded-full flex items-center justify-center text-[#14532d] hover:bg-[#eef3ec] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
