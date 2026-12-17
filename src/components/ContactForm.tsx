import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ALLOWED_SUBJECTS_EN,
  ALLOWED_SUBJECTS_PT,
  ContactPayload,
  sanitizeTextInput,
  validateAndSanitizeContact,
} from '../utils/contactSecurity';

interface ContactFormProps {
  compact?: boolean;
}

export function ContactForm({ compact = false }: ContactFormProps) {
  const { lang, t } = useLanguage();
  const subjects = lang === 'en' ? ALLOWED_SUBJECTS_EN : ALLOWED_SUBJECTS_PT;

  const [form, setForm] = useState<ContactPayload>({
    fullName: '',
    email: '',
    phone: '',
    subject: subjects[0],
    message: '',
    website: '',
  });

  useEffect(() => {
    setForm((prev) => {
      if (!subjects.includes(prev.subject as never)) {
        return { ...prev, subject: subjects[0] };
      }
      return prev;
    });
  }, [lang, subjects]);

  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    reference: string;
    sanitizedName: string;
    subject: string;
  } | null>(null);

  const handleFieldChange = (field: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateAndSanitizeContact(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'GWITC-Contact-Form',
          'X-App-Lang': lang,
        },
        body: JSON.stringify(validation.sanitized),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reference?: string;
        sanitizedName?: string;
        subject?: string;
        error?: string;
        errors?: Partial<Record<keyof ContactPayload, string>>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.error ??
            t(
              'Não foi possível enviar o pedido. Tente novamente.',
              'Unable to submit your request. Please try again.'
            )
        );
        return;
      }

      setSubmittedRecord({
        reference: data.reference ?? 'GWITC-2026',
        sanitizedName: data.sanitizedName ?? validation.sanitized.fullName,
        subject: data.subject ?? validation.sanitized.subject,
      });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        subject: subjects[0],
        message: '',
        website: '',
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

  if (submittedRecord) {
    return (
      <div className="bg-white border border-[#dcd8cb] rounded-xl p-6 sm:p-8 space-y-4 shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#14532d] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-[#14201a]">
              {t('Pedido registado com sucesso', 'Request submitted successfully')}
            </h3>
            <p className="text-sm text-[#4a5a50] leading-relaxed">
              {t('Obrigado,', 'Thank you,')}{' '}
              <strong className="text-[#14201a]">{submittedRecord.sanitizedName}</strong>.{' '}
              {t('A equipa da GWITC recebeu a sua solicitação sobre', 'The GWITC team received your inquiry regarding')}{' '}
              <strong className="text-[#14201a]">{submittedRecord.subject}</strong>{' '}
              {t(
                'e responderá em breve no horário de expediente (Segunda a Sexta-feira).',
                'and will reply shortly during office hours (Monday to Friday).'
              )}
            </p>
            <p className="text-xs font-mono tabular-nums text-[#4a5a50] pt-1">
              {t('Referência de atendimento:', 'Ticket reference:')} {submittedRecord.reference}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRecord(null)}
          className="px-4 py-2 text-xs font-semibold text-[#14532d] border border-[#14532d] rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-[#eef3ec] transition-all duration-200 cursor-pointer"
        >
          {t('Enviar nova mensagem', 'Send another message')}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#dcd8cb] rounded-xl shadow-[0_6px_24px_-6px_rgba(20,32,26,0.12)] ${
        compact ? 'p-6' : 'p-6 sm:p-8'
      } space-y-4`}
    >
      <div className="flex items-center justify-between gap-4 pb-2 border-b border-[#eef3ec]">
        <div>
          <h3 className="font-display text-xl font-bold text-[#14201a]">
            {t('Envie a sua mensagem', 'Send us a message')}
          </h3>
          <p className="text-xs text-[#4a5a50] mt-0.5">
            {t(
              'Campos validados e higienizados para atendimento seguro de matrículas e empresas.',
              'Validated and sanitized fields for secure admissions and corporate inquiries.'
            )}
          </p>
        </div>
        <ShieldCheck className="h-5 w-5 text-[#14532d] shrink-0" aria-hidden="true" />
      </div>

      {/* Honeypot anti-bot field (hidden from human users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="gwitc-website-hp">Website</label>
        <input
          id="gwitc-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website ?? ''}
          onChange={(e) => handleFieldChange('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-fullname"
            className="block text-xs font-semibold text-[#14201a] mb-1.5"
          >
            {t('Nome Completo *', 'Full Name *')}
          </label>
          <input
            id="contact-fullname"
            type="text"
            required
            maxLength={80}
            value={form.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            onBlur={() =>
              setForm((p) => ({ ...p, fullName: sanitizeTextInput(p.fullName, 80, false) }))
            }
            placeholder={t('Ex: Maria Fernandes', 'e.g. Maria Fernandes')}
            aria-invalid={Boolean(errors.fullName)}
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
              errors.fullName ? 'border-red-600' : 'border-[#dcd8cb] focus:border-[#14532d]'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[#14201a] mb-1.5"
          >
            {t('Endereço de E-mail *', 'Email Address *')}
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={120}
            value={form.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-[#14201a] mb-1.5"
          >
            {t('Telefone / WhatsApp *', 'Phone / WhatsApp *')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            maxLength={24}
            value={form.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            onBlur={() =>
              setForm((p) => ({ ...p, phone: sanitizeTextInput(p.phone, 24, false) }))
            }
            placeholder="+244 916 651 759"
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

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold text-[#14201a] mb-1.5"
          >
            {t('Área de Interesse *', 'Area of Interest *')}
          </label>
          <select
            id="contact-subject"
            value={form.subject}
            onChange={(e) => handleFieldChange('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
              errors.subject ? 'border-red-600' : 'border-[#dcd8cb] focus:border-[#14532d]'
            }`}
          >
            {subjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
          {errors.subject && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="contact-message" className="block text-xs font-semibold text-[#14201a]">
            {t('Mensagem *', 'Message *')}
          </label>
          <span className="text-[11px] font-mono tabular-nums text-[#4a5a50]">
            {form.message.length}/1500
          </span>
        </div>
        <textarea
          id="contact-message"
          required
          rows={compact ? 3 : 4}
          maxLength={1500}
          value={form.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          onBlur={() =>
            setForm((p) => ({ ...p, message: sanitizeTextInput(p.message, 1500, true) }))
          }
          placeholder={t(
            'Indique o curso, nível escolar (AGAPE) ou número de formandos da sua empresa...',
            'Specify the course, grade level (AGAPE), or number of corporate trainees...'
          )}
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#faf8f2]/50 text-[#14201a] focus:outline-none focus:ring-2 focus:ring-[#14532d]/25 ${
            errors.message ? 'border-red-600' : 'border-[#dcd8cb] focus:border-[#14532d]'
          }`}
        />
        {errors.message && (
          <p className="mt-1 flex items-center gap-1 text-xs text-red-700" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14532d] rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 hover:bg-[#114425] disabled:opacity-60 transition-all duration-200 cursor-pointer whitespace-nowrap"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>
          {submitting
            ? t('A validar e enviar...', 'Validating & sending...')
            : t('Enviar Mensagem', 'Send Message')}
        </span>
      </button>
    </form>
  );
}
