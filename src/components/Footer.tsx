import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, ArrowUpRight } from 'lucide-react';
import { getAcademicCalendar, GWITC_CONTACT } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { CambridgeLogo } from './CambridgeLogo';
import { SocialLinks } from './SocialLinks';

interface CalendarMonth {
  labelPt: string;
  labelEn: string;
  year: number;
  startOffset: number; // 0 = Mon, 6 = Sun
  days: number;
  highlights: Record<number, { pt: string; en: string }>;
}

const CALENDAR_MONTHS: CalendarMonth[] = [
  {
    labelPt: 'Dezembro',
    labelEn: 'December',
    year: 2026,
    startOffset: 1,
    days: 31,
    highlights: {
      4: {
        pt: 'Encerramento III Trimestre AGAPE',
        en: 'AGAPE Term III Closing',
      },
      8: {
        pt: 'Cerimónia de Certificados NEBOSH & IOSH',
        en: 'NEBOSH & IOSH Certificate Awards',
      },
      15: {
        pt: 'Matrículas Antecipadas 2027',
        en: '2027 Early Admissions Open',
      },
    },
  },
  {
    labelPt: 'Janeiro',
    labelEn: 'January',
    year: 2027,
    startOffset: 4,
    days: 31,
    highlights: {
      11: {
        pt: 'Avaliação Diagnóstica & Admissões',
        en: 'Placement Assessment & Admissions',
      },
      18: {
        pt: 'Início Turma Intensiva IOSH & OSHA',
        en: 'IOSH & OSHA Intensive Cohort Starts',
      },
      25: {
        pt: 'Orientação Académica Cambridge',
        en: 'Cambridge Academic Orientation',
      },
    },
  },
  {
    labelPt: 'Fevereiro',
    labelEn: 'February',
    year: 2027,
    startOffset: 0,
    days: 28,
    highlights: {
      2: {
        pt: 'Abertura Oficial I Trimestre Letivo',
        en: 'Term I Official Academic Opening',
      },
      9: {
        pt: 'Ciclo NEBOSH IGC · Módulo IG1',
        en: 'NEBOSH IGC Cycle · Unit IG1',
      },
      23: {
        pt: 'Workshop Segurança Offshore & PTW',
        en: 'Offshore Safety & PTW Workshop',
      },
    },
  },
];

