import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { EventItem, getEventsItems, getNewsItems, NewsItem } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const DECORATIVE_RIBBON_BARS = [
  { height: 56, offset: 14, color: '#e0b04b' },
  { height: 84, offset: 0, color: '#14532d' },
  { height: 48, offset: 28, color: '#4b6a82' },
  { height: 70, offset: 8, color: '#e0b04b' },
  { height: 92, offset: -6, color: '#2e6f49' },
  { height: 52, offset: 22, color: '#14532d' },
  { height: 68, offset: 10, color: '#4b6a82' },
  { height: 88, offset: -4, color: '#e0b04b' },
  { height: 60, offset: 18, color: '#2e6f49' },
  { height: 76, offset: 4, color: '#14532d' },
  { height: 54, offset: 24, color: '#4b6a82' },
  { height: 82, offset: 2, color: '#e0b04b' },
  { height: 64, offset: 14, color: '#2e6f49' },
  { height: 90, offset: -4, color: '#14532d' },
  { height: 50, offset: 20, color: '#e0b04b' },
  { height: 74, offset: 6, color: '#4b6a82' },
  { height: 62, offset: 16, color: '#14532d' },
  { height: 86, offset: 0, color: '#2e6f49' },
];

export function NewsAndEventsSection() {
  const { lang, t } = useLanguage();
  const newsItems = getNewsItems(lang);
  const eventItems = getEventsItems(lang);

  // News 2-card overlapping slideshow state
  const [newsPairIndex, setNewsPairIndex] = useState(0);
  const [newsPaused, setNewsPaused] = useState(false);
  const [activeNewsModal, setActiveNewsModal] = useState<NewsItem | null>(null);

  // Events continuous smooth water-flow modal state
  const [activeEventModal, setActiveEventModal] = useState<EventItem | null>(null);

  const newsPairCount = Math.ceil(newsItems.length / 2);

  useEffect(() => {
    if (newsPaused || activeNewsModal) return;
    const id = window.setInterval(() => {
      setNewsPairIndex((prev) => (prev + 1) % newsPairCount);
    }, 6500);
    return () => window.clearInterval(id);
  }, [newsPaused, activeNewsModal, newsPairCount]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveNewsModal(null);
        setActiveEventModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleNewsPair = [
    newsItems[(newsPairIndex * 2) % newsItems.length],
    newsItems[(newsPairIndex * 2 + 1) % newsItems.length],
  ];

  // Doubled list for seamless infinite water-flow loop
  const loopedEvents = [...eventItems, ...eventItems];

  return (
    <>
      {/* ── NOTÍCIAS! Overlapping Card Slideshow Section ── */}
      <section
        id="noticias"
        className="py-16 lg:py-22 bg-white border-y border-[#dcd8cb]"
        onMouseEnter={() => setNewsPaused(true)}
        onMouseLeave={() => setNewsPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="text-center space-y-2.5 max-w-2xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#5a9470]">
                {t('Notícias!', 'News!')}
              </h2>
              <p className="font-display italic text-lg sm:text-xl font-semibold text-[#14532d]">
                {t(
                  'Descobre o que a comunidade GWITC & AGAPE anda a fazer',
                  'Discover what the GWITC & AGAPE community is up to'
                )}
              </p>
            </div>
          </Reveal>

          {/* 2-up Overlapping Slideshow Deck */}
          <div className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
              {visibleNewsPair.map((item) => (
                <article
                  key={`${newsPairIndex}-${item.id}`}
                  className="group flex flex-col md:flex-row items-center transition-all duration-500"
                >
                  {/* Photo Frame */}
                  <div className="w-full md:w-[58%] aspect-[16/10] rounded-xl overflow-hidden bg-[#eef3ec] shadow-[0_8px_24px_-6px_rgba(20,32,26,0.14)] shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  {/* Overlapping Floating White Card */}
                  <div className="w-[92%] md:w-[50%] -mt-8 md:mt-0 md:-ml-12 z-10 bg-white border border-[#dcd8cb]/80 rounded-xl p-6 shadow-[0_14px_38px_-10px_rgba(20,32,26,0.18)] group-hover:shadow-[0_18px_42px_-10px_rgba(20,83,45,0.22)] transition-all duration-300 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="text-[11px] font-semibold tracking-wider uppercase text-[#5a9470]">
                        {item.date}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#14532d] leading-snug line-clamp-3">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4a5a50] leading-relaxed line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveNewsModal(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532d] hover:text-[#7a5410] transition-colors w-fit cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('Ler mais', 'Read more')}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Slideshow Controls & Dots */}
            <div className="flex items-center justify-center gap-4 pt-8">
              <button
                type="button"
                onClick={() =>
                  setNewsPairIndex((prev) => (prev - 1 + newsPairCount) % newsPairCount)
                }
                aria-label={t('Notícias anteriores', 'Previous news')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dcd8cb] bg-white text-[#14532d] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: newsPairCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setNewsPairIndex(idx)}
                    aria-label={`${t('Página de notícias', 'News slide')} ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      newsPairIndex === idx
                        ? 'w-7 bg-[#14532d]'
                        : 'w-2.5 bg-[#dcd8cb] hover:bg-[#5a9470]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setNewsPairIndex((prev) => (prev + 1) % newsPairCount)}
                aria-label={t('Próximas notícias', 'Next news')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dcd8cb] bg-white text-[#14532d] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#14532d] shadow-md hover:shadow-xl hover:-translate-y-0.5 hover:bg-[#114425] transition-all duration-200"
            >
              {t('Ver todos', 'View all')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── EVENTOS Staggered Carousel Slideshow Section (Autonomous Auto-Advance) ── */}
      <section
        id="eventos"
        className="py-16 lg:py-22 bg-[#faf8f2] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="text-center space-y-2.5 max-w-2xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#5a9470]">
                {t('Eventos', 'Events')}
              </h2>
              <p className="font-display italic text-lg sm:text-xl font-semibold text-[#14532d]">
                {t(
                  'Junta-te a nós! Entra no espírito GWITC',
                  'Join us! Get into the GWITC spirit'
                )}
              </p>
            </div>
          </Reveal>

          {/* Continuous Smooth Water-Flow Events Stream */}
          <div className="relative">
            {/* Subtle Multi-Color Vertical Ribbon Backdrop */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center justify-between gap-3 absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 opacity-30 pointer-events-none select-none"
            >
              {DECORATIVE_RIBBON_BARS.map((bar, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full"
                  style={{
                    height: `${bar.height}px`,
                    transform: `translateY(${bar.offset}px)`,
                    backgroundColor: bar.color,
                  }}
                />
              ))}
            </div>

            {/* Smooth Edge Fade Overlays + Continuous Gliding Track */}
            <div className="relative z-10 overflow-hidden py-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#faf8f2] to-transparent z-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#faf8f2] to-transparent z-20"
              />

              <div className="events-water-track items-start">
                {loopedEvents.map((ev, idx) => (
                  <article
                    key={`${ev.id}-loop-${idx}`}
                    className={`group w-[265px] sm:w-[290px] lg:w-[300px] shrink-0 mr-6 bg-white border border-[#dcd8cb] rounded-xl overflow-hidden shadow-[0_10px_30px_-8px_rgba(20,32,26,0.16)] hover:shadow-[0_18px_40px_-10px_rgba(20,83,45,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col ${
                      idx % 2 === 1 ? 'mt-6' : 'mt-0'
                    }`}
                  >
                    {/* Photo with Diagonal Bottom Clip + Straddling Date Badge */}
                    <div className="relative">
                      <div className="aspect-[4/3] overflow-hidden bg-[#eef3ec]">
                        <SafeImage
                          src={ev.image}
                          alt={ev.title}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      </div>
                      <svg
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="block w-full h-4 -mt-4 relative z-10 text-white"
                      >
                        <polygon points="0,10 100,0 100,10" fill="currentColor" />
                      </svg>

                      <div className="relative z-20 -mt-5 flex justify-center">
                        <span
                          className={`px-3.5 py-1.5 rounded-md font-mono text-xs font-bold tracking-wide shadow-md ${
                            ev.badgeTone === 'green'
                              ? 'bg-[#14532d] text-white'
                              : 'bg-[#e0b04b] text-[#14201a]'
                          }`}
                        >
                          {ev.dateBadge}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 pt-4 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold tracking-wider uppercase text-[#5a9470]">
                          {ev.timeLabel}
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#14532d] leading-snug">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-[#4a5a50] line-clamp-1">{ev.location}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveEventModal(ev)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532d] hover:text-[#7a5410] transition-colors w-fit cursor-pointer"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('Ler mais', 'Read more')}</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/contacto#campus"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#14532d] shadow-md hover:shadow-xl hover:-translate-y-0.5 hover:bg-[#114425] transition-all duration-200"
            >
              {t('Ver todos', 'View all')}
            </Link>
          </div>
        </div>
      </section>

      {/* News Detail Modal */}
      {activeNewsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeNewsModal.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveNewsModal(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#dcd8cb]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveNewsModal(null)}
              aria-label={t('Fechar notícia', 'Close news')}
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-black/75 text-white shadow-md hover:bg-black flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[16/9] bg-[#eef3ec]">
              <SafeImage
                src={activeNewsModal.image}
                alt={activeNewsModal.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a9470] font-semibold">
                <span>{activeNewsModal.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeNewsModal.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeNewsModal.location}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#14532d]">
                {activeNewsModal.title}
              </h3>
              <p className="text-sm text-[#4a5a50] leading-relaxed">
                {activeNewsModal.fullText}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#14532d] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span>{t('Ver portfólio completo', 'View full portfolio')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/inscrever-se"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#14201a] bg-[#e0b04b] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span>{t('Inscrever-se', 'Enroll now')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Detail Modal */}
      {activeEventModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEventModal.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveEventModal(null)}
        >
          <div
            className="relative max-w-xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#dcd8cb]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveEventModal(null)}
              aria-label={t('Fechar evento', 'Close event')}
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-black/75 text-white shadow-md hover:bg-black flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[16/9] bg-[#eef3ec]">
              <SafeImage
                src={activeEventModal.image}
                alt={activeEventModal.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#4a5a50]">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-mono font-bold ${
                    activeEventModal.badgeTone === 'green'
                      ? 'bg-[#14532d] text-white'
                      : 'bg-[#e0b04b] text-[#14201a]'
                  }`}
                >
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  {activeEventModal.dateBadge}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#5a9470]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeEventModal.timeLabel}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#14532d]" aria-hidden="true" />
                  {activeEventModal.location}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#14532d]">
                {activeEventModal.title}
              </h3>
              <p className="text-sm text-[#4a5a50] leading-relaxed">
                {activeEventModal.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/inscrever-se"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#14532d] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span>{t('Reservar participação', 'Register participation')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contacto#campus"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#14532d] bg-[#eef3ec] border border-[#dcd8cb] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span>{t('Ver mapa do local', 'View venue map')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
