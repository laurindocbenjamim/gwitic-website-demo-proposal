import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink, Play, Plus, X, ArrowRight } from 'lucide-react';
import { GWITC_CONTACT, GWITC_IMAGES } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';

interface VideoCaption {
  start: number;
  end: number;
  line1Pt: string;
  line2Pt: string;
  line1En: string;
  line2En: string;
}

const VIDEO_CAPTIONS: VideoCaption[] = [
  {
    start: 0,
    end: 3.4,
    line1Pt: 'Onde cada estudante encontra segurança para experimentar',
    line2Pt: 'e descobrir horizontes além fronteiras em Angola.',
    line1En: 'Where every learner feels safe to experiment',
    line2En: 'and discover the worlds beyond our home.',
  },
  {
    start: 3.4,
    end: 6.8,
    line1Pt: 'Currículo internacional Cambridge (Centro AO005)',
    line2Pt: 'com turmas reduzidas até 15 alunos e ensino bilíngue.',
    line1En: 'Official Cambridge curriculum (Centre AO005)',
    line2En: 'with small cohorts of up to 15 students and bilingual focus.',
  },
  {
    start: 6.8,
    end: 10.2,
    line1Pt: 'Certificações NEBOSH, IOSH, OSHA e Segurança Offshore',
    line2Pt: 'aprovadas pelo MIREMPET em parceria com o Green World Group.',
    line1En: 'NEBOSH, IOSH, OSHA, and Offshore Safety qualifications',
    line2En: 'approved by MIREMPET alongside Green World Group.',
  },
  {
    start: 10.2,
    end: 13.6,
    line1Pt: 'Desde 2011 a formar líderes e profissionais em 4 províncias:',
    line2Pt: 'Luanda, Huambo, Lubango e Benguela.',
    line1En: 'Empowering graduates and professionals since 2011 across:',
    line2En: 'Luanda, Huambo, Lubango, and Benguela.',
  },
  {
    start: 13.6,
    end: 20,
    line1Pt: 'Treinamento prático de emergência, combate a incêndios',
    line2Pt: 'e auditoria de risco para equipas industriais e corporativas.',
    line1En: 'Hands-on emergency response, fire safety drills,',
    line2En: 'and risk auditing for industrial and corporate teams.',
  },
];

const WELCOME_VIDEO_SRC = '/assets/gwitc-welcome-reel.mp4';

