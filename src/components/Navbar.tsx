import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  Phone,
  Mail,
  Globe,
} from 'lucide-react';
import { getTrainingNavItems } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { SocialLinks } from './SocialLinks';

type AboutSubGroup = 'agape' | 'empresa';

export function Navbar() {
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLanguage();
  const trainingItems = getTrainingNavItems(lang);

  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeAboutGroup, setActiveAboutGroup] = useState<AboutSubGroup>('agape');
  const [trainingOpen, setTrainingOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const aboutDropdownRef = useRef<HTMLDivElement | null>(null);
  const trainingDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setAboutOpen(false);
    setTrainingOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(target)) {
        setAboutOpen(false);
      }
      if (trainingDropdownRef.current && !trainingDropdownRef.current.contains(target)) {
        setTrainingOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAboutOpen(false);
        setTrainingOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const transparentOnDarkHero = !scrolled && pathname === '/';

  const linkClass = (active: boolean) => {
    if (transparentOnDarkHero) {
      return `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] ${
        active
          ? 'text-[#e0b04b] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#e0b04b]'
          : 'text-white hover:text-[#e0b04b]'
      }`;
    }
    return `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532d] ${
      active
        ? 'text-[#14532d] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#14532d]'
        : 'text-[#14201a] hover:text-[#14532d]'
    }`;
  };

  const agapeSubLinks = [
    {
      label: t('Sistema de Aprendizagem', 'Learning System'),
      to: '/sistema-de-aprendizagem',
    },
    {
      label: t('Disciplinas / Áreas', 'Subjects & Curriculum'),
      to: '/sistema-de-aprendizagem#disciplinas',
    },
    {
      label: t('Matrículas & Pagamentos', 'Admissions & Tuition'),
      to: '/sistema-de-aprendizagem#matriculas',
    },
  ];

  const companySubLinks = [
    {
      label: t('Sobre a GWITC & Green World Group', 'About GWITC & Green World Group'),
      to: '/sistema-de-aprendizagem#empresa',
    },
    {
      label: t('Nossos Campus em Angola', 'Our Campuses in Angola'),
      to: '/contacto#campus',
    },
    {
      label: t('Ficha de Inscrição Online', 'Online Enrollment Form'),
      to: '/inscrever-se',
    },
  ];

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`xl:hidden fixed inset-0 bg-black/25 z-30 transition-opacity duration-300 ease-out ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <div className="fixed top-0 inset-x-0 z-40 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
        {/* Small Contact & Social Top Bar (collapses smoothly when scrolled) */}
        <div
          className={`pointer-events-auto bg-[#14532d] text-white text-xs sm:text-[13px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-16 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 font-mono tabular-nums text-xs">
              <a
                href="tel:+244914522274"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#e0b04b] transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+244 914 522 274</span>
              </a>
              <span className="hidden sm:inline text-white/40" aria-hidden="true">
                ·
              </span>
              <a
                href="mailto:info@gwitc.co.ao"
                className="hidden sm:inline-flex items-center gap-1.5 text-white hover:text-[#e0b04b] transition-colors whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>info@gwitc.co.ao</span>
              </a>
              <span className="hidden md:inline text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="hidden md:inline font-sans font-medium tracking-wide text-white/90 truncate">
                Luanda · Huambo · Lubango · Benguela
              </span>
            </div>

            <div className="flex items-center gap-3">
              <SocialLinks variant="topbar" />
            </div>
          </div>
        </div>

        {/* Main Navigation Bar (Transparent at top -> turns white when scrolled) */}
        <header
          className={`pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md border-b border-[#dcd8cb] py-2.5 shadow-md'
              : 'bg-transparent border-b border-transparent py-3.5 shadow-none'
          }`}
        >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Single-line Brand */}
          <Link
            to="/"
            className={`inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 ${
              transparentOnDarkHero
                ? 'text-white focus-visible:outline-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]'
                : 'text-[#14201a] focus-visible:outline-[#14532d]'
            }`}
          >
            <BrandLogo
              className={
                scrolled
                  ? 'h-8 w-8 sm:h-9 sm:w-9 shrink-0 transition-all duration-300'
                  : 'h-9 w-9 sm:h-10 sm:w-10 shrink-0 transition-all duration-300'
              }
            />
            <span
              className={`font-display text-sm sm:text-lg font-bold tracking-tight truncate max-w-[165px] sm:max-w-none transition-colors duration-200 ${
                transparentOnDarkHero ? 'text-white' : 'text-[#14201a]'
              }`}
            >
              Green Ward International
            </span>
          </Link>

          {/* Zone 2: Main Navigation Links & Routes (Desktop xl+) */}
          <nav
            aria-label={t('Navegação principal', 'Main navigation')}
            className="hidden xl:flex items-center gap-6"
          >
            <Link to="/" className={linkClass(pathname === '/')}>
              {t('Início', 'Home')}
            </Link>

            {/* Sobre Nós Dropdown (AGAPE School + Empresa) */}
            <div
              ref={aboutDropdownRef}
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                aria-expanded={aboutOpen}
                aria-haspopup="menu"
                onClick={() => setAboutOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  transparentOnDarkHero
                    ? 'focus-visible:outline-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] text-white hover:text-[#e0b04b]'
                    : `focus-visible:outline-[#14532d] ${
                        pathname === '/sistema-de-aprendizagem'
                          ? 'text-[#14532d] font-semibold'
                          : 'text-[#14201a] hover:text-[#14532d]'
                      }`
                }`}
              >
                <span>{t('Sobre Nós', 'About Us')}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    aboutOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                role="menu"
                className={`absolute left-0 top-full pt-2 w-[460px] transition-all duration-200 origin-top ${
                  aboutOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="bg-white border border-[#dcd8cb] rounded-xl shadow-xl overflow-hidden grid grid-cols-12">
                  {/* Left Sub-category Selector (AGAPE SCHOOL / EMPRESA) */}
                  <div className="col-span-5 bg-[#14532d] text-white p-2 space-y-1">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveAboutGroup('agape')}
                      onClick={() => setActiveAboutGroup('agape')}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
                        activeAboutGroup === 'agape'
                          ? 'bg-white/15 text-[#e0b04b]'
                          : 'text-white/90 hover:bg-white/10'
                      }`}
                    >
                      <span>AGAPE School</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveAboutGroup('empresa')}
                      onClick={() => setActiveAboutGroup('empresa')}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
                        activeAboutGroup === 'empresa'
                          ? 'bg-white/15 text-[#e0b04b]'
                          : 'text-white/90 hover:bg-white/10'
                      }`}
                    >
                      <span>{t('Empresa', 'Company')}</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Right Active Sub-links */}
                  <div className="col-span-7 p-2.5 space-y-1 bg-white">
                    {(activeAboutGroup === 'agape' ? agapeSubLinks : companySubLinks).map(
                      (sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          role="menuitem"
                          onClick={() => setAboutOpen(false)}
                          className="block px-3 py-2.5 rounded-lg text-xs font-semibold text-[#14201a] hover:bg-[#eef3ec] hover:text-[#14532d] transition-colors"
                        >
                          {sub.label}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Treinamentos Dropdown */}
            <div
              ref={trainingDropdownRef}
              className="relative"
              onMouseEnter={() => setTrainingOpen(true)}
              onMouseLeave={() => setTrainingOpen(false)}
            >
              <button
                type="button"
                aria-expanded={trainingOpen}
                aria-haspopup="menu"
                onClick={() => setTrainingOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  transparentOnDarkHero
                    ? 'focus-visible:outline-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] text-white hover:text-[#e0b04b]'
                    : `focus-visible:outline-[#14532d] ${
                        pathname === '/treinamento-profissional'
                          ? 'text-[#14532d] font-semibold'
                          : 'text-[#14201a] hover:text-[#14532d]'
                      }`
                }`}
              >
                <span>{t('Treinamentos', 'Training')}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    trainingOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                role="menu"
                className={`absolute left-0 top-full pt-2 w-80 transition-all duration-200 origin-top ${
                  trainingOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="bg-white border border-[#dcd8cb] rounded-xl shadow-xl p-2">
                  <div className="divide-y divide-[#eef3ec]">
                    {trainingItems.map((item) => (
                      <Link
                        key={item.id}
                        to={item.href}
                        role="menuitem"
                        onClick={() => setTrainingOpen(false)}
                        className="block px-3 py-2.5 rounded-lg hover:bg-[#eef3ec] transition-colors"
                      >
                        <div className="text-sm font-semibold text-[#14201a]">{item.label}</div>
                        <div className="text-xs text-[#4a5a50] mt-0.5 line-clamp-2">
                          {item.summary}
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-1 pt-2 border-t border-[#dcd8cb]">
                    <Link
                      to="/treinamento-profissional"
                      role="menuitem"
                      onClick={() => setTrainingOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-[#14532d] hover:bg-[#eef3ec] transition-colors"
                    >
                      <span>{t('Ver todos os cursos', 'View all courses')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/portfolio" className={linkClass(pathname === '/portfolio')}>
              {t('Portfólio', 'Portfolio')}
            </Link>

            <Link to="/contacto" className={linkClass(pathname === '/contacto')}>
              {t('Contacto', 'Contact')}
            </Link>
          </nav>

          {/* Zone 3: Language Switcher (PT/EN) + Primary Enrollment Action + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* PT / EN Language Shift Control */}
            <div
              role="group"
              aria-label={t('Mudar idioma', 'Switch language')}
              className={`inline-flex items-center p-0.5 rounded-lg shadow-xs border transition-colors ${
                transparentOnDarkHero
                  ? 'bg-white/20 backdrop-blur-md border-white/35'
                  : 'bg-[#eef3ec] border-[#dcd8cb]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-mono font-bold rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  lang === 'pt'
                    ? 'bg-[#14532d] text-white shadow-sm'
                    : transparentOnDarkHero
                      ? 'text-white hover:bg-white/20'
                      : 'text-[#14201a] hover:bg-white'
                }`}
                title="Português"
              >
                <Globe className="h-3 w-3 opacity-80" aria-hidden="true" />
                <span>PT</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-mono font-bold rounded-md transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#14532d] text-white shadow-sm'
                    : transparentOnDarkHero
                      ? 'text-white hover:bg-white/20'
                      : 'text-[#14201a] hover:bg-white'
                }`}
                title="English"
              >
                <span>EN</span>
              </button>
            </div>

            <Link
              to="/inscrever-se"
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                transparentOnDarkHero
                  ? 'text-white bg-[#14532d]/75 backdrop-blur-md border border-white/40 hover:bg-[#14532d] focus-visible:outline-white'
                  : 'text-white bg-[#14532d] hover:bg-[#114425] focus-visible:outline-[#14532d]'
              }`}
            >
              {t('Inscrever-se', 'Enroll Now')}
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`xl:hidden inline-flex items-center justify-center h-10 w-10 sm:h-11 sm:w-11 rounded-lg border shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${
                transparentOnDarkHero
                  ? 'border-white/35 bg-white/20 backdrop-blur-md text-white hover:bg-white/30'
                  : 'border-[#dcd8cb] bg-white text-[#14201a] hover:bg-[#eef3ec]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          </div>
        </header>

        {/* Mobile & Tablet Right-Aligned Sharp Drawer (no border-radius, smooth slide/fade) */}
        <div
          aria-hidden={!mobileOpen}
          className={`xl:hidden relative z-40 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex justify-end pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'visible' : 'invisible'
          }`}
        >
          <div
            className={`mt-2 w-[min(84vw,320px)] rounded-none border border-[#dcd8cb] bg-[#faf8f2] px-4 py-4 space-y-2 shadow-2xl max-h-[calc(100vh-120px)] overflow-y-auto origin-top-right transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              mobileOpen
                ? 'opacity-100 translate-y-0 translate-x-0 scale-100 pointer-events-auto'
                : 'opacity-0 -translate-y-2 translate-x-3 scale-[0.98] pointer-events-none'
            }`}
          >
            <Link
              to="/"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center min-h-[42px] px-3 rounded-none text-sm font-medium text-[#14201a] hover:bg-[#eef3ec] transition-colors"
            >
              {t('Início', 'Home')}
            </Link>

            <div className="px-3 py-2.5 bg-white border border-[#dcd8cb] rounded-none shadow-sm space-y-1">
              <div className="text-xs font-semibold text-[#14532d]">
                {t('Sobre Nós · AGAPE & Empresa', 'About Us · AGAPE & Company')}
              </div>
              <div className="pl-2 space-y-0.5 border-t border-[#eef3ec] pt-1.5">
                {[...agapeSubLinks, ...companySubLinks.slice(0, 2)].map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    tabIndex={mobileOpen ? 0 : -1}
                    className="flex items-center min-h-[36px] text-xs font-medium text-[#4a5a50] hover:text-[#14532d] transition-colors"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="px-3 py-2.5 bg-white border border-[#dcd8cb] rounded-none shadow-sm space-y-1">
              <Link
                to="/treinamento-profissional"
                tabIndex={mobileOpen ? 0 : -1}
                className="flex items-center justify-between min-h-[38px] text-xs font-semibold text-[#14532d]"
              >
                <span>{t('Treinamentos Profissionais', 'Professional Training')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <div className="pl-2 space-y-0.5 border-t border-[#eef3ec] pt-1.5">
                {trainingItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    className="flex items-center min-h-[36px] text-xs font-medium text-[#4a5a50] hover:text-[#14532d] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/portfolio"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center min-h-[42px] px-3 rounded-none text-sm font-medium text-[#14201a] hover:bg-[#eef3ec] transition-colors"
            >
              {t('Portfólio', 'Portfolio')}
            </Link>
            <Link
              to="/contacto"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center min-h-[42px] px-3 rounded-none text-sm font-medium text-[#14201a] hover:bg-[#eef3ec] transition-colors"
            >
              {t('Contacto', 'Contact')}
            </Link>
            <Link
              to="/inscrever-se"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center justify-center min-h-[44px] px-4 rounded-none text-sm font-semibold text-white bg-[#14532d] shadow-md hover:shadow-lg hover:bg-[#114425] transition-all duration-200"
            >
              {t('Inscrever-se', 'Enroll Now')}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
