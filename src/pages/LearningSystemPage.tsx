import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Globe,
  Monitor,
  Award,
} from 'lucide-react';
import { getLearningTracks, GWITC_CONTACT, GWITC_IMAGES } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SEOHead } from '../components/SEOHead';

const TRACK_ICONS = {
  'cambridge-pathway': BookOpen,
  'ingles-todos-niveis': Globe,
  'informatica-competencias': Monitor,
  'admissao-flexivel': Award,
} as const;

export function LearningSystemPage() {
  const { lang, t } = useLanguage();
  const { hash } = useLocation();
  const tracks = getLearningTracks(lang);
  const [activeTrackId, setActiveTrackId] = useState(tracks[0].id);

  useEffect(() => {
    if (hash === '#disciplinas') {
      setActiveTrackId('ingles-todos-niveis');
    } else if (hash === '#matriculas') {
      setActiveTrackId('admissao-flexivel');
    } else if (hash === '#empresa' || hash === '#agape-school') {
      setActiveTrackId('cambridge-pathway');
    }
  }, [hash]);

  const selectedTrack = tracks.find((tr) => tr.id === activeTrackId) ?? tracks[0];

  return (
    <div className="pt-32 pb-20">
      <SEOHead
        title={t(
          'Sobre Nós & Sistema de Aprendizagem | GWITC Angola & Escola AGAPE',
          'About Us & Learning System | GWITC Angola & AGAPE School'
        )}
        description={t(
          'Conheça a Green-Ward International School (AGAPE · Centro Cambridge AO005), disciplinas e sistema de aprendizagem com Inglês, Informática e formação empresarial.',
          'Explore Green-Ward International School (AGAPE · Cambridge Centre AO005), curriculum subjects, and our learning system with English, IT, and corporate training.'
        )}
        path="/sistema-de-aprendizagem"
        schemaType="WebPage"
      />

      {/* Header Banner */}
      <section id="agape-school" className="bg-[#eef3ec] border-b border-[#dcd8cb] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410] flex flex-wrap items-center gap-1.5">
              <span>
                {t(
                  'Sobre Nós · Sistema de Aprendizagem · Centro Cambridge',
                  'About Us · Learning System · Cambridge Centre'
                )}
              </span>
              <a
                href={GWITC_CONTACT.cambridgeVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t(
                  'Verificar afiliação oficial no directório da Cambridge International',
                  'Verify official affiliation in the Cambridge International directory'
                )}
                className="inline-flex items-center gap-1 font-mono font-bold text-[#14532d] underline"
              >
                <span>AO005</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#14532d] leading-[1.12] text-balance">
              {t(
                'Ensino estruturado para fluência global e rigor técnico',
                'Structured education for global fluency and technical excellence'
              )}
            </h1>
            <p className="text-base text-[#4a5a50] leading-relaxed">
              {t(
                'A Green-Ward International School (AGAPE Christian Academy) é uma instituição certificada pela Cambridge International Education no Reino Unido, combinando turmas reduzidas até 15 alunos, laboratórios de inglês e informática e acompanhamento trimestral.',
                'Green-Ward International School (AGAPE Christian Academy) is certified by Cambridge International Education (UK), combining small cohorts of up to 15 students, English and IT laboratories, and transparent termly reporting.'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/inscrever-se"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14532d] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#114425] transition-all duration-200"
              >
                <span>{t('Inscrever-se Agora', 'Enroll Now')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/treinamento-profissional"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#14201a] bg-white border border-[#dcd8cb] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#faf8f2] transition-all duration-200"
              >
                <span>{t('Ver formação profissional', 'View professional training')}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#dcd8cb] bg-white shadow-[0_14px_34px_-8px_rgba(20,32,26,0.18)]">
              <SafeImage
                src={GWITC_IMAGES.learningLab}
                alt={t(
                  'Alunos no laboratório de aprendizagem bilíngue e digital da GWITC em Luanda',
                  'Students in GWITC bilingual and digital learning laboratory in Luanda'
                )}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Learning System Explorer */}
      <section id="disciplinas" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
                {t('Estrutura Pedagógica & Disciplinas', 'Curriculum & Learning Pillars')}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#14201a] mt-2">
                {t(
                  'Explore os quatro pilares do nosso sistema de ensino',
                  'Explore the four pillars of our learning system'
                )}
              </h2>
            </div>
          </Reveal>

          {/* Segmented Interactive Controls */}
          <div
            role="tablist"
            aria-label={t('Pilares do sistema de aprendizagem', 'Learning system pillars')}
            className="flex flex-wrap gap-2 p-1.5 bg-[#eef3ec] border border-[#dcd8cb] rounded-xl shadow-sm mb-8"
          >
            {tracks.map((track) => {
              const active = track.id === selectedTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#14532d] text-white shadow-md'
                      : 'text-[#14201a] hover:bg-white hover:shadow-sm hover:-translate-y-0.5'
                  }`}
                >
                  {track.code}. {track.title.split('(')[0].trim()}
                </button>
              );
            })}
          </div>

          {/* Active Track Detail Stage */}
          <div
            id="matriculas"
            className="bg-white border border-[#dcd8cb] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-[0_8px_28px_-8px_rgba(20,32,26,0.14)]"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#4a5a50]">
                <span className="font-mono font-semibold text-[#14532d]">{selectedTrack.code}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedTrack.audience}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#14201a]">
                {selectedTrack.title}
              </h3>
              <p className="text-sm font-semibold text-[#7a5410]">{selectedTrack.subtitle}</p>
              <p className="text-base text-[#4a5a50] leading-relaxed">{selectedTrack.description}</p>
            </div>

            <div className="lg:col-span-5 space-y-6 bg-[#faf8f2] border border-[#dcd8cb] rounded-xl p-6 shadow-sm">
              <div>
                <h4 className="font-display text-base font-bold text-[#14201a] mb-3">
                  {t('Componentes & Metodologia', 'Components & Methodology')}
                </h4>
                <ul className="space-y-2.5 text-sm text-[#4a5a50]">
                  {selectedTrack.pillars.map((pillar) => (
                    <li key={pillar} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#14532d] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#dcd8cb]">
                <h4 className="font-display text-base font-bold text-[#14201a] mb-2.5">
                  {t('Resultados Esperados', 'Expected Outcomes')}
                </h4>
                <ul className="space-y-2 text-sm text-[#4a5a50]">
                  {selectedTrack.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2">
                      <span className="text-[#7a5410] font-bold" aria-hidden="true">
                        —
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Institutional Company Overview (#empresa) */}
          <div
            id="empresa"
            className="mt-12 bg-[#eef3ec] border border-[#dcd8cb] rounded-2xl p-7 sm:p-9 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] space-y-3"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
              {t('Empresa & Parcerias Internacionais', 'Company & International Partnerships')}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14201a]">
              {t(
                'GWITC Angola · Green World Group & Aprovação MIREMPET',
                'GWITC Angola · Green World Group & MIREMPET Approved'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#4a5a50] leading-relaxed max-w-4xl">
              {t(
                'Em operação em Angola desde 2011, a GWITC associa o rigor académico da AGAPE Christian Academy à qualificação técnica profissional de nível mundial em Segurança Ocupacional, Petróleo & Gás e Gestão Corporativa.',
                'Operating in Angola since 2011, GWITC unites the academic rigour of AGAPE Christian Academy with world-class technical and vocational certifications across Occupational Safety, Oil & Gas, and Corporate Management.'
              )}
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {tracks.map((track, idx) => {
              const Icon = TRACK_ICONS[track.id as keyof typeof TRACK_ICONS] ?? BookOpen;
              return (
                <Reveal key={track.id} delayMs={idx * 60}>
                  <div className="h-full bg-white border border-[#dcd8cb] rounded-xl p-6 space-y-3 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_14px_34px_-8px_rgba(20,83,45,0.18)] transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#7a5410]">
                        {t(`Módulo ${track.code}`, `Module ${track.code}`)}
                      </span>
                      <Icon className="h-5 w-5 text-[#14532d]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#14201a]">{track.title}</h3>
                    <p className="text-sm text-[#4a5a50] leading-relaxed">{track.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