const WEEKDAYS_PT = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const WEEKDAYS_EN = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function Footer() {
  const { lang, t } = useLanguage();
  const [monthIdx, setMonthIdx] = useState(0);
  const currentMonth = CALENDAR_MONTHS[monthIdx];
  const [selectedDay, setSelectedDay] = useState<number>(8);

  const calendarEntries = getAcademicCalendar(lang);
  const monthLabel = lang === 'en' ? currentMonth.labelEn : currentMonth.labelPt;
  const weekdays = lang === 'en' ? WEEKDAYS_EN : WEEKDAYS_PT;
  const highlightObj = currentMonth.highlights[selectedDay];
  const highlightNote = highlightObj ? (lang === 'en' ? highlightObj.en : highlightObj.pt) : null;

  const handleMonthSwitch = (dir: -1 | 1) => {
    const nextIdx = (monthIdx + dir + CALENDAR_MONTHS.length) % CALENDAR_MONTHS.length;
    setMonthIdx(nextIdx);
    const firstHighlighted = Number(Object.keys(CALENDAR_MONTHS[nextIdx].highlights)[0] ?? 1);
    setSelectedDay(firstHighlighted);
  };

  return (
    <footer className="bg-[#14201a] text-[#e8ede9] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Institutional Brand & Story */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-11 w-11" />
              <div>
                <h2 className="font-display text-lg font-bold text-white leading-tight">
                  Green Ward International
                </h2>
                <p className="text-xs text-[#b9c4bc]">
                  AGAPE Christian Academy · {t('Centro Cambridge', 'Cambridge Centre')}{' '}
                  <a
                    href={GWITC_CONTACT.cambridgeVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-mono font-semibold text-[#e0b04b] hover:text-white transition-colors"
                    title={t(
                      'Verificar afiliação oficial na Cambridge Assessment International Education',
                      'Verify official affiliation on Cambridge Assessment International Education'
                    )}
                  >
                    AO005
                  </a>
                </p>
              </div>
            </div>

            <p className="text-sm text-[#b9c4bc] leading-relaxed">
              {t(
                'A GWITC tem vindo a fornecer Formação Profissional para empresas e estudantes auto-patrocinados em Angola desde 2011, trabalhando em conjunto com o Green World Group e com aprovação do MIREMPET.',
                'GWITC has been delivering Professional Training for companies and self-sponsored learners in Angola since 2011, working alongside Green World Group with MIREMPET approval.'
              )}
            </p>

            <div className="pt-2 space-y-1.5 text-xs text-[#b9c4bc]">
              <p className="font-semibold text-white">
                {t('Sede · Luanda (Kilamba)', 'Headquarters · Luanda (Kilamba)')}
              </p>
              <p>{lang === 'en' ? GWITC_CONTACT.addressEn : GWITC_CONTACT.address}</p>
              <p>{lang === 'en' ? GWITC_CONTACT.hoursEn : GWITC_CONTACT.hours}</p>
            </div>

            <div className="pt-2">
              <CambridgeLogo />
            </div>
          </div>

          {/* Navigation, Campuses & SEO */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-3">
                {t('Navegação & SEO', 'Navigation & SEO')}
              </h3>
              <ul className="space-y-2 text-sm text-[#b9c4bc]">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    {t('Início', 'Home')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/sistema-de-aprendizagem"
                    className="hover:text-white transition-colors"
                  >
                    {t('Sobre Nós & Sistema de Aprendizagem', 'About Us & Learning System')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/treinamento-profissional"
                    className="hover:text-white transition-colors"
                  >
                    {t('Treinamentos Profissionais', 'Professional Training')}
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-white transition-colors">
                    {t('Portfólio (@gwitc.angola)', 'Portfolio (@gwitc.angola)')}
                  </Link>
                </li>
                <li>
                  <Link to="/inscrever-se" className="hover:text-white transition-colors">
                    {t('Inscrever-se (Matrículas)', 'Enroll Now (Admissions)')}
                  </Link>
                </li>
                <li>
                  <Link to="/contacto" className="hover:text-white transition-colors">
                    {t('Contacto & Mapa', 'Contact & Map')}
                  </Link>
                </li>
                <li>
                  <Link to="/sitemap" className="hover:text-white transition-colors">
                    {t('Mapa do Site (HTML)', 'Sitemap (HTML)')}
                  </Link>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Sitemap XML (SEO)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-[#b9c4bc] space-y-1">
              <p className="font-semibold text-white">
                {t('Campus Regionais', 'Regional Campuses')}
              </p>
              <p>Luanda · Huambo · Lubango · Benguela</p>
              <p className="font-mono tabular-nums pt-1">+244 914 522 274 · info@gwitc.co.ao</p>
            </div>
          </div>

          {/* Academic Calendar Block */}
          <div className="lg:col-span-5 bg-[#1b2b23] border border-white/10 rounded-xl p-5 shadow-lg">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-[#e0b04b]" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-white">
                  {t('Calendário Académico 2026 / 2027', 'Academic Calendar 2026 / 2027')}
                </h3>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMonthSwitch(-1)}
                  aria-label={t('Mês anterior', 'Previous month')}
                  className="p-1.5 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-white/10 text-[#b9c4bc] hover:text-white transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-mono font-medium text-white min-w-[108px] text-center">
                  {monthLabel} {currentMonth.year}
                </span>
                <button
                  type="button"
                  onClick={() => handleMonthSwitch(1)}
                  aria-label={t('Próximo mês', 'Next month')}
                  className="p-1.5 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-white/10 text-[#b9c4bc] hover:text-white transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
              {/* Interactive Monthly Grid */}
              <div>
                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-mono text-[#b9c4bc] mb-1.5">
                  {weekdays.map((day, idx) => (
                    <span key={idx}>{day}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono tabular-nums">
                  {Array.from({ length: currentMonth.startOffset }).map((_, i) => (
                    <span key={`empty-${i}`} className="h-7" />
                  ))}
                  {Array.from({ length: currentMonth.days }).map((_, i) => {
                    const dayNum = i + 1;
                    const isEvent = Boolean(currentMonth.highlights[dayNum]);
                    const isSelected = selectedDay === dayNum;

                    return (
                      <button
                        key={dayNum}
                        type="button"
                        onClick={() => setSelectedDay(dayNum)}
                        className={`h-7 w-full rounded-md transition-all duration-150 cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#e0b04b] text-[#14201a] font-bold shadow-sm'
                            : isEvent
                              ? 'bg-[#14532d] text-white font-semibold hover:bg-[#1a6839] shadow-sm'
                              : 'text-[#e8ede9]/80 hover:bg-white/10'
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-xs text-[#e0b04b] min-h-[32px]">
                  {highlightNote
                    ? `${selectedDay} ${monthLabel}: ${highlightNote}`
                    : lang === 'en'
                      ? `${monthLabel} ${selectedDay} · Regular office hours & classes`
                      : `${selectedDay} de ${monthLabel} · Atendimento e aulas regulares`}
                </p>
              </div>

              {/* Trimester & Exam Milestones */}
              <div className="space-y-2.5 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-4">
                {calendarEntries.map((entry) => (
                  <div key={entry.period} className="text-xs">
                    <div className="flex items-center justify-between gap-2 text-[#e0b04b] font-mono tabular-nums font-medium">
                      <span>{entry.period}</span>
                      <span>{entry.dates}</span>
                    </div>
                    <p className="text-[#e8ede9] mt-0.5 leading-snug">{entry.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#b9c4bc]">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} GWITC – Green Ward International Training &amp;
            Consultancy. {t('Todos os direitos reservados.', 'All rights reserved.')}{' '}
            <span className="mx-1 text-white/30" aria-hidden="true">
              ·
            </span>{' '}
            Copyright{' '}
            <a
              href="https://kemetiz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#e0b04b] hover:text-white underline transition-colors"
            >
              KemetizLab
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <SocialLinks variant="footer" />
            <Link to="/inscrever-se" className="hover:text-white transition-colors font-medium">
              {t('Inscrever-se', 'Enroll Now')}
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contacto" className="hover:text-white transition-colors">
              {t('Admissões & Empresas', 'Admissions & Corporate')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
