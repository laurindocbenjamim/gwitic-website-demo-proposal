import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getCampuses, GWITC_CONTACT } from '../data/gwitcData';
import { Reveal } from '../components/Reveal';
import { SEOHead } from '../components/SEOHead';
import { SocialLinks } from '../components/SocialLinks';
import {
  DESIRED_CLASS_OPTIONS,
  DESIRED_COURSE_OPTIONS,
  EnrollmentPayload,
  sanitizeTextInput,
  validateAndSanitizeEnrollment,
} from '../utils/contactSecurity';

export function EnrollmentPage() {
  const { lang, t } = useLanguage();
  const campuses = getCampuses(lang);
  const [searchParams] = useSearchParams();
  const preselectedCourse = searchParams.get('curso') ?? '';

  const maxBirthDate = (() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 2);
    return d.toISOString().split('T')[0];
  })();

  const [form, setForm] = useState<EnrollmentPayload>({
    firstName: '',
    lastName: '',
    birthDate: '',
    email: '',
    phone: '',
    address: '',
    desiredClass: DESIRED_CLASS_OPTIONS[0].value,
    desiredCourse: DESIRED_COURSE_OPTIONS.some((c) => c.value === preselectedCourse)
      ? preselectedCourse
      : '',
    identityNumber: '',
    website: '',
  });

  useEffect(() => {
    if (preselectedCourse && DESIRED_COURSE_OPTIONS.some((c) => c.value === preselectedCourse)) {
      setForm((prev) => ({
        ...prev,
        desiredCourse: preselectedCourse,
        desiredClass: 'Professional HSE Training Cohort',
      }));
    }
  }, [preselectedCourse]);

  const [errors, setErrors] = useState<Partial<Record<keyof EnrollmentPayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    reference: string;
    applicantName: string;
    birthDate: string;
    desiredClass: string;
    desiredCourse: string;
    maskedIdentity: string;
  } | null>(null);

  const handleChange = (field: keyof EnrollmentPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateAndSanitizeEnrollment(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'GWITC-Enroll-Form',
          'X-App-Lang': lang,
        },
        body: JSON.stringify(validation.sanitized),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reference?: string;
        applicantName?: string;
        birthDate?: string;
        desiredClass?: string;
        desiredCourse?: string;
        maskedIdentity?: string;
        error?: string;
        errors?: Partial<Record<keyof EnrollmentPayload, string>>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.error ??
            t(
              'Não foi possível concluir a inscrição. Tente novamente.',
              'Could not complete enrollment. Please try again.'
            )
        );
        return;
      }

      setSubmitted({
        reference: data.reference ?? 'GWITC-MAT-2026',
        applicantName:
          data.applicantName ??
          `${validation.sanitized.firstName} ${validation.sanitized.lastName}`,
        birthDate: data.birthDate ?? validation.sanitized.birthDate,
        desiredClass: data.desiredClass ?? validation.sanitized.desiredClass,
        desiredCourse: data.desiredCourse ?? validation.sanitized.desiredCourse ?? '',
        maskedIdentity: data.maskedIdentity ?? '••••',
      });
      setErrors({});
    } catch {
      setServerError(
        t(
          'Erro de ligação ao servidor. Verifique a sua internet e tente novamente.',
          'Connection error. Check your internet connection and try again.'
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForNew = () => {
    setSubmitted(null);
    setForm({
      firstName: '',
      lastName: '',
      birthDate: '',
      email: '',
      phone: '',
      address: '',
      desiredClass: DESIRED_CLASS_OPTIONS[0].value,
      desiredCourse: '',
      identityNumber: '',
      website: '',
    });
    setErrors({});
    setServerError(null);
  };

  return (
    <div className="pt-32 pb-20">
      <SEOHead
        title={t(
          'Ficha de Inscrição | Matrículas GWITC & Escola AGAPE (AO005)',
          'Enrollment Application | GWITC Angola & AGAPE School (AO005)'
        )}
        description={t(
          'Submeta a sua inscrição online para a AGAPE Christian Academy (Cambridge AO005) ou cursos profissionais NEBOSH, IOSH, OSHA, Inglês e Informática.',
          'Submit your online enrollment for AGAPE Christian Academy (Cambridge AO005) or NEBOSH, IOSH, OSHA, English, and IT training courses.'
        )}
        path="/inscrever-se"
        schemaType="WebPage"
      />

      {/* Page Header */}
      <section className="bg-[#eef3ec] border-b border-[#dcd8cb] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410] flex flex-wrap items-center gap-1.5">
            <span>{t('Admissões & Matrículas', 'Admissions & Registration')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('Centro Cambridge', 'Cambridge Centre')}</span>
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

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#14532d] leading-[1.12] text-balance max-w-3xl">
            {t(
              'Formulário de Inscrição Académica & Profissional',
              'Academic & Professional Enrollment Form'
            )}
          </h1>

          <p className="text-base text-[#4a5a50] leading-relaxed max-w-2xl">
            {t(
              'Preencha os dados do candidato para matrículas na AGAPE Christian Academy (Cambridge Pathway) ou para inscrição em turmas de formação profissional e corporativa.',
              'Complete the applicant details to apply for AGAPE Christian Academy (Cambridge Pathway) or register for professional and corporate training cohorts.'
            )}
          </p>
        </div>
      </section>

      {/* Main Split Form & Guidance */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Card */}
          <Reveal className="lg:col-span-8">
            {submitted ? (
              <div className="bg-white border border-[#dcd8cb] rounded-2xl p-8 sm:p-10 space-y-6 shadow-[0_8px_28px_-8px_rgba(20,32,26,0.14)]">
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="h-8 w-8 text-[#14532d] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14201a]">
                      {t('Inscrição submetida com sucesso', 'Enrollment submitted successfully')}
                    </h2>
                    <p className="text-sm text-[#4a5a50] leading-relaxed">
                      {t(
                        'Recebemos a ficha de inscrição de',
                        'We have received the registration application for'
                      )}{' '}
                      <strong className="text-[#14201a]">{submitted.applicantName}</strong>.{' '}
                      {t(
                        'A secretaria académica entrará em contacto no horário de expediente para agendar a avaliação diagnóstica e confirmação documental.',
                        'Our admissions office will contact you during business hours to schedule placement assessment and document verification.'
                      )}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#faf8f2] border border-[#dcd8cb] rounded-xl p-5 text-sm">
                  <div>
                    <div className="text-xs text-[#4a5a50]">
                      {t('Referência de Matrícula', 'Registration Reference')}
                    </div>
                    <div className="font-mono font-bold text-[#14532d] mt-0.5">
                      {submitted.reference}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#4a5a50]">
                      {t('Data de Nascimento', 'Date of Birth')}
                    </div>
                    <div className="font-mono font-semibold text-[#14201a] mt-0.5">
                      {submitted.birthDate}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#4a5a50]">
                      {t('BI / Identificação (Protegido)', 'BI / Identity (Masked)')}
                    </div>
                    <div className="font-mono font-semibold text-[#14201a] mt-0.5">
                      {submitted.maskedIdentity}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#4a5a50]">
                      {t('Classe / Turma Pretendida', 'Desired Class')}
                    </div>
                    <div className="font-semibold text-[#14201a] mt-0.5">
                      {submitted.desiredClass}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#4a5a50]">
                      {t('Curso Opcional', 'Optional Course')}
                    </div>
                    <div className="font-semibold text-[#14201a] mt-0.5">
                      {submitted.desiredCourse || t('Não especificado', 'Not specified')}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetForNew}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#14532d] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 hover:bg-[#114425] transition-all duration-200 cursor-pointer"
                  >
                    {t('Registar nova inscrição', 'Submit another enrollment')}
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-[#14201a] bg-white border border-[#dcd8cb] rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('Voltar ao início', 'Back to home')}</span>
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#dcd8cb] rounded-2xl p-6 sm:p-9 space-y-6 shadow-[0_8px_28px_-8px_rgba(20,32,26,0.14)]"
              >
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#eef3ec]">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#14201a]">
                      {t('Dados do Candidato', 'Applicant Information')}
                    </h2>
                    <p className="text-xs text-[#4a5a50] mt-1">
                      {t(
                        'Todos os campos marcados com * são obrigatórios e validados antes do envio.',
                        'All fields marked with * are required and validated securely before submission.'
                      )}
                    </p>
                  </div>
                  <ShieldCheck className="h-6 w-6 text-[#14532d] shrink-0" aria-hidden="true" />
                </div>

                {/* Honeypot anti-bot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="enroll-website-hp">Website</label>
                  <input
                    id="enroll-website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website ?? ''}
                    onChange={(e) => handleChange('website', e.target.value)}
                  />
                </div>

                {/* First Name, Last Name & Birthdate */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="enroll-firstname"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Primeiro Nome *', 'First Name *')}
                    </label>
                    <input
                      id="enroll-firstname"
                      type="text"
                      required
                      maxLength={50}
                      value={form.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      onBlur={() =>
                        setForm((p) => ({
                          ...p,
                          firstName: sanitizeTextInput(p.firstName, 50, false),
                        }))
                      }
                      placeholder={t('Ex: João', 'e.g. John')}
                      aria-invalid={Boolean(errors.firstName)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.firstName
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.firstName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-lastname"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Apelido / Último Nome *', 'Last Name *')}
                    </label>
                    <input
                      id="enroll-lastname"
                      type="text"
                      required
                      maxLength={50}
                      value={form.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      onBlur={() =>
                        setForm((p) => ({
                          ...p,
                          lastName: sanitizeTextInput(p.lastName, 50, false),
                        }))
                      }
                      placeholder={t('Ex: Manuel', 'e.g. Manuel')}
                      aria-invalid={Boolean(errors.lastName)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.lastName
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.lastName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-birthdate"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Data de Nascimento *', 'Birthdate *')}
                    </label>
                    <input
                      id="enroll-birthdate"
                      type="date"
                      required
                      min="1920-01-01"
                      max={maxBirthDate}
                      value={form.birthDate}
                      onChange={(e) => handleChange('birthDate', e.target.value)}
                      aria-invalid={Boolean(errors.birthDate)}
                      className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.birthDate
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.birthDate && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.birthDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enroll-email"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Endereço de E-mail *', 'Email Address *')}
                    </label>
                    <input
                      id="enroll-email"
                      type="email"
                      required
                      maxLength={120}
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() =>
                        setForm((p) => ({ ...p, email: sanitizeTextInput(p.email, 120, false) }))
                      }
                      placeholder="nome@empresa.co.ao"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.email ? 'border-red-600' : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-phone"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Número de Telefone / WhatsApp *', 'Phone Number *')}
                    </label>
                    <input
                      id="enroll-phone"
                      type="tel"
                      required
                      maxLength={24}
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() =>
                        setForm((p) => ({ ...p, phone: sanitizeTextInput(p.phone, 24, false) }))
                      }
                      placeholder="+244 914 522 274"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.phone ? 'border-red-600' : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Residential Address & BI / Identity Number */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <div className="sm:col-span-7">
                    <label
                      htmlFor="enroll-address"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Morada / Endereço Completo *', 'Residential Address *')}
                    </label>
                    <input
                      id="enroll-address"
                      type="text"
                      required
                      maxLength={180}
                      value={form.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      onBlur={() =>
                        setForm((p) => ({
                          ...p,
                          address: sanitizeTextInput(p.address, 180, false),
                        }))
                      }
                      placeholder={t(
                        'Ex: Centralidade do Kilamba, Bloco B, Luanda',
                        'e.g. Centralidade do Kilamba, Block B, Luanda'
                      )}
                      aria-invalid={Boolean(errors.address)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.address
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-5">
                    <label
                      htmlFor="enroll-identity"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('BI / Documento de Identidade *', 'BI / Identity Number *')}
                    </label>
                    <input
                      id="enroll-identity"
                      type="text"
                      required
                      maxLength={24}
                      value={form.identityNumber}
                      onChange={(e) => handleChange('identityNumber', e.target.value.toUpperCase())}
                      onBlur={() =>
                        setForm((p) => ({
                          ...p,
                          identityNumber: sanitizeTextInput(p.identityNumber, 24, false).toUpperCase(),
                        }))
                      }
                      placeholder="001234567LA045"
                      aria-invalid={Boolean(errors.identityNumber)}
                      className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums uppercase rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.identityNumber
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    />
                    {errors.identityNumber && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.identityNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Desired Class & Desired Course (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enroll-class"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Classe / Nível Pretendido *', 'Desired Class *')}
                    </label>
                    <select
                      id="enroll-class"
                      required
                      value={form.desiredClass}
                      onChange={(e) => handleChange('desiredClass', e.target.value)}
                      aria-invalid={Boolean(errors.desiredClass)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.desiredClass
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    >
                      {DESIRED_CLASS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'en' ? opt.en : opt.pt}
                        </option>
                      ))}
                    </select>
                    {errors.desiredClass && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.desiredClass}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enroll-course"
                      className="block text-xs font-semibold text-[#14201a] mb-1.5"
                    >
                      {t('Curso Pretendido (Opcional)', 'Desired Course (Optional)')}
                    </label>
                    <select
                      id="enroll-course"
                      value={form.desiredCourse ?? ''}
                      onChange={(e) => handleChange('desiredCourse', e.target.value)}
                      aria-invalid={Boolean(errors.desiredCourse)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
                        errors.desiredCourse
                          ? 'border-red-600'
                          : 'border-[#dcd8cb] focus:border-[#14532d]'
                      }`}
                    >
                      {DESIRED_COURSE_OPTIONS.map((opt) => (
                        <option key={opt.value || 'none'} value={opt.value}>
                          {lang === 'en' ? opt.en : opt.pt}
                        </option>
                      ))}
                    </select>
                    {errors.desiredCourse && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.desiredCourse}</span>
                      </p>
                    )}
                  </div>
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#eef3ec]">
                  <p className="text-xs text-[#4a5a50]">
                    {t(
                      'Dados protegidos por validação de tipo e higienização no servidor.',
                      'Protected by strict type validation and server-side sanitization.'
                    )}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#14532d] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#114425] disabled:opacity-60 transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? t('A validar inscrição...', 'Validating enrollment...')
                        : t('Submeter Inscrição', 'Submit Enrollment')}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </Reveal>

          {/* Admissions Support Sidebar */}
          <Reveal delayMs={100} className="lg:col-span-4 space-y-6">
            <div className="bg-[#14532d] text-white rounded-2xl p-6 sm:p-7 space-y-5 shadow-[0_12px_32px_-8px_rgba(20,83,45,0.3)]">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#e0b04b]">
                  {t('Apoio à Secretaria', 'Admissions Support')}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {t('Atendimento Directo GWITC', 'Direct GWITC Assistance')}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#e8ede9]">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#e0b04b] shrink-0 mt-1" aria-hidden="true" />
                  <div className="flex flex-col gap-1 font-mono tabular-nums text-xs leading-relaxed">
                    {GWITC_CONTACT.primaryPhones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="whitespace-nowrap hover:text-[#e0b04b] transition-colors w-fit"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#e0b04b] shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-xs leading-relaxed">
                    {lang === 'en' ? GWITC_CONTACT.addressEn : GWITC_CONTACT.address}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#e0b04b] shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-xs">
                    {lang === 'en' ? GWITC_CONTACT.hoursEn : GWITC_CONTACT.hours}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 space-y-2.5">
                <p className="text-xs font-semibold text-white">
                  {t('Redes Sociais & Mensagem Directa', 'Social Media & Direct Channels')}
                </p>
                <SocialLinks variant="card" />
              </div>
            </div>

            <div className="bg-white border border-[#dcd8cb] rounded-2xl p-6 space-y-3 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)]">
              <h3 className="font-display text-lg font-bold text-[#14201a]">
                {t('Documentos Recomendados', 'Recommended Documents')}
              </h3>
              <ul className="space-y-2 text-xs text-[#4a5a50] leading-relaxed">
                <li>• {t('Cópia do BI ou Passaporte válido', 'Copy of valid BI or Passport')}</li>
                <li>
                  •{' '}
                  {t(
                    'Certificado de habilitações / boletim anterior',
                    'Previous school transcript or academic certificate'
                  )}
                </li>
                <li>
                  •{' '}
                  {t(
                    '2 fotografias tipo passe (no acto presencial)',
                    '2 passport photos (submitted at campus)'
                  )}
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Where We Are — Four Campuses Across Angola (Moved to Enroll Page) */}
      <section className="py-16 bg-[#eef3ec] border-y border-[#dcd8cb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#7a5410]">
                {t('Onde Estamos', 'Where We Are')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14201a] mt-2">
                {t('Quatro campus em Angola', 'Four campuses across Angola')}
              </h2>
              <p className="text-[#4a5a50] mt-2">
                {t(
                  'Atendimento presencial de segunda a sexta-feira nas províncias de Luanda, Huambo, Lubango e Benguela.',
                  'In-person assistance Monday to Friday across Luanda, Huambo, Lubango, and Benguela.'
                )}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {campuses.map((campus, idx) => (
              <Reveal key={campus.id} delayMs={idx * 60}>
                <div className="h-full bg-white border border-[#dcd8cb] rounded-xl p-6 flex flex-col justify-between space-y-4 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] hover:shadow-[0_14px_34px_-8px_rgba(20,83,45,0.18)] transition-all duration-300">
                  <div className="space-y-2">
                    {campus.id === 'luanda' ? (
                      <a
                        href={GWITC_CONTACT.cambridgeVerifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532d] hover:underline"
                      >
                        <span>{campus.badge}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="text-xs font-semibold text-[#14532d]">{campus.badge}</div>
                    )}
                    <h3 className="font-display text-xl font-bold text-[#14201a]">{campus.city}</h3>
                    <p className="text-sm text-[#4a5a50] leading-relaxed">{campus.address}</p>
                  </div>
                  <div className="pt-3 border-t border-[#eef3ec] space-y-3 text-xs text-[#4a5a50]">
                    <div className="space-y-1">
                      <p className="font-medium text-[#14201a]">{campus.services}</p>
                      <p className="font-mono tabular-nums">{campus.phone}</p>
                    </div>
                    <Link
                      to={`/contacto?campus=${campus.id}#campus`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-[#14532d] bg-[#eef3ec] border border-[#dcd8cb] shadow-sm hover:bg-[#14532d] hover:text-white hover:border-[#14532d] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('Ver localização no mapa', 'View map location')}</span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
