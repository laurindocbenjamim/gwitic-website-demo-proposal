import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Clock,
  Check,
} from 'lucide-react';
import { getPortfolioItems, GWITC_CONTACT } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { ContactForm } from '../components/ContactForm';
import { SEOHead } from '../components/SEOHead';
import { SocialLinks } from '../components/SocialLinks';
import { WelcomeShowcase } from '../components/WelcomeShowcase';
import { DiscoverExploreSection } from '../components/DiscoverExploreSection';
import { CoursesAndClassesSection } from '../components/CoursesAndClassesSection';
import { NewsAndEventsSection } from '../components/NewsAndEventsSection';

export function HomePage() {
  const { lang, t } = useLanguage();
  const featuredGallery = getPortfolioItems(lang).slice(0, 3);

  const admissionSteps = [
    {
      step: '01',
      title: t('Pedir informações', 'Submit inquiry'),
      text: t(
        'Preencha a ficha de inscrição ou visite o campus mais próximo em Luanda, Huambo, Lubango ou Benguela.',
        'Complete our online enrollment form or visit our nearest campus in Luanda, Huambo, Lubango, or Benguela.'
      ),
    },
    {
      step: '02',
      title: t('Avaliação do aluno', 'Placement assessment'),
      text: t(
        'Teste de nivelamento diagnóstico e conversa de orientação com a direcção pedagógica.',
        'Diagnostic placement evaluation and orientation meeting with our academic leadership.'
      ),
    },
    {
      step: '03',
      title: t('Documentos e propinas', 'Documents & tuition'),
      text: t(
        'Entrega documental e escolha entre pagamento integral ou plano fraccionado em prestações.',
        'Document submission and selection of full payment or flexible instalment plans.'
      ),
    },
    {
      step: '04',
      title: t('Início das aulas', 'Start of classes'),
      text: t(
        'Integração imediata no calendário académico trimestral ou na próxima turma intensiva HSE.',
        'Immediate onboarding into the termly academic calendar or next intensive HSE cohort.'
      ),
    },
  ];

  return (
    <div>
      <SEOHead
        title={t(
          'GWITC Angola – Escola Internacional Cambridge & Formação Profissional',
          'GWITC Angola – Cambridge International School & Professional Training'
        )}
        description={t(
          'Educação internacional Cambridge (Centro AO005 · AGAPE) e formação profissional certificada (NEBOSH, IOSH, OSHA, MIREMPET) em Luanda, Huambo, Lubango e Benguela.',
          'Cambridge international education (Centre AO005 · AGAPE) and accredited professional training (NEBOSH, IOSH, OSHA, MIREMPET) in Luanda, Huambo, Lubango, and Benguela.'
        )}
        path="/"
        schemaType="EducationalOrganization"
      />

      {/* Full-bleed Animated Video-Style Welcome Showcase */}
      <WelcomeShowcase />

      {/* Full-width 4-Column Institutional Proof Bar */}
      <section className="bg-[#14532d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
            <div>
              <a
                href={GWITC_CONTACT.cambridgeVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t(
                  'Verificar afiliação da instituição no directório oficial da Cambridge International',
                  'Verify institutional affiliation in the official Cambridge International directory'
                )}
                className="group inline-flex items-center gap-2 font-display text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#e0b04b] hover:text-white transition-colors"
              >
                <span>AO005</span>
                <ExternalLink
                  className="h-4 w-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
              <div className="text-sm text-[#e8ede9] mt-1">
                {t(
                  'Centro Cambridge (verificar afiliação oficial)',
                  'Cambridge Centre (verify official status)'
                )}
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#e0b04b]">
                4
              </div>
              <div className="text-sm text-[#e8ede9] mt-1">
                {t(
                  'Províncias: Luanda, Huambo, Lubango, Benguela',
                  'Provinces: Luanda, Huambo, Lubango, Benguela'
                )}
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#e0b04b]">
                2011
              </div>
              <div className="text-sm text-[#e8ede9] mt-1">
                {t('A formar profissionais em Angola', 'Training professionals in Angola')}
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#e0b04b]">
                5%
              </div>
              <div className="text-sm text-[#e8ede9] mt-1">
                {t(
                  'Desconto corporativo a cada 3 formandos',
                  'Corporate discount per 3 sponsored trainees'
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESCOBRIR E EXPLORAR Section */}
      <DiscoverExploreSection />

      {/* COLLECTION OF · Our Courses & Our Classes Section */}
      <CoursesAndClassesSection />

      {/* Notícias! & Autonomous Eventos Slideshow Sections */}
      <NewsAndEventsSection />

      {/* 4-Step Admission */}
      <section className="py-16 lg:py-20 bg-[#eef3ec] border-y border-[#dcd8cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
                  {t('Admissões', 'Admissions')}
                </p>
                <h2 className="font-display text-3xl font-bold text-[#14201a] mt-2">
                  {t('Matrícula em 4 passos', '4-Step Enrollment Process')}
                </h2>
              </div>
              <Link
                to="/inscrever-se"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#14532d] rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap w-fit"
              >
                <span>{t('Iniciar inscrição', 'Start enrollment')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 60}>
                <div className="h-full bg-white border border-[#dcd8cb] rounded-xl p-6 space-y-2.5 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_14px_34px_-8px_rgba(20,83,45,0.18)] transition-all duration-300">
                  <div className="font-display text-3xl font-bold font-mono tabular-nums text-[#14532d]">
                    {item.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14201a]">{item.title}</h3>
                  <p className="text-sm text-[#4a5a50] leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview (@gwitc.angola) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#dcd8cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
                  {t(
                    `Comunidade ${GWITC_CONTACT.instagramHandle} & Facebook`,
                    `Community ${GWITC_CONTACT.instagramHandle} & Facebook`
                  )}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14201a] mt-2">
                  {t(
                    'Registos de formação e cerimónias',
                    'Training highlights and award ceremonies'
                  )}
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#14532d] bg-white border border-[#dcd8cb] rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                <span>{t('Ver portfólio completo', 'View full portfolio')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGallery.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <Link
                  to="/portfolio"
                  className="group block h-full bg-white border border-[#dcd8cb] rounded-xl overflow-hidden shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_16px_36px_-8px_rgba(20,83,45,0.2)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#eef3ec]">
                    {item.image && (
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs text-[#4a5a50] flex items-center gap-2">
                      <span>{item.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.categoryLabel}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#14201a] group-hover:text-[#14532d] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Landing Page Direct Contact & Validated Form Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-5">
              <div className="bg-[#4b6a82] text-white rounded-2xl p-7 sm:p-9 space-y-7 shadow-[0_12px_32px_-8px_rgba(20,32,26,0.25)]">
                <div className="space-y-3">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                    {t('Entre em Contacto', 'Get in Touch')}
                  </h2>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {t(
                      'Não espere mais: invista numa formação profissional certificada ou garanta uma educação internacional de qualidade para o seu educando. A sua evolução é a nossa prioridade.',
                      'Do not wait: invest in certified professional training or secure a high-quality international education for your child. Your growth is our priority.'
                    )}
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-[#e0b04b] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-3 min-w-0 flex-1">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e0b04b] mb-1">
                          {t('Institucional & Admissões', 'Institutional & Admissions')}
                        </div>
                        <div className="space-y-1">
                          {GWITC_CONTACT.emails.slice(0, 2).map((email) => (
                            <div key={email}>
                              <a
                                href={`mailto:${email}`}
                                className="text-white hover:text-[#e0b04b] transition-colors break-all"
                              >
                                {email}
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e0b04b] mb-1">
                          {t('Escola AGAPE · Centro AO005', 'AGAPE School · Centre AO005')}
                        </div>
                        <div className="space-y-1">
                          {GWITC_CONTACT.emails.slice(2, 4).map((email) => (
                            <div key={email}>
                              <a
                                href={`mailto:${email}`}
                                className="text-white hover:text-[#e0b04b] transition-colors break-all"
                              >
                                {email}
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e0b04b] mb-1">
                          {t('Green World Group · Parcerias', 'Green World Group · Partners')}
                        </div>
                        <div>
                          <a
                            href={`mailto:${GWITC_CONTACT.emails[4]}`}
                            className="text-white hover:text-[#e0b04b] transition-colors break-all"
                          >
                            {GWITC_CONTACT.emails[4]}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-2 border-t border-white/15">
                    <Phone className="h-5 w-5 text-[#e0b04b] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e0b04b] mb-2">
                        {t('Linhas Directas · Angola', 'Direct Phone Lines · Angola')}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 font-mono tabular-nums text-xs sm:text-[13px]">
                        {GWITC_CONTACT.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="whitespace-nowrap text-white/95 hover:text-[#e0b04b] transition-colors w-fit"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-2 border-t border-white/15">
                    <MapPin className="h-5 w-5 text-[#e0b04b] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-white/95 leading-relaxed">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e0b04b] mb-0.5">
                        {t('Localização', 'Location')}
                      </div>
                      {lang === 'en' ? GWITC_CONTACT.addressEn : GWITC_CONTACT.address}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-[#e0b04b] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-white/95">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#e0b04b] mb-0.5">
                        {t('Horário de Atendimento', 'Office Hours')}
                      </div>
                      {lang === 'en' ? GWITC_CONTACT.hoursEn : GWITC_CONTACT.hours}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SocialLinks variant="card" />
                    <Link
                      to="/contacto"
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-xs font-semibold text-[#14201a] bg-[#e0b04b] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {t('Ver mapa do campus →', 'View campus map →')}
                    </Link>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-white/90">
                    <Check className="h-4 w-4 text-[#e0b04b]" aria-hidden="true" />
                    <span>
                      {t(
                        'Atendimento presencial & corporativo',
                        'In-person & corporate assistance'
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
