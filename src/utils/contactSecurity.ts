export type SecurityLang = 'pt' | 'en';

export interface ContactPayload {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field (must remain empty)
}

export interface ValidationResult {
  valid: boolean;
  sanitized: ContactPayload;
  errors: Partial<Record<keyof ContactPayload, string>>;
}

export const ALLOWED_SUBJECTS_PT = [
  'Certificações NEBOSH',
  'IOSH & OSHA',
  'Segurança Industrial & HSE',
  'Sistema de Aprendizagem Bilíngue',
  'Cursos de Inglês & Informática',
  'Formação Corporativa (In-Company)',
  'Informações Gerais',
] as const;

export const ALLOWED_SUBJECTS_EN = [
  'NEBOSH Certifications',
  'IOSH & OSHA',
  'Industrial Safety & HSE',
  'Bilingual Learning System',
  'English & Computer Training',
  'Corporate Training (In-Company)',
  'General Information',
] as const;

export const ALLOWED_SUBJECTS = [...ALLOWED_SUBJECTS_PT, ...ALLOWED_SUBJECTS_EN] as const;

export interface EnrollmentPayload {
  firstName: string;
  lastName: string;
  birthDate: string;
  email: string;
  phone: string;
  address: string;
  desiredClass: string;
  desiredCourse?: string;
  identityNumber: string;
  website?: string; // Honeypot field
}

export interface EnrollmentValidationResult {
  valid: boolean;
  sanitized: EnrollmentPayload;
  errors: Partial<Record<keyof EnrollmentPayload, string>>;
}

export interface SelectOption {
  value: string;
  pt: string;
  en: string;
}

export const DESIRED_CLASS_OPTIONS: SelectOption[] = [
  {
    value: 'Cambridge Primary (Ages 5–11 / 1ª–6ª Classe)',
    pt: 'Cambridge Primary (5–11 Anos · 1ª à 6ª Classe)',
    en: 'Cambridge Primary (Ages 5–11 · Grades 1–6)',
  },
  {
    value: 'Cambridge Lower Secondary (Ages 11–14 / 7ª–9ª Classe)',
    pt: 'Cambridge Lower Secondary (11–14 Anos · 7ª à 9ª Classe)',
    en: 'Cambridge Lower Secondary (Ages 11–14 · Grades 7–9)',
  },
  {
    value: 'Cambridge IGCSE (Ages 14–16 / 10ª–11ª Classe)',
    pt: 'Cambridge IGCSE (14–16 Anos · 10ª à 11ª Classe)',
    en: 'Cambridge IGCSE (Ages 14–16 · Grades 10–11)',
  },
  {
    value: 'Cambridge AS & A Level (Ages 16–19 / 12ª–13ª Classe)',
    pt: 'Cambridge AS & A Level (16–19 Anos · 12ª à 13ª Classe)',
    en: 'Cambridge AS & A Level (Ages 16–19 · Grades 12–13)',
  },
  {
    value: 'English & Computer Skills Class',
    pt: 'Turma de Língua Inglesa & Informática',
    en: 'English Language & Computer Skills Class',
  },
  {
    value: 'Professional HSE Training Cohort',
    pt: 'Turma de Treinamento Profissional (HSE / Empresas)',
    en: 'Professional HSE Training Cohort (Individual / Corporate)',
  },
];

