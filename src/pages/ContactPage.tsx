import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Navigation } from 'lucide-react';
import { getCampuses, GWITC_CONTACT } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { ContactForm } from '../components/ContactForm';
import { CampusMap } from '../components/CampusMap';
import { SEOHead } from '../components/SEOHead';
import { SocialLinks } from '../components/SocialLinks';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const campuses = getCampuses(lang);
  const [searchParams, setSearchParams] = useSearchParams();
  const campusParam = searchParams.get('campus');

  const [selectedCampusId, setSelectedCampusId] = useState<string>(() => {
    if (campusParam && ['luanda', 'huambo', 'lubango', 'benguela'].includes(campusParam)) {
      return campusParam;
    }
    return 'luanda';
  });

  const [focusKey, setFocusKey] = useState(0);

  useEffect(() => {
    if (campusParam && ['luanda', 'huambo', 'lubango', 'benguela'].includes(campusParam)) {
      setSelectedCampusId(campusParam);
      setFocusKey((k) => k + 1);
      const mapEl = document.getElementById('campus-map');
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [campusParam]);

  const focusCampusOnMap = (campusId: string) => {
    setSelectedCampusId(campusId);
    setFocusKey((k) => k + 1);
    setSearchParams({ campus: campusId }, { replace: true });
    document.getElementById('campus-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="pt-32 pb-20">
      <SEOHead
        title={t(
          'Contacto & Mapa do Campus | GWITC Angola (Kilamba, Luanda)',
          'Contact & Campus Map | GWITC Angola (Kilamba, Luanda)'
        )}
        description={t(
          'Contacte a GWITC em Angola: telefones oficiais, e-mails de admissões e formação profissional, formulário seguro e mapa interactivo do campus junto ao Xyami Kilamba.',
          'Contact GWITC in Angola: official phone numbers, admissions and training emails, validated contact form, and interactive map of our Xyami Kilamba campus.'
        )}
        path="/contacto"
        schemaType="ContactPage"
      />

      {/* Header */}
      <section className="bg-[#eef3ec] border-b border-[#dcd8cb] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
            {t('Atendimento & Localização', 'Contact & Campus Location')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#14532d] leading-[1.12] text-balance">
            {t(
              'Entre em contacto com a nossa equipa em Angola',
              'Get in touch with our team in Angola'
            )}
          </h1>
          <p className="text-base text-[#4a5a50] leading-relaxed">
            {t('Para matrículas na Escola AGAPE (Centro Cambridge ', 'For admissions at AGAPE School (Cambridge Centre ')}
            <a
              href={GWITC_CONTACT.cambridgeVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-bold text-[#14532d] underline"
              title={t(
                'Verificar afiliação oficial na Cambridge International',
                'Verify official affiliation on Cambridge International'
              )}
            >
              AO005
            </a>
            {t(
              '), inscrições em cursos NEBOSH/IOSH/OSHA ou propostas corporativas para empresas.',
              '), NEBOSH/IOSH/OSHA course registrations, or corporate training proposals.'
            )}
          </p>
        </div>
      </section>

      {/* Direct Info + Secure Form */}
      <section id="formulario" className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-5">
            <div className="bg-[#4b6a82] text-white rounded-2xl p-7 sm:p-9 space-y-7 shadow-[0_12px_32px_-8px_rgba(20,32,26,0.25)]">
              <div className="space-y-2.5">
                <h2 className="font-display text-3xl font-bold text-white">
                  {t('Canais Oficiais', 'Official Channels')}
                </h2>
                <p className="text-sm text-white/90 leading-relaxed">
                  {t(
                    'Não espere mais, garanta uma formação de excelência para a sua carreira ou para o futuro académico da sua família.',
                    'Do not wait—secure accredited professional training for your career or world-class international schooling for your family.'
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

              <div className="pt-4 border-t border-white/20 space-y-2.5">
                <p className="text-xs font-semibold text-white">
                  {t('Redes Sociais Oficiais', 'Official Social Media')}
                </p>
                <SocialLinks variant="card" />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* Interactive Google Map of the Address */}
      <section id="campus" className="py-12 bg-[#eef3ec] border-y border-[#dcd8cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
                {t('Localização · Kilamba, Luanda', 'Location · Kilamba, Luanda')}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#14201a]">
                {t(
                  'Mapa do Campus Sede (Green-Ward International School / GWITC)',
                  'Headquarters Campus Map (Green-Ward International School / GWITC)'
                )}
              </h2>
              <p className="text-sm text-[#4a5a50]">
                {lang === 'en' ? GWITC_CONTACT.addressEn : GWITC_CONTACT.address}
              </p>
            </div>
          </Reveal>

          <CampusMap
            selectedCampusId={selectedCampusId}
            focusKey={focusKey}
            onSelectCampus={setSelectedCampusId}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
            {campuses.map((campus) => {
              const isSelected = campus.id === selectedCampusId;
              return (
                <div
                  key={campus.id}
                  className={`bg-white rounded-xl p-5 flex flex-col justify-between space-y-4 transition-all duration-300 ${
                    isSelected
                      ? 'border-2 border-[#14532d] ring-2 ring-[#14532d]/15 shadow-[0_14px_34px_-8px_rgba(20,83,45,0.2)]'
                      : 'border border-[#dcd8cb] shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_14px_34px_-8px_rgba(20,83,45,0.18)]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[#14532d]">{campus.badge}</div>
                    <h3 className="font-display text-lg font-bold text-[#14201a]">{campus.city}</h3>
                    <p className="text-xs text-[#4a5a50] leading-relaxed">{campus.address}</p>
                    <p className="text-xs font-mono tabular-nums text-[#14201a] pt-1">
                      {campus.phone}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#eef3ec] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => focusCampusOnMap(campus.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#14532d] text-white shadow-sm'
                          : 'bg-[#eef3ec] text-[#14532d] hover:bg-[#14532d] hover:text-white hover:shadow-sm hover:-translate-y-0.5'
                      }`}
                      title={t('Centrar este campus no mapa', 'Center this campus on the map')}
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('Ver no mapa', 'Locate on map')}</span>
                    </button>

                    <a
                      href={campus.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(
                        `Abrir direções para ${campus.city} no Google Maps`,
                        `Open directions to ${campus.city} on Google Maps`
                      )}
                      title={t('Abrir no Google Maps', 'Open in Google Maps')}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dcd8cb] bg-[#faf8f2] text-[#14532d] shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-[#eef3ec] transition-all duration-200"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
