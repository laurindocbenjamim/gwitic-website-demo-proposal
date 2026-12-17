import { useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  Accessibility,
  Bookmark,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import { CampusInfo, getCampuses, GWITC_CONTACT } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { sanitizeSafeUrl } from '../utils/contactSecurity';

const KILAMBA_HQ_CENTER = { lat: -8.9880484, lng: 13.2964581 };
const SAVED_CAMPUSES_KEY = 'gwitc_saved_campuses_v1';

interface CampusMarkerProps {
  campus: CampusInfo;
  isActive: boolean;
  infoOpen: boolean;
  onSelect: () => void;
  onCloseInfo: () => void;
}

function CampusMarker({
  campus,
  isActive,
  infoOpen,
  onSelect,
  onCloseInfo,
}: CampusMarkerProps) {
  const { t } = useLanguage();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const markerTitle =
    campus.id === 'luanda'
      ? 'Green-Ward International School · GWITC (Centro AO005)'
      : `GWITC · ${campus.city}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={campus.coordinates}
        title={markerTitle}
        zIndex={isActive ? 10 : 1}
        onClick={onSelect}
      >
        <Pin
          background={isActive ? '#14532d' : '#355242'}
          borderColor={isActive ? '#e0b04b' : '#14201a'}
          glyphColor={isActive ? '#e0b04b' : '#ffffff'}
          scale={isActive ? 1.3 : 1.0}
        />
      </AdvancedMarker>

      {isActive && infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={270} onCloseClick={onCloseInfo}>
          <div className="p-1 text-[#14201a] space-y-1">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7a5410]">
              {campus.badge}
            </div>
            <p className="font-display text-sm font-bold text-[#14532d] leading-snug">
              {campus.placeTitle}
            </p>
            <p className="text-xs text-[#4a5a50] leading-snug">{campus.address}</p>
            <a
              href={sanitizeSafeUrl(campus.googleMapsUrl, false)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#14532d] underline hover:text-[#0c361d]"
            >
              <span>{t('Ver no Google Maps', 'Open in Google Maps')}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapViewportController({ activeCampus }: { activeCampus: CampusInfo }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(activeCampus.coordinates);
    map.setZoom(activeCampus.zoom);
  }, [map, activeCampus]);

  return null;
}

function getLuandaOpenStatus(lang: 'pt' | 'en') {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Luanda',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(new Date());

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '9');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
    const totalMinutes = hour * 60 + minute;
    const isOpenNow = isWeekday && totalMinutes >= 8 * 60 && totalMinutes < 17 * 60;

    if (isOpenNow) {
      return {
        isOpen: true,
        headline: lang === 'en' ? 'Open now' : 'Aberto agora',
        detail: lang === 'en' ? 'Closes 5:00 pm · Mon–Fri' : 'Fecha às 17:00 · Seg–Sex',
      };
    }

    return {
      isOpen: false,
      headline: lang === 'en' ? 'Closed' : 'Fechado',
      detail:
        lang === 'en' ? 'Opens 8:00 am Mon–Fri' : 'Abre às 08:00 · Seg–Sex',
    };
  } catch {
    return {
      isOpen: true,
      headline: lang === 'en' ? 'Open Mon–Fri' : 'Aberto Seg–Sex',
      detail: '08:00 – 17:00 WAT',
    };
  }
}

export interface CampusMapProps {
  selectedCampusId?: string;
  focusKey?: number;
  onSelectCampus?: (campusId: string) => void;
}

export function CampusMap({ selectedCampusId, focusKey, onSelectCampus }: CampusMapProps) {
  const { lang, t } = useLanguage();
  const campuses = getCampuses(lang);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [internalId, setInternalId] = useState<string>('luanda');
  const activeId = selectedCampusId ?? internalId;
  const activeCampus = campuses.find((c) => c.id === activeId) ?? campuses[0];

  const [infoOpen, setInfoOpen] = useState<boolean>(false);
  const [placeCardOpen, setPlaceCardOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'about'>('overview');
  const [hoursExpanded, setHoursExpanded] = useState<boolean>(false);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number>(0);
  const [mapType, setMapType] = useState<'hybrid' | 'roadmap'>('hybrid');
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_CAMPUSES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter((id) => typeof id === 'string');
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  useEffect(() => {
    if (selectedCampusId) {
      setPlaceCardOpen(true);
      setInfoOpen(true);
      setSelectedPhotoIdx(0);
    }
  }, [selectedCampusId, focusKey]);

  const openStatus = useMemo(() => getLuandaOpenStatus(lang), [lang]);

  const handleSelectCampus = (id: string) => {
    setInternalId(id);
    onSelectCampus?.(id);
    setPlaceCardOpen(true);
    setInfoOpen(true);
    setActiveTab('overview');
    setSelectedPhotoIdx(0);
  };

  const toggleSaveCampus = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_CAMPUSES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(null), 2200);
    } catch {
      setCopiedLabel(null);
    }
  };

  const handleShare = async () => {
    const shareUrl = activeCampus.googleMapsUrl;
    if (navigator.share) {
      try {
        await navigator.share({
          title: activeCampus.placeTitle,
          text: `${activeCampus.placeTitle} — ${activeCampus.address}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    await handleCopy(shareUrl, 'share');
  };

  const isSaved = savedIds.includes(activeCampus.id);
  const heroPhoto =
    activeCampus.photos[selectedPhotoIdx] ?? activeCampus.photos[0] ?? '';

  const nearbyUrl = sanitizeSafeUrl(
    `https://www.google.com/maps/search/schools/@${activeCampus.coordinates.lat},${activeCampus.coordinates.lng},15z`,
    false
  );

  const sendToPhoneWhatsappUrl = sanitizeSafeUrl(
    `${GWITC_CONTACT.whatsappUrl}?text=${encodeURIComponent(
      `${activeCampus.placeTitle} (${activeCampus.plusCode ?? ''})\n${activeCampus.address}\n${activeCampus.googleMapsUrl}`
    )}`,
    false
  );

  const weeklyHours = [
    { day: t('Segunda-feira', 'Monday'), time: '08:00 – 17:00' },
    { day: t('Terça-feira', 'Tuesday'), time: '08:00 – 17:00' },
    { day: t('Quarta-feira', 'Wednesday'), time: '08:00 – 17:00' },
    { day: t('Quinta-feira', 'Thursday'), time: '08:00 – 17:00' },
    { day: t('Sexta-feira', 'Friday'), time: '08:00 – 17:00' },
    { day: t('Sábado', 'Saturday'), time: t('Fechado', 'Closed') },
    { day: t('Domingo', 'Sunday'), time: t('Fechado', 'Closed') },
  ];

  return (
    <div id="campus-map" className="space-y-4">
      {/* Campus Switcher & Map Layer Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-[#dcd8cb] rounded-xl p-3 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.1)]">
        <div className="flex flex-wrap items-center gap-2">
          {campuses.map((campus) => {
            const isSelected = campus.id === activeCampus.id;
            return (
              <button
                key={campus.id}
                type="button"
                onClick={() => handleSelectCampus(campus.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#14532d] text-white shadow-md'
                    : 'bg-[#eef3ec] text-[#14201a] border border-[#dcd8cb] hover:bg-white hover:shadow-sm hover:-translate-y-0.5'
                }`}
              >
                <MapPin
                  className={`h-3.5 w-3.5 ${isSelected ? 'text-[#e0b04b]' : 'text-[#14532d]'}`}
                  aria-hidden="true"
                />
                <span>{campus.city}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMapType((prev) => (prev === 'hybrid' ? 'roadmap' : 'hybrid'))}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#14201a] bg-[#faf8f2] border border-[#dcd8cb] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5 text-[#14532d]" aria-hidden="true" />
            <span>
              {mapType === 'hybrid'
                ? t('Vista: Satélite', 'View: Satellite')
                : t('Vista: Mapa', 'View: Street Map')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectCampus('luanda')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#14532d] bg-[#eef3ec] border border-[#dcd8cb] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Centrar Sede Kilamba', 'Center Kilamba HQ')}</span>
          </button>
        </div>
      </div>

      {/* Interactive Map Canvas + Google Maps Style Place Details Drawer */}
      <div className="relative rounded-2xl overflow-hidden border border-[#dcd8cb] bg-[#eef3ec] shadow-[0_12px_34px_-8px_rgba(20,32,26,0.16)] flex flex-col lg:block">
        {/* Map Surface */}
        <div className="w-full h-[360px] sm:h-[460px] lg:h-[640px] relative">
          {!apiKey ? (
            <div className="w-full h-full bg-[#e3ebe4] flex flex-col items-center justify-center p-6 text-center space-y-3 lg:pl-[400px]">
              <div className="h-14 w-14 rounded-full bg-[#14532d] text-[#e0b04b] flex items-center justify-center shadow-lg">
                <MapPin className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-display text-xl font-bold text-[#14201a]">
                {activeCampus.placeTitle}
              </p>
              <p className="text-xs sm:text-sm text-[#4a5a50] max-w-md">{activeCampus.address}</p>
              {activeCampus.plusCode && (
                <p className="text-xs font-mono text-[#14532d] font-semibold">
                  {activeCampus.plusCode} ({activeCampus.coordinates.lat.toFixed(5)},{' '}
                  {activeCampus.coordinates.lng.toFixed(5)})
                </p>
              )}
              <a
                href={sanitizeSafeUrl(activeCampus.googleMapsUrl, false)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#14532d] rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:bg-[#114425] transition-all duration-200"
              >
                <span>{t('Abrir localização no Google Maps', 'Open location in Google Maps')}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <APIProvider apiKey={apiKey} libraries={['places', 'marker']} language={lang} region="AO">
              <Map
                mapId="DEMO_MAP_ID"
                defaultCenter={KILAMBA_HQ_CENTER}
                defaultZoom={17}
                mapTypeId={mapType}
                gestureHandling="cooperative"
                style={{ width: '100%', height: '100%' }}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              >
                <MapViewportController activeCampus={activeCampus} />
                {campuses.map((campus) => (
                  <CampusMarker
                    key={campus.id}
                    campus={campus}
                    isActive={campus.id === activeCampus.id}
                    infoOpen={infoOpen}
                    onSelect={() => handleSelectCampus(campus.id)}
                    onCloseInfo={() => setInfoOpen(false)}
                  />
                ))}
              </Map>
            </APIProvider>
          )}

          {/* Re-open button if user closed the Google Maps Place card */}
          {!placeCardOpen && (
            <button
              type="button"
              onClick={() => setPlaceCardOpen(true)}
              className="absolute top-3 left-3 z-20 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#14201a] text-xs font-semibold shadow-lg border border-[#dcd8cb] hover:bg-[#eef3ec] transition-all cursor-pointer"
            >
              <MapPin className="h-4 w-4 text-[#14532d]" aria-hidden="true" />
              <span>{activeCampus.placeTitle}</span>
            </button>
          )}
        </div>

        {/* Google Maps Style Place Details Drawer (matches screenshot layout & information) */}
        {placeCardOpen && (
          <aside
            aria-label={activeCampus.placeTitle}
            className="w-full lg:w-[376px] lg:absolute lg:top-3 lg:bottom-3 lg:left-3 z-20 bg-white lg:rounded-2xl border-t lg:border border-[#dcd8cb] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              {/* Top Place Photo + Floating Search/Title Pill */}
              <div className="relative h-48 sm:h-52 bg-[#14201a] overflow-hidden">
                {heroPhoto && (
                  <SafeImage
                    src={heroPhoto}
                    alt={activeCampus.placeTitle}
                    className="w-full h-full object-cover"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/25 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Top Floating Place Bar */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-md rounded-full px-4 py-2 shadow-md border border-black/5">
                  <span className="text-xs sm:text-sm font-medium text-[#14201a] truncate">
                    {activeCampus.placeTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPlaceCardOpen(false)}
                    aria-label={t('Fechar cartão do local', 'Close place panel')}
                    className="h-6 w-6 rounded-full hover:bg-[#eef3ec] text-[#4a5a50] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Place Title & Category */}
              <div className="px-5 pt-4 pb-2 space-y-1">
                <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#14201a] leading-snug">
                  {activeCampus.placeTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#4a5a50]">
                  <span>{activeCampus.category}</span>
                  <span aria-hidden="true">·</span>
                  <Accessibility
                    className="h-3.5 w-3.5 text-[#1a73e8]"
                    aria-label={t('Acesso a cadeiras de rodas', 'Wheelchair accessible')}
                  />
                  <span aria-hidden="true">·</span>
                  <a
                    href={GWITC_CONTACT.cambridgeVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-bold text-[#14532d] hover:underline"
                  >
                    {activeCampus.badge}
                  </a>
                </div>
              </div>

              {/* Tabs: Overview | About */}
              <div className="px-5 border-b border-[#dcd8cb] flex items-center gap-6 text-xs sm:text-sm font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`py-2.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'overview'
                      ? 'border-[#0f766e] text-[#0f766e]'
                      : 'border-transparent text-[#4a5a50] hover:text-[#14201a]'
                  }`}
                >
                  {t('Visão geral', 'Overview')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('about')}
                  className={`py-2.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'about'
                      ? 'border-[#0f766e] text-[#0f766e]'
                      : 'border-transparent text-[#4a5a50] hover:text-[#14201a]'
                  }`}
                >
                  {t('Sobre', 'About')}
                </button>
              </div>

              {activeTab === 'overview' ? (
                <>
                  {/* 5 Quick Action Circular Buttons Row */}
                  <div className="px-4 py-4 border-b border-[#eef3ec] grid grid-cols-5 gap-1 text-center">
                    <a
                      href={sanitizeSafeUrl(activeCampus.directionsUrl, false)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-1.5"
                    >
                      <span className="h-10 w-10 rounded-full bg-[#0f766e] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium text-[#0f766e] leading-tight">
                        {t('Direcções', 'Directions')}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => toggleSaveCampus(activeCampus.id)}
                      className="group flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span
                        className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                          isSaved
                            ? 'bg-[#14532d] text-[#e0b04b] shadow-sm'
                            : 'bg-[#e6f4f1] text-[#0f766e] group-hover:bg-[#d1ece6]'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium text-[#0f766e] leading-tight">
                        {isSaved ? t('Guardado', 'Saved') : t('Guardar', 'Save')}
                      </span>
                    </button>

                    <a
                      href={nearbyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-1.5"
                    >
                      <span className="h-10 w-10 rounded-full bg-[#e6f4f1] text-[#0f766e] flex items-center justify-center group-hover:bg-[#d1ece6] transition-colors">
                        <Compass className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium text-[#0f766e] leading-tight">
                        {t('Perto', 'Nearby')}
                      </span>
                    </a>

                    <a
                      href={sendToPhoneWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-1.5"
                    >
                      <span className="h-10 w-10 rounded-full bg-[#e6f4f1] text-[#0f766e] flex items-center justify-center group-hover:bg-[#d1ece6] transition-colors">
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium text-[#0f766e] leading-tight">
                        {t('Enviar p/ tel.', 'Send to phone')}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleShare()}
                      className="group flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span className="h-10 w-10 rounded-full bg-[#e6f4f1] text-[#0f766e] flex items-center justify-center group-hover:bg-[#d1ece6] transition-colors">
                        {copiedLabel === 'share' ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Share2 className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[11px] font-medium text-[#0f766e] leading-tight">
                        {copiedLabel === 'share' ? t('Copiado', 'Copied') : t('Partilhar', 'Share')}
                      </span>
                    </button>
                  </div>

                  {/* Key Location Rows */}
                  <div className="divide-y divide-[#eef3ec] text-xs sm:text-[13px] text-[#14201a]">
                    <div className="px-5 py-3 flex items-start gap-3.5">
                      <MapPin className="h-4 w-4 text-[#0f766e] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-snug">{activeCampus.address}</span>
                    </div>

                    <div className="px-5 py-3">
                      <button
                        type="button"
                        onClick={() => setHoursExpanded((prev) => !prev)}
                        className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5">
                          <Clock className="h-4 w-4 text-[#0f766e] shrink-0" aria-hidden="true" />
                          <span>
                            <span
                              className={`font-semibold ${
                                openStatus.isOpen ? 'text-[#15803d]' : 'text-[#b91c1c]'
                              }`}
                            >
                              {openStatus.headline}
                            </span>{' '}
                            <span className="text-[#4a5a50]">· {openStatus.detail}</span>
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 text-[#4a5a50] transition-transform ${
                            hoursExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {hoursExpanded && (
                        <div className="mt-2.5 pl-7 space-y-1 text-xs text-[#4a5a50]">
                          {weeklyHours.map((row) => (
                            <div key={row.day} className="flex items-center justify-between">
                              <span>{row.day}</span>
                              <span className="font-mono tabular-nums">{row.time}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="px-5 py-3 flex items-center gap-3.5">
                      <Globe className="h-4 w-4 text-[#0f766e] shrink-0" aria-hidden="true" />
                      <a
                        href={sanitizeSafeUrl(`https://${activeCampus.website}`, false)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#14201a] hover:text-[#0f766e] hover:underline"
                      >
                        {activeCampus.website}
                      </a>
                    </div>

                    <div className="px-5 py-3 flex items-center gap-3.5">
                      <Phone className="h-4 w-4 text-[#0f766e] shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${activeCampus.phone.replace(/\s+/g, '')}`}
                        className="font-mono tabular-nums text-[#14201a] hover:text-[#0f766e] hover:underline"
                      >
                        {activeCampus.phone}
                      </a>
                    </div>

                    {activeCampus.plusCode && (
                      <div className="px-5 py-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3.5">
                          <span
                            className="h-4 w-4 grid grid-cols-2 gap-0.5 text-[#0f766e] shrink-0"
                            aria-hidden="true"
                          >
                            <span className="bg-current rounded-full h-1.5 w-1.5" />
                            <span className="bg-current rounded-full h-1.5 w-1.5" />
                            <span className="bg-current rounded-full h-1.5 w-1.5" />
                            <span className="bg-current rounded-full h-1.5 w-1.5" />
                          </span>
                          <span className="font-mono text-xs sm:text-[13px]">
                            {activeCampus.plusCode}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopy(activeCampus.plusCode ?? '', 'pluscode')}
                          title={t('Copiar Plus Code', 'Copy Plus Code')}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-[#4a5a50] hover:bg-[#eef3ec] hover:text-[#14532d] cursor-pointer"
                        >
                          {copiedLabel === 'pluscode' ? (
                            <Check className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {copiedLabel === 'pluscode'
                              ? t('Copiado', 'Copied')
                              : t('Copiar', 'Copy')}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Photos & Videos Gallery Strip */}
                  <div className="px-5 py-4 border-t border-[#eef3ec] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-sm font-bold text-[#14201a]">
                        {t('Fotos e campus', 'Photos & campus')}
                      </h4>
                      <a
                        href={sanitizeSafeUrl(activeCampus.googleMapsUrl, false)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0f766e] hover:underline"
                      >
                        <span>{t('Ver no Google Maps', 'Open in Google Maps')}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {activeCampus.photos.slice(0, 6).map((imgUrl, idx) => (
                        <button
                          key={`${activeCampus.id}-photo-${idx}`}
                          type="button"
                          onClick={() => setSelectedPhotoIdx(idx)}
                          className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            selectedPhotoIdx === idx
                              ? 'border-[#0f766e] shadow-sm'
                              : 'border-transparent hover:border-[#dcd8cb]'
                          }`}
                        >
                          <SafeImage
                            src={imgUrl}
                            alt={`${activeCampus.placeTitle} ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* About Tab */
                <div className="p-5 space-y-4 text-xs sm:text-[13px] text-[#4a5a50] leading-relaxed">
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#14201a] mb-1">
                      {t('Serviços Académicos & Formação', 'Academic & Training Services')}
                    </h4>
                    <p>{activeCampus.services}</p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-bold text-[#14201a]">
                      {t('Acreditações & Parcerias', 'Accreditations & Partnerships')}
                    </h4>
                    <ul className="space-y-1 text-xs">
                      <li>• Cambridge International Centre AO005 (AGAPE Christian Academy)</li>
                      <li>• MIREMPET Approved Training Provider · Green World Group</li>
                      <li>• NEBOSH IGC · IRCA · IOSH · OSHA · Offshore Safety</li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-bold text-[#14201a]">
                      {t('Acessibilidade & Coordenadas', 'Accessibility & Coordinates')}
                    </h4>
                    <p className="flex items-center gap-2 text-xs">
                      <Accessibility className="h-4 w-4 text-[#1a73e8]" aria-hidden="true" />
                      <span>
                        {t(
                          'Entrada acessível no campus sede.',
                          'Wheelchair-accessible entrance at campus.'
                        )}
                      </span>
                    </p>
                    <p className="font-mono text-xs text-[#14201a]">
                      {activeCampus.coordinates.lat.toFixed(7)}, {activeCampus.coordinates.lng.toFixed(7)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
