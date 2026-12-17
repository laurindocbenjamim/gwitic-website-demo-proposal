import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Shield, Building2 } from 'lucide-react';
import { CourseCategory, getTrainingCourses, GWITC_IMAGES } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SEOHead } from '../components/SEOHead';

export function ProfessionalTrainingPage() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('categoria') as CourseCategory) || 'all';

  const filterTabs: { id: CourseCategory; label: string }[] = [
    { id: 'all', label: t('Todos os Programas', 'All Programmes') },
    { id: 'nebosh', label: t('NEBOSH & Auditoria', 'NEBOSH & Auditing') },
    { id: 'iosh-osha', label: 'IOSH & OSHA' },
    {
      id: 'industrial',
      label: t('Segurança Industrial & Offshore', 'Industrial & Offshore Safety'),
    },
    { id: 'skills', label: t('Inglês & Informática', 'English & IT Skills') },
  ];

  const [category, setCategory] = useState<CourseCategory>(
    filterTabs.some((tab) => tab.id === initialCat) ? initialCat : 'all'
  );

  useEffect(() => {
    const paramCat = searchParams.get('categoria') as CourseCategory | null;
    if (
      paramCat &&
      ['all', 'nebosh', 'iosh-osha', 'industrial', 'skills'].includes(paramCat)
    ) {
      setCategory(paramCat);
    } else if (!paramCat) {
      setCategory('all');
    }
  }, [searchParams]);

  const handleFilterChange = (next: CourseCategory) => {
    setCategory(next);
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: next });
    }
  };

  const courses = getTrainingCourses(lang);
  const visibleCourses =
    category === 'all' ? courses : courses.filter((c) => c.category === category);

  return (
    <div className="pt-32 pb-20">
      <SEOHead
        title={t(
          'Treinamento Profissional | NEBOSH, IOSH, OSHA & HSE – GWITC Angola',
          'Professional Training | NEBOSH, IOSH, OSHA & HSE – GWITC Angola'
        )}
        description={t(
          'Catálogo de formação profissional da GWITC em parceria com Green World Group e aprovação MIREMPET: NEBOSH IGC, IOSH Managing Safely, OSHA, IRCA e Segurança Offshore.',
          'GWITC accredited professional training catalogue with Green World Group and MIREMPET approval: NEBOSH IGC, IOSH Managing Safely, OSHA, IRCA, and Offshore Safety.'
        )}
        path="/treinamento-profissional"
        schemaType="Course"
      />

      {/* Hero Banner */}
      <section className="bg-[#eef3ec] border-b border-[#dcd8cb] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
              {t(
                'Treinamento Profissional · Green World Group · MIREMPET',
                'Professional Training · Green World Group · MIREMPET'
              )}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#14532d] leading-[1.12] text-balance">
              {t(
                'Certificações internacionais de Segurança, Petróleo e Gestão',
                'International certifications in Safety, Oil & Gas, and Management'
              )}
            </h1>
            <p className="text-base text-[#4a5a50] leading-relaxed">
              {t(
                'Desde 2011 em Angola, preparamos candidatos auto-patrocinados e equipas corporativas com cursos acreditados NEBOSH, IOSH, OSHA, IRCA e módulos práticos aprovados pelo MIREMPET.',
                'Operating in Angola since 2011, we prepare self-sponsored professionals and corporate teams through accredited NEBOSH, IOSH, OSHA, IRCA, and MIREMPET-approved practical training.'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#14201a] font-medium pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-[#14532d]" aria-hidden="true" />
                <span>
                  {t(
                    'Certificação Internacional Reconhecida',
                    'Internationally Recognised Certification'
                  )}
                </span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{t('Pagamento Integral ou Prestações', 'Full or Instalment Payment')}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#dcd8cb] bg-white shadow-[0_14px_34px_-8px_rgba(20,32,26,0.18)]">
              <SafeImage
                src={GWITC_IMAGES.hseTraining}
                alt={t(
                  'Formação prática de segurança industrial NEBOSH e IOSH na GWITC Angola',
                  'Hands-on NEBOSH and IOSH industrial safety training at GWITC Angola'
                )}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Course Catalog */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#14201a]">
                {t('Catálogo de Formação', 'Training Catalogue')}
              </h2>
              <p className="text-sm text-[#4a5a50] mt-1">
                {t(
                  'Seleccione uma área para filtrar os cursos disponíveis nos nossos 4 campus.',
                  'Select a category to filter courses available across our 4 campuses.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#eef3ec] border border-[#dcd8cb] rounded-xl shadow-sm">
              {filterTabs.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilterChange(tab.id)}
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleCourses.map((course, idx) => (
              <Reveal key={course.id} delayMs={idx * 50}>
                <article className="h-full bg-white border border-[#dcd8cb] rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_14px_34px_-8px_rgba(20,83,45,0.18)] transition-all duration-300">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4a5a50]">
                      <span className="font-semibold text-[#7a5410]">{course.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.accreditation}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#14201a]">
                      {course.title}
                    </h3>

                    <p className="text-sm text-[#4a5a50] leading-relaxed">{course.summary}</p>

                    <ul className="pt-2 space-y-2 text-sm text-[#14201a]">
                      {course.modules.map((mod) => (
                        <li key={mod} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-[#14532d] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#eef3ec] flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-[#4a5a50] flex items-center gap-2">
                      <span className="font-mono tabular-nums font-medium text-[#14201a]">
                        {course.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.modality}</span>
                    </div>
                    <Link
                      to={`/inscrever-se?curso=${encodeURIComponent(course.title)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#14532d] shadow-sm hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#114425] transition-all duration-200 whitespace-nowrap"
                    >
                      <span>{t('Inscrever neste curso', 'Enroll in this course')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Corporate Discount Banner */}
          <Reveal className="mt-14">
            <div className="bg-[#14532d] text-white rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_34px_-8px_rgba(20,83,45,0.35)]">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e0b04b]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t(
                      'Condições para Empresas & Programas In-Company',
                      'Corporate Conditions & In-Company Programmes'
                    )}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {t(
                    'Desconto de 5% por cada três formandos patrocinados',
                    '5% discount for every three sponsored trainees'
                  )}
                </h3>
                <p className="text-sm text-[#e8ede9] leading-relaxed">
                  {t(
                    'Emitimos propostas técnicas e orçamentos em 24 horas para turmas fechadas no seu estaleiro ou nos nossos centros em Luanda, Huambo, Lubango e Benguela.',
                    'We issue technical proposals and quotes within 24 hours for closed company cohorts at your site or our centres in Luanda, Huambo, Lubango, and Benguela.'
                  )}
                </p>
              </div>
              <Link
                to="/inscrever-se"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#14201a] bg-[#e0b04b] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#d4a33d] transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>{t('Inscrever equipa', 'Enroll team')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
