import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getCollectionClasses, getCollectionCourses } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function CoursesAndClassesSection() {
  const { lang, t } = useLanguage();
  const courses = getCollectionCourses(lang);
  const classes = getCollectionClasses(lang);

  return (
    <section
      id="cursos-e-turmas"
      className="py-16 lg:py-22 bg-[#f5f6f3] border-b border-[#dcd8cb]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: COLLECTION OF / Our Courses */}
        <div className="space-y-10">
          <Reveal>
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#7a5410]">
                {t('COLECÇÃO GWITC', 'COLLECTION OF')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14201a] tracking-tight">
                {t('Os Nossos Cursos', 'Our Courses')}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 50}>
                <article className="h-full bg-white rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-[0_8px_28px_-8px_rgba(20,32,26,0.12)] hover:shadow-[0_18px_40px_-10px_rgba(20,83,45,0.18)] border border-[#dcd8cb]/80 transition-all duration-300">
                  <div className="w-full space-y-5">
                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#eef3ec]">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-2.5 px-2">
                      <h3 className="font-display text-xl font-bold text-[#14532d]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4a5a50] leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="pt-6 pb-1">
                    <Link
                      to={item.ctaHref}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#14532d] shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#114425] transition-all duration-200"
                    >
                      <span>{t('Contactar-nos', 'Contact Us')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Part 2: CAMBRIDGE & ACADEMY / Our Classes */}
        <div className="space-y-10">
          <Reveal>
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#7a5410]">
                {t('ENSINO CAMBRIDGE & TURMAS', 'AGAPE ACADEMY & COHORTS')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14201a] tracking-tight">
                {t('As Nossas Turmas', 'Our Classes')}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {classes.map((cls, idx) => (
              <Reveal key={cls.id} delayMs={idx * 60}>
                <article className="h-full bg-white rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-[0_8px_28px_-8px_rgba(20,32,26,0.12)] hover:shadow-[0_18px_40px_-10px_rgba(20,83,45,0.18)] border border-[#dcd8cb]/80 transition-all duration-300">
                  <div className="w-full space-y-5">
                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#eef3ec]">
                      <SafeImage
                        src={cls.image}
                        alt={cls.title}
                        className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="space-y-2.5 px-2">
                      <h3 className="font-display text-xl font-bold text-[#14532d]">
                        {cls.title}
                      </h3>
                      <p className="text-sm text-[#4a5a50] leading-relaxed">{cls.description}</p>
                    </div>
                  </div>

                  <div className="pt-6 pb-1">
                    <Link
                      to={cls.ctaHref}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold text-[#14201a] bg-[#e0b04b] shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#d4a33d] transition-all duration-200"
                    >
                      <span>{t('Contactar-nos', 'Contact Us')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