export function WelcomeShowcase() {
  const { lang, t } = useLanguage();
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const [captionIdx, setCaptionIdx] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay fallback handled via muted + playsInline
      });
    }
  }, []);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoModalOpen]);

  const handleVideoTimeUpdate = () => {
    const vid = bgVideoRef.current;
    if (!vid) return;
    const sec = vid.currentTime;
    const matchIdx = VIDEO_CAPTIONS.findIndex((c) => sec >= c.start && sec < c.end);
    if (matchIdx !== -1 && matchIdx !== captionIdx) {
      setCaptionIdx(matchIdx);
    }
  };

  const activeCaption = VIDEO_CAPTIONS[captionIdx] ?? VIDEO_CAPTIONS[0];

  return (
    <section
      aria-label={t('Apresentação institucional GWITC', 'GWITC institutional welcome')}
      className="relative w-full min-h-[660px] h-[94vh] lg:h-[96vh] max-h-[900px] overflow-hidden bg-[#14201a] text-white mt-[32px]"
    >
      {/* Continuous Looping Video Background (GIF-style seamless auto-loop, zero slideshow UI) */}
      <div className="absolute inset-0">
        <video
          ref={bgVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={GWITC_IMAGES.heroCampus}
          onTimeUpdate={handleVideoTimeUpdate}
          className="w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src={WELCOME_VIDEO_SRC} type="video/mp4" />
        </video>

        {/* Measured Contrast Scrim for WCAG AA Readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70"
          aria-hidden="true"
        />
      </div>

      {/* Main Overlay Content (padded below transparent navbar) */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 pt-[78px] sm:pt-[86px] pb-6 sm:pb-8 flex flex-col justify-between">
        {/* Top-Left Floating Institution + Next Event Card (no duplicate logo, semi-transparent white section) */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="relative inline-flex items-stretch rounded-xl overflow-visible shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)]">
            <div className="bg-white/70 backdrop-blur-md text-[#14201a] px-4 py-3 rounded-l-xl flex flex-col justify-center border-r border-white/40">
              <div className="font-display text-sm sm:text-base font-bold text-[#14532d]">
                GWITC · AGAPE
              </div>
              <a
                href={GWITC_CONTACT.cambridgeVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t(
                  'Verificar código AO005 no directório oficial da Cambridge International',
                  'Verify code AO005 in the official Cambridge International directory'
                )}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#14201a] hover:text-[#14532d] underline mt-0.5"
              >
                <span>Cambridge AO005</span>
                <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-[#14532d]/90 backdrop-blur-md text-white pl-4 pr-8 sm:pr-10 py-3 rounded-r-xl flex flex-col justify-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#e0b04b]">
                {t('Próximo Evento', 'Next Event')}
              </span>
              <span className="font-display text-sm sm:text-base font-bold text-white whitespace-nowrap">
                {t('Matrículas & Ciclo HSE 2027', '2027 Admissions & HSE')}
              </span>
              <Link
                to="/inscrever-se"
                className="inline-flex items-center gap-1 text-xs font-semibold text-white/95 hover:text-[#e0b04b] transition-colors mt-0.5 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Ver e inscrever', 'View & enroll')}</span>
              </Link>
            </div>

            <Link
              to="/inscrever-se"
              aria-label={t('Ver calendário e inscrições', 'View calendar & enrollment')}
              className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#e0b04b] text-[#14201a] border-2 border-white shadow-lg hover:scale-105 transition-transform items-center justify-center"
            >
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Center Focal Point: Headline + Subtitle + Dual CTA Buttons */}
        <div className="my-auto py-8 flex flex-col items-center text-center max-w-3xl mx-auto space-y-5">
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] text-balance">
            {t('Somos Um Só Futuro', 'We Are One')}
          </h1>

          <p className="text-base sm:text-xl italic text-white/95 max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            {t(
              'A GWITC e a Escola AGAPE (Centro Cambridge ',
              'GWITC & AGAPE Christian Academy (Cambridge Centre '
            )}
            <a
              href={GWITC_CONTACT.cambridgeVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono not-italic font-bold text-[#e0b04b] underline hover:text-white transition-colors"
              title={t(
                'Verificar afiliação oficial na Cambridge International',
                'Verify official affiliation on Cambridge International'
              )}
            >
              AO005
            </a>
            {t(
              ') promovem o sucesso académico, o rigor HSE aprovado pelo MIREMPET e o bem-estar de cada formando.',
              ') are committed to safeguarding pupils, elevating HSE careers, and promoting excellence.'
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#14532d]/55 hover:bg-[#14532d]/75 backdrop-blur-md border border-white/45 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{t('Ver Vídeo', 'Watch video')}</span>
            </button>

            <Link
              to="/sistema-de-aprendizagem"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/20 hover:bg-white/35 backdrop-blur-md border border-[#e0b04b]/80 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
            >
              <span>{t('Quem Somos', 'Who we are')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom-Left Captioned Subtitles Synced to Looping Video */}
        <div className="flex items-end justify-start">
          <div className="max-w-xl space-y-1">
            <div className="inline-block bg-black/75 backdrop-blur-xs px-3 py-1 rounded text-xs sm:text-base font-medium text-white leading-snug shadow-md">
              {lang === 'en' ? activeCaption.line1En : activeCaption.line1Pt}
            </div>
            <br />
            <div className="inline-block bg-black/75 backdrop-blur-xs px-3 py-1 rounded text-xs sm:text-base font-medium text-white leading-snug shadow-md">
              {lang === 'en' ? activeCaption.line2En : activeCaption.line2Pt}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Video Modal ("Ver Vídeo" / "Watch video") */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Vídeo Institucional GWITC', 'GWITC Institutional Video')}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#14201a] text-white rounded-2xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label={t('Fechar vídeo', 'Close video')}
              className="absolute top-3 right-3 z-20 h-10 w-10 rounded-full bg-black/75 text-white shadow-md hover:bg-black hover:scale-105 transition-all cursor-pointer flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] bg-black">
              <video
                src={WELCOME_VIDEO_SRC}
                controls
                autoPlay
                loop
                playsInline
                poster={GWITC_IMAGES.heroCampus}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-[#1b2b23]">
              <div className="text-xs text-[#b9c4bc]">
                {t(
                  'GWITC & AGAPE Christian Academy · Centro Cambridge AO005 · Angola',
                  'GWITC & AGAPE Christian Academy · Cambridge Centre AO005 · Angola'
                )}
              </div>
              <Link
                to="/inscrever-se"
                onClick={() => setVideoModalOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#14201a] bg-[#e0b04b] rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span>{t('Inscrever-se Agora', 'Enroll Now')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