export const DESIRED_COURSE_OPTIONS: SelectOption[] = [
  {
    value: '',
    pt: 'Nenhum / Apenas Ensino Geral (Opcional)',
    en: 'None / General Schooling Only (Optional)',
  },
  {
    value: 'NEBOSH International General Certificate (IGC)',
    pt: 'NEBOSH International General Certificate (IGC)',
    en: 'NEBOSH International General Certificate (IGC)',
  },
  {
    value: 'IRCA Lead Auditor & Internal Auditor Training',
    pt: 'IRCA Lead Auditor & Auditoria Interna',
    en: 'IRCA Lead Auditor & Internal Auditor Training',
  },
  {
    value: 'IOSH Managing Safely',
    pt: 'IOSH Managing Safely',
    en: 'IOSH Managing Safely',
  },
  {
    value: 'OSHA Occupational Safety & Health Training',
    pt: 'OSHA Segurança e Saúde Ocupacional',
    en: 'OSHA Occupational Safety & Health Training',
  },
  {
    value: 'Basic Offshore Awareness, Permit to Work & Lifting Operations',
    pt: 'Basic Offshore Awareness, Permit to Work & Lifting Operations',
    en: 'Basic Offshore Awareness, Permit to Work & Lifting Operations',
  },
  {
    value: 'Working at Height & Confined Space Entry',
    pt: 'Trabalho em Altura & Espaços Confinados',
    en: 'Working at Height & Confined Space Entry',
  },
  {
    value: 'Basic Fire Fighting, HAZWOPER & Management of Change',
    pt: 'Combate a Incêndios, HAZWOPER & Gestão de Mudança',
    en: 'Basic Fire Fighting, HAZWOPER & Management of Change',
  },
  {
    value: 'English Course (All Levels) & Computer Training',
    pt: 'Curso de Inglês (Todos os Níveis) & Informática',
    en: 'English Course (All Levels) & Computer Training',
  },
];

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
const HTML_TAG_RE = /<[^>]*>?/g;
const DANGEROUS_SCHEME_RE = /(?:javascript|data|vbscript)\s*:/gi;
const EVENT_HANDLER_RE = /\bon[a-z]+\s*=/gi;
const SQL_META_RE = /(?:--|\b(?:UNION\s+SELECT|DROP\s+TABLE|INSERT\s+INTO|DELETE\s+FROM)\b)/gi;
const SCRIPT_INJECTION_RE =
  /(<\s*\/?\s*(?:script|iframe|object|embed|svg|style|link|meta|base|form)\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|\bon(?:error|load|click|mouseover|focus|blur|submit|input|change)\s*=|(?:document\.cookie|document\.write|window\.location|innerHTML|outerHTML|insertAdjacentHTML|eval\s*\(|new\s+Function\s*\()|(?:&#x0*3c;|\\x3c|\\u003c)\s*\/?\s*script)/i;

export function containsScriptInjection(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  return SCRIPT_INJECTION_RE.test(raw.normalize('NFKC'));
}

export function sanitizeSafeUrl(rawUrl: unknown, allowRelative = true): string {
  if (typeof rawUrl !== 'string') return '#';
  const trimmed = rawUrl.replace(/[\u0000-\u001F\u007F\s]+/g, '').trim();
  if (!trimmed) return '#';

  if (allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return /^\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]*$/.test(trimmed) ? trimmed : '#';
  }

  try {
    const parsed = new URL(trimmed);
    const allowedProtocols = ['https:', 'http:', 'mailto:', 'tel:'];
    if (!allowedProtocols.includes(parsed.protocol)) {
      return '#';
    }
    return parsed.toString();
  } catch {
    return '#';
  }
}

export function sanitizeTextInput(raw: unknown, maxLength: number, preserveNewlines = false): string {
  if (typeof raw !== 'string') return '';

  let cleaned = raw.normalize('NFKC');

  if (preserveNewlines) {
    cleaned = cleaned.replace(/[\r\n]+/g, '\n');
    cleaned = cleaned.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '');
  } else {
    cleaned = cleaned.replace(/[\r\n]+/g, ' ');
    cleaned = cleaned.replace(CONTROL_CHARS_RE, '');
  }

  cleaned = cleaned
    .replace(HTML_TAG_RE, '')
    .replace(DANGEROUS_SCHEME_RE, '')
    .replace(EVENT_HANDLER_RE, '')
    .replace(SQL_META_RE, '')
    .replace(/[<>`]/g, '');

  cleaned = preserveNewlines
    ? cleaned.replace(/[ \t]{2,}/g, ' ').trim()
    : cleaned.replace(/\s{2,}/g, ' ').trim();

  return cleaned.slice(0, maxLength);
}

export interface ChatTurnInput {
  role: 'user' | 'assistant';
  text: string;
}

export function validateAndSanitizeChatPayload(
  rawBody: unknown,
  lang: SecurityLang = 'pt'
): {
  valid: boolean;
  message: string;
  history: ChatTurnInput[];
  error?: string;
} {
  const isEn = lang === 'en';
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      valid: false,
      message: '',
      history: [],
      error: isEn ? 'Invalid request format.' : 'Formato de pedido inválido.',
    };
  }

  const record = rawBody as Record<string, unknown>;
  const rawMessage = typeof record.message === 'string' ? record.message : '';

  if (containsScriptInjection(rawMessage)) {
    return {
      valid: false,
      message: '',
      history: [],
      error: isEn
        ? 'Input contains disallowed markup or script syntax.'
        : 'A mensagem contém código ou etiquetas não permitidas.',
    };
  }

  const message = sanitizeTextInput(rawMessage, 800, true);
  if (!message || message.length < 2) {
    return {
      valid: false,
      message: '',
      history: [],
      error: isEn
        ? 'Please type a question (minimum 2 characters).'
        : 'Escreva a sua questão (mínimo 2 caracteres).',
    };
  }

  const history: ChatTurnInput[] = [];
  if (Array.isArray(record.history)) {
    for (const item of record.history.slice(-10)) {
      if (!item || typeof item !== 'object') continue;
      const turn = item as Record<string, unknown>;
      const role = turn.role === 'assistant' ? 'assistant' : turn.role === 'user' ? 'user' : null;
      const rawText = typeof turn.text === 'string' ? turn.text : '';
      if (!role || !rawText || containsScriptInjection(rawText)) continue;
      const cleaned = sanitizeTextInput(rawText, 1200, true);
      if (cleaned) {
        history.push({ role, text: cleaned });
      }
    }
  }

  return { valid: true, message, history };
}

export function validateAndSanitizeContact(
  rawBody: unknown,
  lang: SecurityLang = 'pt'
): ValidationResult {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  const isEn = lang === 'en';

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      valid: false,
      sanitized: { fullName: '', email: '', phone: '', subject: '', message: '' },
      errors: {
        message: isEn
          ? 'Invalid request payload. Please verify your submitted data.'
          : 'Formato de pedido inválido. Verifique os dados enviados.',
      },
    };
  }

  const record = rawBody as Record<string, unknown>;

  const rawFullName = typeof record.fullName === 'string' ? record.fullName : '';
  const rawEmail = typeof record.email === 'string' ? record.email : '';
  const rawPhone = typeof record.phone === 'string' ? record.phone : '';
  const rawSubject = typeof record.subject === 'string' ? record.subject : '';
  const rawMessage = typeof record.message === 'string' ? record.message : '';
  const rawWebsite = typeof record.website === 'string' ? record.website : '';

  const injectionMsg = isEn
    ? 'Disallowed script or HTML markup detected.'
    : 'Conteúdo não permitido (código ou HTML detectado).';

  if (containsScriptInjection(rawFullName)) errors.fullName = injectionMsg;
  if (containsScriptInjection(rawEmail)) errors.email = injectionMsg;
  if (containsScriptInjection(rawPhone)) errors.phone = injectionMsg;
  if (containsScriptInjection(rawSubject)) errors.subject = injectionMsg;
  if (containsScriptInjection(rawMessage)) errors.message = injectionMsg;

  const sanitized: ContactPayload = {
    fullName: sanitizeTextInput(rawFullName, 80, false),
    email: sanitizeTextInput(rawEmail, 120, false).toLowerCase(),
    phone: sanitizeTextInput(rawPhone, 24, false),
    subject: sanitizeTextInput(rawSubject, 60, false),
    message: sanitizeTextInput(rawMessage, 1500, true),
    website: sanitizeTextInput(rawWebsite, 80, false),
  };

  if (sanitized.website && sanitized.website.length > 0) {
    errors.website = isEn ? 'Automated submission blocked.' : 'Submissão automática bloqueada.';
  }

  const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,80}$/;
  if (!sanitized.fullName || sanitized.fullName.length < 2) {
    errors.fullName = isEn
      ? 'Enter your full name (minimum 2 characters).'
      : 'Introduza o seu nome completo (mínimo 2 caracteres).';
  } else if (!nameRegex.test(sanitized.fullName)) {
    errors.fullName = isEn
      ? 'Name may only contain letters, spaces, apostrophes, or hyphens.'
      : 'O nome deve conter apenas letras, espaços ou hífen.';
  }

  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  if (!sanitized.email) {
    errors.email = isEn ? 'Enter a valid email address.' : 'Introduza um endereço de e-mail válido.';
  } else if (!emailRegex.test(sanitized.email)) {
    errors.email = isEn
      ? 'Invalid email format (e.g. name@company.co.ao).'
      : 'Formato de e-mail inválido (ex: nome@empresa.co.ao).';
  }

  const phoneDigits = sanitized.phone.replace(/[^\d]/g, '');
  const phoneFormatRegex = /^\+?[\d\s()-]{7,24}$/;
  if (!sanitized.phone) {
    errors.phone = isEn
      ? 'Enter a contact phone number.'
      : 'Introduza um número de telefone para contacto.';
  } else if (
    !phoneFormatRegex.test(sanitized.phone) ||
    phoneDigits.length < 9 ||
    phoneDigits.length > 15
  ) {
    errors.phone = isEn
      ? 'Enter a valid phone number (e.g. +244 916 651 759).'
      : 'Introduza um número válido (ex: +244 916 651 759).';
  }

  if (!ALLOWED_SUBJECTS.includes(sanitized.subject as (typeof ALLOWED_SUBJECTS)[number])) {
    errors.subject = isEn
      ? 'Select a valid subject from the list.'
      : 'Seleccione um assunto válido na lista.';
  }

  if (!sanitized.message || sanitized.message.length < 10) {
    errors.message = isEn
      ? 'Message must contain at least 10 characters.'
      : 'A mensagem deve conter pelo menos 10 caracteres.';
  } else if (sanitized.message.length > 1500) {
    errors.message = isEn
      ? 'Message cannot exceed 1500 characters.'
      : 'A mensagem não pode exceder 1500 caracteres.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    sanitized,
    errors,
  };
}

export function validateAndSanitizeEnrollment(
  rawBody: unknown,
  lang: SecurityLang = 'pt'
): EnrollmentValidationResult {
  const errors: Partial<Record<keyof EnrollmentPayload, string>> = {};
  const isEn = lang === 'en';

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      valid: false,
      sanitized: {
        firstName: '',
        lastName: '',
        birthDate: '',
        email: '',
        phone: '',
        address: '',
        desiredClass: '',
        desiredCourse: '',
        identityNumber: '',
      },
      errors: {
        address: isEn
          ? 'Invalid request payload. Please verify your submitted data.'
          : 'Formato de pedido inválido. Verifique os dados enviados.',
      },
    };
  }

  const record = rawBody as Record<string, unknown>;

  const injectionMsg = isEn
    ? 'Disallowed script or HTML markup detected.'
    : 'Conteúdo não permitido (código ou HTML detectado).';

  const rawFields: Array<[keyof EnrollmentPayload, unknown]> = [
    ['firstName', record.firstName],
    ['lastName', record.lastName],
    ['birthDate', record.birthDate],
    ['email', record.email],
    ['phone', record.phone],
    ['address', record.address],
    ['desiredClass', record.desiredClass],
    ['desiredCourse', record.desiredCourse],
    ['identityNumber', record.identityNumber],
  ];
  for (const [key, val] of rawFields) {
    if (containsScriptInjection(val)) {
      errors[key] = injectionMsg;
    }
  }

  const sanitized: EnrollmentPayload = {
    firstName: sanitizeTextInput(typeof record.firstName === 'string' ? record.firstName : '', 50, false),
    lastName: sanitizeTextInput(typeof record.lastName === 'string' ? record.lastName : '', 50, false),
    birthDate: sanitizeTextInput(typeof record.birthDate === 'string' ? record.birthDate : '', 16, false),
    email: sanitizeTextInput(typeof record.email === 'string' ? record.email : '', 120, false).toLowerCase(),
    phone: sanitizeTextInput(typeof record.phone === 'string' ? record.phone : '', 24, false),
    address: sanitizeTextInput(typeof record.address === 'string' ? record.address : '', 180, false),
    desiredClass: sanitizeTextInput(
      typeof record.desiredClass === 'string' ? record.desiredClass : '',
      80,
      false
    ),
    desiredCourse: sanitizeTextInput(
      typeof record.desiredCourse === 'string' ? record.desiredCourse : '',
      100,
      false
    ),
    identityNumber: sanitizeTextInput(
      typeof record.identityNumber === 'string' ? record.identityNumber : '',
      24,
      false
    ).toUpperCase(),
    website: sanitizeTextInput(typeof record.website === 'string' ? record.website : '', 80, false),
  };

  if (sanitized.website && sanitized.website.length > 0) {
    errors.website = isEn ? 'Automated submission blocked.' : 'Submissão automática bloqueada.';
  }

  const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,50}$/;
  if (!sanitized.firstName || sanitized.firstName.length < 2) {
    errors.firstName = isEn
      ? 'Enter your first name (minimum 2 characters).'
      : 'Introduza o primeiro nome (mínimo 2 caracteres).';
  } else if (!nameRegex.test(sanitized.firstName)) {
    errors.firstName = isEn
      ? 'First name may only contain letters, spaces, or hyphens.'
      : 'O primeiro nome deve conter apenas letras, espaços ou hífen.';
  }

  if (!sanitized.lastName || sanitized.lastName.length < 2) {
    errors.lastName = isEn
      ? 'Enter your last name (minimum 2 characters).'
      : 'Introduza o apelido / último nome (mínimo 2 caracteres).';
  } else if (!nameRegex.test(sanitized.lastName)) {
    errors.lastName = isEn
      ? 'Last name may only contain letters, spaces, or hyphens.'
      : 'O apelido deve conter apenas letras, espaços ou hífen.';
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!sanitized.birthDate || !dateRegex.test(sanitized.birthDate)) {
    errors.birthDate = isEn
      ? 'Enter a valid date of birth.'
      : 'Introduza uma data de nascimento válida.';
  } else {
    const parsed = new Date(`${sanitized.birthDate}T00:00:00Z`);
    const [yr, mo, dy] = sanitized.birthDate.split('-').map(Number);
    const isRealDate =
      !Number.isNaN(parsed.getTime()) &&
      parsed.getUTCFullYear() === yr &&
      parsed.getUTCMonth() + 1 === mo &&
      parsed.getUTCDate() === dy;
    const now = new Date();
    const minValidYear = 1920;
    const maxValidDate = new Date(Date.UTC(now.getUTCFullYear() - 2, now.getUTCMonth(), now.getUTCDate()));

    if (!isRealDate || yr < minValidYear || parsed > maxValidDate) {
      errors.birthDate = isEn
        ? 'Applicant must be at least 2 years old and date must be realistic.'
        : 'Data de nascimento inválida (candidato deve ter pelo menos 2 anos).';
    }
  }

  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
  if (!sanitized.email) {
    errors.email = isEn ? 'Enter a valid email address.' : 'Introduza um endereço de e-mail válido.';
  } else if (!emailRegex.test(sanitized.email)) {
    errors.email = isEn
      ? 'Invalid email format (e.g. name@company.co.ao).'
      : 'Formato de e-mail inválido (ex: nome@empresa.co.ao).';
  }

  const phoneDigits = sanitized.phone.replace(/[^\d]/g, '');
  const phoneFormatRegex = /^\+?[\d\s()-]{7,24}$/;
  if (!sanitized.phone) {
    errors.phone = isEn
      ? 'Enter a valid phone number.'
      : 'Introduza um número de telefone para contacto.';
  } else if (
    !phoneFormatRegex.test(sanitized.phone) ||
    phoneDigits.length < 9 ||
    phoneDigits.length > 15
  ) {
    errors.phone = isEn
      ? 'Enter a valid phone number (e.g. +244 916 651 759).'
      : 'Introduza um número válido (ex: +244 916 651 759).';
  }

  if (!sanitized.address || sanitized.address.length < 6) {
    errors.address = isEn
      ? 'Enter your full residential address (minimum 6 characters).'
      : 'Introduza a sua morada completa (mínimo 6 caracteres).';
  }

  const allowedClasses = DESIRED_CLASS_OPTIONS.map((o) => o.value);
  if (!allowedClasses.includes(sanitized.desiredClass)) {
    errors.desiredClass = isEn
      ? 'Select a valid desired class from the list.'
      : 'Seleccione uma classe ou turma válida na lista.';
  }

  const allowedCourses = DESIRED_COURSE_OPTIONS.map((o) => o.value);
  if (sanitized.desiredCourse && !allowedCourses.includes(sanitized.desiredCourse)) {
    errors.desiredCourse = isEn
      ? 'Select a valid optional course or leave blank.'
      : 'Seleccione um curso válido ou deixe sem curso específico.';
  }

  // BI (Bilhete de Identidade) or Passport / ID alphanumeric check (6 to 24 chars, letters/digits/hyphen)
  const idRegex = /^[A-Z0-9-]{6,24}$/;
  if (!sanitized.identityNumber) {
    errors.identityNumber = isEn
      ? 'Enter your BI / National ID or Passport number.'
      : 'Introduza o número do BI ou documento de identificação.';
  } else if (!idRegex.test(sanitized.identityNumber)) {
    errors.identityNumber = isEn
      ? 'BI / ID must be 6–24 alphanumeric characters (e.g. 001234567LA045).'
      : 'O BI / Identificação deve ter 6 a 24 caracteres alfanuméricos (ex: 001234567LA045).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    sanitized,
    errors,
  };
}

export function maskIdentityNumber(id: string): string {
  if (!id || id.length <= 4) return '••••';
  return `${'•'.repeat(Math.max(4, id.length - 4))}${id.slice(-4)}`;
}
