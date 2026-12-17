import { Language } from '../context/LanguageContext';

export const GWITC_LOGO_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs-jBXR7nkvPtd3pX-UEU75aQsCvPkqOLwXnSWn_SYggKLVDyEF6bJNzY&s=10';

export const GWITC_IMAGES = {
  heroCampus: '/src/assets/images/hero_gwitc_campus_1797530388485.jpg',
  learningLab: '/src/assets/images/learning_system_workshop_1797530388205.jpg',
  hseTraining: '/src/assets/images/hse_safety_training_1797530390038.jpg',
  graduation: '/src/assets/images/portfolio_graduation_ceremony_1797530388869.jpg',
  fireDrill: '/src/assets/images/portfolio_fire_drill_1797530389339.jpg',
  corporateSeminar: '/src/assets/images/portfolio_corporate_seminar_1797530389321.jpg',
  fbShowcase: '/assets/images/gwitc-fb-showcase.jpg',
  campusPhoto1:
    'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb570_diFdR_Es1IYl62fwEDWJG0M7iG4CuFS9fxwIARP01EVB5pwtk2I4RMbkJXGrrPgMFCq7AdvOGiQYwnyG2-U7OovXSJEOi6Hufm71Pb6kYa2q_4majmVT1XjRa2ESKA-2v_=w224-h298-n-k-no',
  campusPhoto2:
    'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb69tkWHoBArRpllkvhWoq0LeR9OtYLr_PWImHtqfoVPhwtO9j8E9fuCNIueZxbbmblXMWQGI7UgkfY2pUx-mVAIVBt5y8GK-SLXEak5FPcqOitP8OsxdoaZC4-U84Tnl9vUCwQ=w203-h152-k-no',
} as const;

export const GWITC_CONTACT = {
  organization: 'GWITC – Green Ward International Training & Consultancy',
  schoolName: 'AGAPE Christian Academy · Centro Cambridge AO005',
  cambridgeCode: 'AO005',
  cambridgeVerifyUrl:
    'https://www.cambridgeinternational.org/why-choose-us/find-a-cambridge-school/',
  shortName: 'GWITC',
  partner: 'Em conjunto com o Green World Group · Aprovado pelo MIREMPET',
  since: '2011',
  address:
    'Centralidade do Kilamba, Xyami do Kilamba, Rua das Alfândegas (200 m da entrada da SUAVE), Luanda, Angola',
  addressEn:
    'Centralidade do Kilamba, Xyami do Kilamba, Rua das Alfândegas (200 m from SUAVE entrance), Luanda, Angola',
  shortAddress: 'Entrada do Xyami Kilamba, 200 m da entrada da SUAVE',
  hours: 'Abertos de Segunda à Sexta-feira · 08:00 – 17:00',
  hoursEn: 'Open Monday to Friday · 08:00 – 17:00',
  facebookUrl: 'https://www.facebook.com/gwitc/?locale=pt_PT',
  instagramUrl: 'https://www.instagram.com/gwitc.angola/',
  instagramHandle: '@gwitc.angola',
  whatsappUrl: 'https://wa.me/244914522274',
  phones: [
    '+244 945 123 078',
    '+244 916 651 759',
    '+244 927 374 343',
    '+244 912 871 774',
    '+244 915 222 428',
    '+244 927 706 947',
    '+244 914 522 274',
    '+244 923 941 647',
    '+244 921 103 924',
  ],
  primaryPhones: ['+244 945 123 078', '+244 914 522 274', '+244 916 651 759'],
  emails: [
    'info@gwitc.co.ao',
    'info@gwitic.co.ao',
    'agape@gwitc.co.ao',
    'info.agape@gwitc.co.ao',
    'info.greenwgroupangola@gmail.com',
  ],
};

export interface CampusInfo {
  id: string;
  city: string;
  placeTitle: string;
  category: string;
  badge: string;
  address: string;
  services: string;
  phone: string;
  website: string;
  coordinates: { lat: number; lng: number };
  zoom: number;
  plusCode?: string;
  googleMapsUrl: string;
  directionsUrl: string;
  photos: string[];
}

export const GWITC_CAMPUSES: CampusInfo[] = [
  {
    id: 'luanda',
    city: 'Luanda · Sede',
    placeTitle: 'Green-Ward International School',
    category: 'Escola internacional · GWITC Angola',
    badge: 'Centro Cambridge AO005',
    address: 'Centralidade do Kilamba, Xyami do Kilamba, Rua das Alfândegas, Kilamba, Angola',
    services: 'Escola AGAPE (Green-Ward International) & Formação Profissional',
    phone: '+244 945 123 078',
    website: 'gwitc.co.ao',
    coordinates: { lat: -8.9880484, lng: 13.2964581 },
    zoom: 17,
    plusCode: '276W+QH Kilamba, Angola',
    googleMapsUrl:
      'https://www.google.com/maps/place/Green-Ward+International+School/@-8.9880484,13.2964581,1176m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1a521d717c5618b7:0x74cd08b7165c71ed!8m2!3d-8.9880484!4d13.2964581!16s%2Fg%2F11h055wgmm?entry=ttu',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-8.9880484,13.2964581',
    photos: [
      GWITC_IMAGES.campusPhoto1,
      GWITC_IMAGES.campusPhoto2,
      GWITC_IMAGES.fbShowcase,
      GWITC_IMAGES.heroCampus,
      GWITC_IMAGES.graduation,
      GWITC_IMAGES.learningLab,
    ],
  },
  {
    id: 'huambo',
    city: 'Huambo',
    placeTitle: 'GWITC Angola · Campus Huambo',
    category: 'Centro de Formação & Apoio Académico',
    badge: 'Campus Regional',
    address: 'Unidade Académica e Centro de Treinamento do Planalto Central, Huambo, Angola',
    services: 'Formação Profissional & Apoio Escolar',
    phone: '+244 927 374 343',
    website: 'gwitc.co.ao',
    coordinates: { lat: -12.7761, lng: 15.7392 },
    zoom: 13,
    plusCode: '6PFQ+HM Huambo, Angola',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-12.7761,15.7392',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-12.7761,15.7392',
    photos: [GWITC_IMAGES.hseTraining, GWITC_IMAGES.corporateSeminar, GWITC_IMAGES.learningLab],
  },
  {
    id: 'lubango',
    city: 'Lubango',
    placeTitle: 'GWITC Angola · Campus Lubango',
    category: 'Centro de Formação Técnica HSE',
    badge: 'Campus Sul',
    address: 'Pólo de Ensino e Certificações Técnicas da Huíla, Lubango, Angola',
    services: 'Cursos HSE, Inglês & Informática',
    phone: '+244 912 871 774',
    website: 'gwitc.co.ao',
    coordinates: { lat: -14.9172, lng: 13.4925 },
    zoom: 13,
    plusCode: '3FMV+42 Lubango, Angola',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-14.9172,13.4925',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-14.9172,13.4925',
    photos: [GWITC_IMAGES.fireDrill, GWITC_IMAGES.hseTraining, GWITC_IMAGES.fbShowcase],
  },
  {
    id: 'benguela',
    city: 'Benguela',
    placeTitle: 'GWITC Angola · Campus Benguela',
    category: 'Formação Corporativa & Línguas',
    badge: 'Campus Litoral',
    address: 'Centro de Formação Corporativa e Educação do Litoral, Benguela, Angola',
    services: 'Segurança Industrial & Línguas',
    phone: '+244 914 522 274',
    website: 'gwitc.co.ao',
    coordinates: { lat: -12.5763, lng: 13.4055 },
    zoom: 13,
    plusCode: 'CCFM+F6 Benguela, Angola',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-12.5763,13.4055',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-12.5763,13.4055',
    photos: [GWITC_IMAGES.corporateSeminar, GWITC_IMAGES.heroCampus, GWITC_IMAGES.fireDrill],
  },
];

export const GWITC_CAMPUSES_EN: CampusInfo[] = [
  {
    id: 'luanda',
    city: 'Luanda · HQ',
    placeTitle: 'Green-Ward International School',
    category: 'International school · GWITC Angola',
    badge: 'Cambridge Centre AO005',
    address: 'Centralidade do Kilamba, Xyami do Kilamba, Rua das Alfândegas, Kilamba, Angola',
    services: 'AGAPE School (Green-Ward International) & Professional Training',
    phone: '+244 945 123 078',
    website: 'gwitc.co.ao',
    coordinates: { lat: -8.9880484, lng: 13.2964581 },
    zoom: 17,
    plusCode: '276W+QH Kilamba, Angola',
    googleMapsUrl:
      'https://www.google.com/maps/place/Green-Ward+International+School/@-8.9880484,13.2964581,1176m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1a521d717c5618b7:0x74cd08b7165c71ed!8m2!3d-8.9880484!4d13.2964581!16s%2Fg%2F11h055wgmm?entry=ttu',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-8.9880484,13.2964581',
    photos: [
      GWITC_IMAGES.campusPhoto1,
      GWITC_IMAGES.campusPhoto2,
      GWITC_IMAGES.fbShowcase,
      GWITC_IMAGES.heroCampus,
      GWITC_IMAGES.graduation,
      GWITC_IMAGES.learningLab,
    ],
  },
  {
    id: 'huambo',
    city: 'Huambo',
    placeTitle: 'GWITC Angola · Huambo Campus',
    category: 'Training & Academic Support Centre',
    badge: 'Regional Campus',
    address: 'Central Highlands Academic Unit & Training Centre, Huambo, Angola',
    services: 'Professional Training & Academic Support',
    phone: '+244 927 374 343',
    website: 'gwitc.co.ao',
    coordinates: { lat: -12.7761, lng: 15.7392 },
    zoom: 13,
    plusCode: '6PFQ+HM Huambo, Angola',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-12.7761,15.7392',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-12.7761,15.7392',
    photos: [GWITC_IMAGES.hseTraining, GWITC_IMAGES.corporateSeminar, GWITC_IMAGES.learningLab],
  },
  {
    id: 'lubango',
    city: 'Lubango',
    placeTitle: 'GWITC Angola · Lubango Campus',
    category: 'Technical HSE Certification Centre',
    badge: 'Southern Campus',
    address: 'Huíla Technical Certification & Learning Hub, Lubango, Angola',
    services: 'HSE Courses, English & IT',
    phone: '+244 912 871 774',
    website: 'gwitc.co.ao',
    coordinates: { lat: -14.9172, lng: 13.4925 },
    zoom: 13,
    plusCode: '3FMV+42 Lubango, Angola',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-14.9172,13.4925',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-14.9172,13.4925',
    photos: [GWITC_IMAGES.fireDrill, GWITC_IMAGES.hseTraining, GWITC_IMAGES.fbShowcase],
  },
  {
    id: 'benguela',
    city: 'Benguela',
    placeTitle: 'GWITC Angola · Benguela Campus',
    category: 'Corporate Training & Languages Centre',
    badge: 'Coastal Campus',
    address: 'Coastal Corporate Training & Education Centre, Benguela, Angola',
    services: 'Industrial Safety & Languages',
    phone: '+244 914 522 274',
    website: 'gwitc.co.ao',
    coordinates: { lat: -12.5763, lng: 13.4055 },
    zoom: 13,
    plusCode: 'CCFM+F6 Benguela, Angola',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-12.5763,13.4055',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-12.5763,13.4055',
    photos: [GWITC_IMAGES.corporateSeminar, GWITC_IMAGES.heroCampus, GWITC_IMAGES.fireDrill],
  },
];

export function getCampuses(lang: Language): CampusInfo[] {
  return lang === 'en' ? GWITC_CAMPUSES_EN : GWITC_CAMPUSES;
}

export interface TrainingNavItem {
  id: string;
  label: string;
  summary: string;
  href: string;
}

// Grupo de navegação de Treinamento com 3 itens iniciais (expansível)
export const TRAINING_NAV_ITEMS: TrainingNavItem[] = [
  {
    id: 'nebosh',
    label: 'Saúde e Segurança (NEBOSH)',
    summary: 'NEBOSH IGC, IRCA Lead Auditor e avaliação de riscos',
    href: '/treinamento-profissional?categoria=nebosh',
  },
  {
    id: 'iosh-osha',
    label: 'IOSH & OSHA',
    summary: 'IOSH Managing Safely e normas internacionais OSHA',
    href: '/treinamento-profissional?categoria=iosh-osha',
  },
  {
    id: 'industrial',
    label: 'Petróleo, Offshore & Emergência',
    summary: 'Offshore Awareness, Permit to Work, Fire Fighting e HAZWOPER',
    href: '/treinamento-profissional?categoria=industrial',
  },
];

export const TRAINING_NAV_ITEMS_EN: TrainingNavItem[] = [
  {
    id: 'nebosh',
    label: 'Health & Safety (NEBOSH)',
    summary: 'NEBOSH IGC, IRCA Lead Auditor and risk assessment',
    href: '/treinamento-profissional?categoria=nebosh',
  },
  {
    id: 'iosh-osha',
    label: 'IOSH & OSHA',
    summary: 'IOSH Managing Safely and international OSHA standards',
    href: '/treinamento-profissional?categoria=iosh-osha',
  },
  {
    id: 'industrial',
    label: 'Oil & Gas, Offshore & Emergency',
    summary: 'Offshore Awareness, Permit to Work, Fire Fighting & HAZWOPER',
    href: '/treinamento-profissional?categoria=industrial',
  },
];

export function getTrainingNavItems(lang: Language): TrainingNavItem[] {
  return lang === 'en' ? TRAINING_NAV_ITEMS_EN : TRAINING_NAV_ITEMS;
}

export interface LearningTrack {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  audience: string;
  description: string;
  pillars: string[];
  outcomes: string[];
}

export const LEARNING_SYSTEM_TRACKS: LearningTrack[] = [
  {
    id: 'cambridge-pathway',
    code: '01',
    title: 'Cambridge Pathway (Centro AO005 · Escola AGAPE)',
    subtitle: 'Dos 5 aos 19 Anos · Do Primary ao Advanced',
    audience: 'Ensino Geral Internacional & Valores Cristãos',
    description:
      'Estrutura curricular oficial Cambridge International com turmas reduzidas (até 15 alunos por sala), garantindo atenção personalizada desde o Cambridge Primary até ao Secondary e Advanced.',
    pillars: [
      'Acompanhamento individual em turmas até 15 alunos',
      'Relatórios trimestrais de progresso e avaliação contínua',
      'Formação ética fundamentada em valores cristãos e disciplina académica',
    ],
    outcomes: [
      'Certificações Cambridge reconhecidas em universidades globais',
      'Domínio sólido em Inglês, Matemática, Ciências e Humanidades',
    ],
  },
  {
    id: 'ingles-todos-niveis',
    code: '02',
    title: 'Programa de Língua Inglesa – Todos os Níveis',
    subtitle: 'Inglês Geral, Académico & Corporativo',
    audience: 'Estudantes, Profissionais e Equipas Empresariais',
    description:
      'Ensino comunicativo estruturado por níveis (A1 a C1), preparando estudantes e quadros de empresas angolanas para operar com fluência em ambientes técnicos e multinacionais.',
    pillars: [
      'Teste diagnóstico de nivelamento na admissão',
      'Prática intensiva de oralidade, escrita técnica e compreensão',
      'Vocabulário aplicado aos sectores petrolífero, HSE e gestão',
    ],
    outcomes: [
      'Autonomia para exames internacionais NEBOSH, IOSH e Cambridge',
      'Comunicação executiva clara em relatórios e reuniões',
    ],
  },
  {
    id: 'informatica-competencias',
    code: '03',
    title: 'Informática & Competências Digitais',
    subtitle: 'Computer Training Orientado à Prática',
    audience: 'Jovens, Candidatos Individuais e Colaboradores',
    description:
      'Laboratórios equipados para ensino prático de produtividade digital, análise em folhas de cálculo, elaboração documental e ferramentas colaborativas.',
    pillars: [
      'Aulas práticas em computador com exercícios reais de escritório',
      'Gestão de documentos, folhas de cálculo e apresentações',
      'Literacia digital e segurança na utilização de sistemas',
    ],
    outcomes: [
      'Capacidade imediata para funções administrativas e técnicas',
      'Certificação prática emitida pela GWITC Angola',
    ],
  },
  {
    id: 'admissao-flexivel',
    code: '04',
    title: 'Matrícula em 4 Passos & Modalidades Flexíveis',
    subtitle: 'Acesso Transparente para Famílias e Empresas',
    audience: 'Auto-patrocinados e Patrocínios Corporativos',
    description:
      'Processo simples desde o pedido de informações até ao início das aulas, com opções de pagamento integral ou fraccionado e condições especiais para empresas.',
    pillars: [
      '1. Pedido de informações · 2. Avaliação de nível e conversa com a direcção',
      '3. Entrega de documentos e propinas · 4. Início das aulas com calendário escolar',
      'Desconto de 5% por cada três formandos patrocinados em formação profissional',
    ],
    outcomes: [
      'Integração rápida do aluno ou formando no nível exacto',
      'Transparência administrativa e apoio contínuo às famílias',
    ],
  },
];

export const LEARNING_SYSTEM_TRACKS_EN: LearningTrack[] = [
  {
    id: 'cambridge-pathway',
    code: '01',
    title: 'Cambridge Pathway (Centre AO005 · AGAPE School)',
    subtitle: 'Ages 5 to 19 · From Primary to Advanced',
    audience: 'International General Education & Christian Values',
    description:
      'Official Cambridge International curriculum with small class sizes (up to 15 students per room), ensuring personalised mentorship from Cambridge Primary through Secondary and Advanced.',
    pillars: [
      'Individual mentorship in small groups of up to 15 students',
      'Termly progress reports and continuous assessment',
      'Ethical formation rooted in Christian values and academic discipline',
    ],
    outcomes: [
      'Cambridge qualifications recognised by universities worldwide',
      'Strong mastery across English, Mathematics, Sciences, and Humanities',
    ],
  },
  {
    id: 'ingles-todos-niveis',
    code: '02',
    title: 'English Language Programme – All Levels',
    subtitle: 'General, Academic & Corporate English',
    audience: 'Students, Professionals & Corporate Teams',
    description:
      'Communicative language instruction structured from A1 to C1, preparing students and Angolan corporate professionals to operate fluently in technical and multinational environments.',
    pillars: [
      'Diagnostic placement test upon admission',
      'Intensive speaking, technical writing, and listening practice',
      'Industry vocabulary tailored for oil & gas, HSE, and management',
    ],
    outcomes: [
      'Readiness for international NEBOSH, IOSH, and Cambridge exams',
      'Clear executive communication in reports and meetings',
    ],
  },
  {
    id: 'informatica-competencias',
    code: '03',
    title: 'IT & Digital Productivity Skills',
    subtitle: 'Hands-On Practical Computer Training',
    audience: 'Youth, Self-Sponsored Candidates & Staff',
    description:
      'Equipped computer laboratories focused on practical digital productivity, spreadsheet analysis, document preparation, and collaborative workplace tools.',
    pillars: [
      'Hands-on workstation classes with real office scenarios',
      'Document formatting, spreadsheet modelling, and presentations',
      'Digital literacy and safe workplace IT practices',
    ],
    outcomes: [
      'Immediate job readiness for administrative and technical roles',
      'Practical certificate issued by GWITC Angola',
    ],
  },
  {
    id: 'admissao-flexivel',
    code: '04',
    title: '4-Step Admissions & Flexible Payment Plans',
    subtitle: 'Transparent Access for Families & Companies',
    audience: 'Self-Sponsored & Corporate Sponsorships',
    description:
      'Streamlined admissions from initial inquiry to class start, featuring full or instalment payment plans and corporate group benefits.',
    pillars: [
      '1. Inquiry & registration · 2. Level assessment & leadership interview',
      '3. Document submission & tuition · 4. Start classes on the academic calendar',
      '5% corporate discount for every three sponsored trainees',
    ],
    outcomes: [
      'Accurate placement of every student or trainee in the right cohort',
      'Administrative clarity and ongoing support for families',
    ],
  },
];

export function getLearningTracks(lang: Language): LearningTrack[] {
  return lang === 'en' ? LEARNING_SYSTEM_TRACKS_EN : LEARNING_SYSTEM_TRACKS;
}

export type CourseCategory = 'all' | 'nebosh' | 'iosh-osha' | 'industrial' | 'skills';

export interface TrainingCourse {
  id: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  title: string;
  accreditation: string;
  duration: string;
  modality: string;
  summary: string;
  modules: string[];
}

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    id: 'nebosh-igc',
    category: 'nebosh',
    categoryLabel: 'Saúde e Segurança · NEBOSH',
    title: 'NEBOSH International General Certificate (IGC)',
    accreditation: 'NEBOSH UK · Parceiro Green World Group',
    duration: '10 a 12 dias intensivos',
    modality: 'Presencial & Corporativo',
    summary:
      'Qualificação internacional de referência em Gestão de Saúde e Segurança Ocupacional para profissionais, supervisores e gestores de HSE em Angola.',
    modules: [
      'IG1: Gestão de Saúde e Segurança Ocupacional',
      'IG2: Avaliação Prática de Riscos no Local de Trabalho',
      'Controlo de perigos físicos, químicos, eléctricos e ergonómicos',
    ],
  },
  {
    id: 'irca-auditoria',
    category: 'nebosh',
    categoryLabel: 'Auditoria e Gestão',
    title: 'IRCA Lead Auditor & Internal Auditor Training',
    accreditation: 'IRCA · Análise de Causa Raiz & Auditoria',
    duration: '5 dias',
    modality: 'Presencial · Luanda / Regional',
    summary:
      'Formação especializada em auditoria de sistemas de gestão, investigação de causa raiz de incidentes (IRCA) e conformidade operacional.',
    modules: [
      'Planeamento, condução e relato de auditorias internas e externas',
      'Incident Root Cause Analysis (IRCA) e acções correctivas',
      'Avaliação de conformidade e melhoria contínua HSE',
    ],
  },
  {
    id: 'iosh-managing-safely',
    category: 'iosh-osha',
    categoryLabel: 'IOSH & OSHA',
    title: 'IOSH Managing Safely',
    accreditation: 'IOSH UK Certified',
    duration: '3 a 4 dias',
    modality: 'Presencial / In-Company',
    summary:
      'Programa prático para gestores e chefes de equipa aplicarem boas práticas de segurança, controlo de riscos e liderança preventiva.',
    modules: [
      'Responsabilidades dos gestores na prevenção de riscos',
      'Identificação de perigos e matrizes de avaliação de risco',
      'Investigação de incidentes e medição de desempenho',
    ],
  },
  {
    id: 'osha-training',
    category: 'iosh-osha',
    categoryLabel: 'IOSH & OSHA',
    title: 'OSHA Occupational Safety & Health Training',
    accreditation: 'Padrões Internacionais OSHA',
    duration: '3 a 5 dias',
    modality: 'Presencial & Corporativo',
    summary:
      'Capacitação alinhada às normas OSHA para construção civil, indústria transformadora, energia e operações de campo.',
    modules: [
      'Protecção contra quedas, segurança eléctrica e EPI',
      'Comunicação de perigos químicos e escavações',
      'Inspecções operacionais e cultura de prevenção',
    ],
  },
  {
    id: 'offshore-ptw-lifting',
    category: 'industrial',
    categoryLabel: 'Petróleo & Offshore',
    title: 'Basic Offshore Awareness, Permit to Work & Lifting Operations',
    accreditation: 'Aprovado pelo MIREMPET',
    duration: '2 a 4 dias por módulo',
    modality: 'Teórico + Campo Prático',
    summary:
      'Cursos técnicos essenciais para o sector petrolífero e marítimo em Angola, abrangendo operações de elevação, escavação e autorizações de trabalho.',
    modules: [
      'Basic Offshore Awareness & protocolos de segurança marítima',
      'Permit to Work (PTW) & Ground Disturbance',
      'Lifting Operations e sinalização segura de cargas',
    ],
  },
  {
    id: 'height-confined-space',
    category: 'industrial',
    categoryLabel: 'Segurança Industrial',
    title: 'Working at Height & Confined Space Entry',
    accreditation: 'Aprovado pelo MIREMPET',
    duration: '2 a 3 dias',
    modality: 'Prático em Campo',
    summary:
      'Treinamento intensivo para trabalhos em altura e entrada segura em espaços confinados, incluindo resgate e monitorização atmosférica.',
    modules: [
      'Working at Height: selecção e inspecção de arneses e linhas de vida',
      'Confined Space Entry: testes de gases e vigia de segurança',
      'Procedimentos de emergência e evacuação vertical',
    ],
  },
  {
    id: 'fire-hazwoper-moc',
    category: 'industrial',
    categoryLabel: 'Emergência & Process Safety',
    title: 'Basic Fire Fighting, HAZWOPER & Management of Change',
    accreditation: 'Aprovado pelo MIREMPET',
    duration: '2 a 5 dias',
    modality: 'Prático & Corporativo',
    summary:
      'Preparação para resposta a incêndios, manuseamento de substâncias perigosas (HAZWOPER), segurança na condução, esmerilagem e Gestão de Mudança.',
    modules: [
      'Basic Fire Fighting & uso prático de extintores',
      'HAZWOPER, Driving Safety & Grinding Safety',
      'Management of Change (MoC) in Process Safety, Risk Assessment & Accident Investigation',
    ],
  },
  {
    id: 'english-computer-training',
    category: 'skills',
    categoryLabel: 'Línguas & Informática',
    title: 'English Course (Todos os Níveis) & Computer Training',
    accreditation: 'Certificação GWITC Angola',
    duration: 'Ciclos modulares trimestrais',
    modality: 'Presencial · Todos os Campus',
    summary:
      'Formação prática em língua inglesa e informática empresarial para estudantes auto-patrocinados e equipas corporativas.',
    modules: [
      'Inglês Geral e Técnico (Iniciante a Avançado)',
      'Informática Empresarial e Folhas de Cálculo',
      'Comunicação Profissional e Elaboração de Relatórios',
    ],
  },
];

export const TRAINING_COURSES_EN: TrainingCourse[] = [
  {
    id: 'nebosh-igc',
    category: 'nebosh',
    categoryLabel: 'Health & Safety · NEBOSH',
    title: 'NEBOSH International General Certificate (IGC)',
    accreditation: 'NEBOSH UK · Green World Group Partner',
    duration: '10 to 12 intensive days',
    modality: 'In-Person & Corporate',
    summary:
      'Globally respected qualification in Occupational Health & Safety Management for HSE professionals, supervisors, and managers in Angola.',
    modules: [
      'IG1: Management of Health and Safety',
      'IG2: Practical Workplace Risk Assessment',
      'Control of physical, chemical, electrical, and ergonomic hazards',
    ],
  },
  {
    id: 'irca-auditoria',
    category: 'nebosh',
    categoryLabel: 'Auditing & Management',
    title: 'IRCA Lead Auditor & Internal Auditor Training',
    accreditation: 'IRCA · Root Cause Analysis & Auditing',
    duration: '5 days',
    modality: 'In-Person · Luanda / Regional',
    summary:
      'Specialist training in management system auditing, incident root cause analysis (IRCA), and operational HSE compliance.',
    modules: [
      'Planning, conducting, and reporting internal & external audits',
      'Incident Root Cause Analysis (IRCA) and corrective actions',
      'Compliance verification and continuous HSE improvement',
    ],
  },
  {
    id: 'iosh-managing-safely',
    category: 'iosh-osha',
    categoryLabel: 'IOSH & OSHA',
    title: 'IOSH Managing Safely',
    accreditation: 'IOSH UK Certified',
    duration: '3 to 4 days',
    modality: 'In-Person / In-Company',
    summary:
      'Practical programme equipping managers and team supervisors with risk control methods, hazard assessment, and safety leadership.',
    modules: [
      'Managerial accountability in workplace safety',
      'Hazard identification and risk matrix scoring',
      'Incident investigation and safety performance measurement',
    ],
  },
  {
    id: 'osha-training',
    category: 'iosh-osha',
    categoryLabel: 'IOSH & OSHA',
    title: 'OSHA Occupational Safety & Health Training',
    accreditation: 'International OSHA Standards',
    duration: '3 to 5 days',
    modality: 'In-Person & Corporate',
    summary:
      'Training aligned with OSHA standards for construction, manufacturing, energy, and field engineering operations.',
    modules: [
      'Fall protection, electrical safety, and PPE compliance',
      'Hazard communication and excavation safety',
      'Site inspections and preventive safety culture',
    ],
  },
  {
    id: 'offshore-ptw-lifting',
    category: 'industrial',
    categoryLabel: 'Oil & Gas · Offshore',
    title: 'Basic Offshore Awareness, Permit to Work & Lifting Operations',
    accreditation: 'MIREMPET Approved',
    duration: '2 to 4 days per module',
    modality: 'Classroom + Field Practice',
    summary:
      'Essential technical modules for Angola’s oil, gas, and maritime sector covering lifting operations, ground disturbance, and work permits.',
    modules: [
      'Basic Offshore Awareness & maritime safety protocols',
      'Permit to Work (PTW) & Ground Disturbance',
      'Lifting Operations and safe load signalling',
    ],
  },
  {
    id: 'height-confined-space',
    category: 'industrial',
    categoryLabel: 'Industrial Safety',
    title: 'Working at Height & Confined Space Entry',
    accreditation: 'MIREMPET Approved',
    duration: '2 to 3 days',
    modality: 'Hands-On Field Training',
    summary:
      'Intensive practical training for elevated work and safe confined space entry, including gas testing and rescue procedures.',
    modules: [
      'Working at Height: harness inspection and lifeline systems',
      'Confined Space Entry: atmospheric gas monitoring & standby watch',
      'Emergency response and vertical rescue drills',
    ],
  },
  {
    id: 'fire-hazwoper-moc',
    category: 'industrial',
    categoryLabel: 'Emergency & Process Safety',
    title: 'Basic Fire Fighting, HAZWOPER & Management of Change',
    accreditation: 'MIREMPET Approved',
    duration: '2 to 5 days',
    modality: 'Practical & Corporate',
    summary:
      'Preparedness for fire response, hazardous waste operations (HAZWOPER), driving safety, grinding safety, and Management of Change.',
    modules: [
      'Basic Fire Fighting & live extinguisher handling',
      'HAZWOPER, Driving Safety & Grinding Safety',
      'Management of Change (MoC) in Process Safety & Accident Investigation',
    ],
  },
  {
    id: 'english-computer-training',
    category: 'skills',
    categoryLabel: 'Languages & IT',
    title: 'English Course (All Levels) & Computer Training',
    accreditation: 'GWITC Angola Certified',
    duration: 'Termly modular cycles',
    modality: 'In-Person · All Campuses',
    summary:
      'Practical English language and business IT training designed for self-sponsored learners and corporate teams.',
    modules: [
      'General and Technical English (Beginner to Advanced)',
      'Business Computing and Spreadsheet Analysis',
      'Professional Communication and Report Writing',
    ],
  },
];

export function getTrainingCourses(lang: Language): TrainingCourse[] {
  return lang === 'en' ? TRAINING_COURSES_EN : TRAINING_COURSES;
}

export type PortfolioCategory = 'all' | 'cerimonias' | 'pratica' | 'corporativo' | 'academia';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  title: string;
  caption: string;
  date: string;
  location: string;
  image?: string;
  highlightStat?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'agape-students-fb',
    category: 'academia',
    categoryLabel: 'Vida Académica · Facebook Oficial',
    title: 'Estudantes da Green-Ward International School · Centro Cambridge AO005',
    caption:
      'Registo oficial da nossa comunidade académica no Kilamba: estudantes do programa Cambridge International (Centro AO005) representando a excelência escolar, disciplina e valores cristãos da instituição.',
    date: 'Comunidade GWITC',
    location: 'Xyami do Kilamba, Luanda',
    image: GWITC_IMAGES.fbShowcase,
  },
  {
    id: 'campus-kilamba-photo-1',
    category: 'academia',
    categoryLabel: 'Campus Kilamba · Registo Oficial',
    title: 'Instalações Green-Ward International School no Kilamba',
    caption:
      'Registo fotográfico directo do campus sede no Kilamba (Centro Cambridge AO005), acolhendo diariamente alunos e equipas corporativas.',
    date: 'Campus Sede',
    location: 'Centralidade do Kilamba, Luanda',
    image: GWITC_IMAGES.campusPhoto1,
  },
  {
    id: 'campus-kilamba-photo-2',
    category: 'academia',
    categoryLabel: 'Campus Kilamba · Vida Escolar',
    title: 'Ambiente Escolar & Espaços de Convivência AGAPE',
    caption:
      'Espaços internos do colégio Green-Ward International School junto ao Xyami Kilamba, preparados para ensino bilíngue em turmas reduzidas.',
    date: 'Campus Sede',
    location: 'Rua das Alfândegas, Kilamba',
    image: GWITC_IMAGES.campusPhoto2,
  },
  {
    id: 'grad-2026',
    category: 'cerimonias',
    categoryLabel: 'Cerimónias & Certificados',
    title: 'Entrega de Certificados Internacionais NEBOSH & IOSH',
    caption:
      'Mais uma turma concluída com distinção em Luanda. Profissionais angolanos preparados para liderar padrões internacionais de segurança ocupacional nos sectores petrolífero, industrial e de construção.',
    date: 'Novembro 2026',
    location: 'Kilamba, Luanda',
    image: GWITC_IMAGES.graduation,
  },
  {
    id: 'fire-drill-2026',
    category: 'pratica',
    categoryLabel: 'Treinamento Prático',
    title: 'Simulado Prático de Combate a Incêndios & Emergência',
    caption:
      'Instrução de campo em Basic Fire Fighting com manuseamento real de extintores, controlo de focos de incêndio e protocolos de evacuação segura para equipas industriais.',
    date: 'Outubro 2026',
    location: 'Centro de Treinamento GWITC',
    image: GWITC_IMAGES.fireDrill,
  },
  {
    id: 'hse-inspection-2026',
    category: 'pratica',
    categoryLabel: 'Treinamento Prático',
    title: 'Auditoria Prática de Segurança Industrial & Bloqueio',
    caption:
      'Sessão aplicada de Permit to Work, bloqueio de válvulas e avaliação de riscos industriais conduzida por instrutores certificados Green World Group.',
    date: 'Setembro 2026',
    location: 'Luanda, Angola',
    image: GWITC_IMAGES.hseTraining,
  },
  {
    id: 'corporate-iso-2026',
    category: 'corporativo',
    categoryLabel: 'Workshops Corporativos',
    title: 'Seminário Executivo de Gestão de Risco & Auditoria IRCA',
    caption:
      'Capacitação corporativa para supervisores e gestores sobre matrizes de probabilidade/severidade, prevenção de acidentes e conformidade MIREMPET.',
    date: 'Agosto 2026',
    location: 'Luanda, Angola',
    image: GWITC_IMAGES.corporateSeminar,
  },
  {
    id: 'bilingual-lab-2026',
    category: 'academia',
    categoryLabel: 'Vida Académica · AGAPE',
    title: 'Aprendizagem Bilíngue Cambridge & Competências Digitais',
    caption:
      'Estudantes e jovens em sessões interactivas de Inglês e Informática nas instalações da Green Ward International junto ao Xyami Kilamba.',
    date: 'Julho 2026',
    location: 'Campus Kilamba · AO005',
    image: GWITC_IMAGES.learningLab,
  },
  {
    id: 'campus-luanda-2026',
    category: 'academia',
    categoryLabel: 'Vida Académica · AGAPE',
    title: 'Sede GWITC & Escola Internacional AGAPE em Luanda',
    caption:
      'Infraestrutura moderna preparada para receber turmas Cambridge (até 15 alunos), exames internacionais e formações corporativas de segunda a sexta-feira.',
    date: '2026',
    location: 'Entrada do Xyami Kilamba',
    image: GWITC_IMAGES.heroCampus,
  },
  {
    id: 'offshore-prep-highlight',
    category: 'pratica',
    categoryLabel: 'Treinamento Prático',
    title: 'Programa Contínuo de Segurança Offshore & Trabalho em Altura',
    caption:
      'Turmas mensais para profissionais em operações marítimas, Lifting Operations e espaços confinados, com foco rigoroso em prevenção de acidentes.',
    date: 'Ciclo Contínuo 2026',
    location: 'Luanda · Huambo · Lubango · Benguela',
    highlightStat: 'Desde 2011 em Angola',
  },
  {
    id: 'corporate-partnerships-highlight',
    category: 'corporativo',
    categoryLabel: 'Formação para Empresas',
    title: 'Formação In-Company com Desconto Corporativo (5% a cada 3 Formandos)',
    caption:
      'Planos de formação personalizados para empresas com aprovação MIREMPET, propostas emitidas em 24 horas e certificação internacional reconhecida.',
    date: 'Parcerias Corporativas',
    location: '4 Províncias de Angola',
    highlightStat: 'Aprovação MIREMPET & Green World Group',
  },
];

export const PORTFOLIO_ITEMS_EN: PortfolioItem[] = [
  {
    id: 'agape-students-fb',
    category: 'academia',
    categoryLabel: 'Academic Life · Official Facebook',
    title: 'Green-Ward International School Students · Cambridge Centre AO005',
    caption:
      'Official snapshot of our academic community in Kilamba: Cambridge International Pathway students (Centre AO005) embodying academic excellence, discipline, and Christian values.',
    date: 'GWITC Community',
    location: 'Xyami do Kilamba, Luanda',
    image: GWITC_IMAGES.fbShowcase,
  },
  {
    id: 'campus-kilamba-photo-1',
    category: 'academia',
    categoryLabel: 'Kilamba Campus · Official View',
    title: 'Green-Ward International School Campus Grounds in Kilamba',
    caption:
      'On-site campus view of our headquarters in Kilamba (Cambridge Centre AO005), welcoming students and corporate training delegations.',
    date: 'HQ Campus',
    location: 'Centralidade do Kilamba, Luanda',
    image: GWITC_IMAGES.campusPhoto1,
  },
  {
    id: 'campus-kilamba-photo-2',
    category: 'academia',
    categoryLabel: 'Kilamba Campus · School Life',
    title: 'AGAPE School Courtyard & Learning Environment',
    caption:
      'Inside the Green-Ward International School compound near Xyami Kilamba, tailored for bilingual learning in small cohorts.',
    date: 'HQ Campus',
    location: 'Rua das Alfândegas, Kilamba',
    image: GWITC_IMAGES.campusPhoto2,
  },
  {
    id: 'grad-2026',
    category: 'cerimonias',
    categoryLabel: 'Ceremonies & Certificates',
    title: 'NEBOSH & IOSH International Certificate Awards',
    caption:
      'Another graduating cohort celebrated with distinction in Luanda. Angolan professionals equipped to lead international occupational safety standards across oil & gas, industry, and construction.',
    date: 'November 2026',
    location: 'Kilamba, Luanda',
    image: GWITC_IMAGES.graduation,
  },
  {
    id: 'fire-drill-2026',
    category: 'pratica',
    categoryLabel: 'Practical Training',
    title: 'Live Fire Fighting & Emergency Response Drill',
    caption:
      'Hands-on field training in Basic Fire Fighting with live extinguisher handling, fire containment, and safe evacuation protocols for industrial teams.',
    date: 'October 2026',
    location: 'GWITC Training Ground',
    image: GWITC_IMAGES.fireDrill,
  },
  {
    id: 'hse-inspection-2026',
    category: 'pratica',
    categoryLabel: 'Practical Training',
    title: 'Practical Industrial Safety & Lockout Audit',
    caption:
      'Applied session on Permit to Work, valve lockout/tagout, and industrial hazard evaluation led by certified Green World Group instructors.',
    date: 'September 2026',
    location: 'Luanda, Angola',
    image: GWITC_IMAGES.hseTraining,
  },
  {
    id: 'corporate-iso-2026',
    category: 'corporativo',
    categoryLabel: 'Corporate Workshops',
    title: 'Executive Seminar on Risk Management & IRCA Auditing',
    caption:
      'Corporate briefing for supervisors and managers on likelihood/severity matrices, incident prevention, and MIREMPET regulatory alignment.',
    date: 'August 2026',
    location: 'Luanda, Angola',
    image: GWITC_IMAGES.corporateSeminar,
  },
  {
    id: 'bilingual-lab-2026',
    category: 'academia',
    categoryLabel: 'Academic Life · AGAPE',
    title: 'Cambridge Bilingual Learning & Digital Skills Lab',
    caption:
      'Students and young learners engaged in interactive English and computer workshops at Green Ward International near Xyami Kilamba.',
    date: 'July 2026',
    location: 'Kilamba Campus · AO005',
    image: GWITC_IMAGES.learningLab,
  },
  {
    id: 'campus-luanda-2026',
    category: 'academia',
    categoryLabel: 'Academic Life · AGAPE',
    title: 'GWITC Headquarters & AGAPE International School in Luanda',
    caption:
      'Modern campus designed for small Cambridge cohorts (up to 15 students), international exam sessions, and corporate training Monday to Friday.',
    date: '2026',
    location: 'Xyami Kilamba Entrance',
    image: GWITC_IMAGES.heroCampus,
  },
  {
    id: 'offshore-prep-highlight',
    category: 'pratica',
    categoryLabel: 'Practical Training',
    title: 'Continuous Offshore Safety & Working at Height Programme',
    caption:
      'Monthly cohorts for professionals in maritime operations, Lifting Operations, and confined space entry with strict accident prevention standards.',
    date: 'Ongoing 2026 Cycle',
    location: 'Luanda · Huambo · Lubango · Benguela',
    highlightStat: 'Operating in Angola Since 2011',
  },
  {
    id: 'corporate-partnerships-highlight',
    category: 'corporativo',
    categoryLabel: 'Corporate Training',
    title: 'In-Company Training with Corporate Discount (5% per 3 Trainees)',
    caption:
      'Custom training plans with MIREMPET approval, proposals delivered within 24 hours, and internationally accredited certification.',
    date: 'Corporate Partnerships',
    location: '4 Provinces Across Angola',
    highlightStat: 'MIREMPET Approved & Green World Group',
  },
];

export function getPortfolioItems(lang: Language): PortfolioItem[] {
  return lang === 'en' ? PORTFOLIO_ITEMS_EN : PORTFOLIO_ITEMS;
}

export interface AcademicCalendarEntry {
  period: string;
  title: string;
  dates: string;
  category: string;
}

export const ACADEMIC_CALENDAR: AcademicCalendarEntry[] = [
  {
    period: 'I Trimestre',
    title: 'Abertura Letiva Cambridge (AGAPE) & Inglês/Informática',
    dates: '02 Fev – 30 Abr',
    category: 'Escola',
  },
  {
    period: 'Ciclo HSE',
    title: 'Exames e Turmas NEBOSH IGC, IOSH & OSHA',
    dates: 'Mensal (1ª e 3ª Sem.)',
    category: 'Formação',
  },
  {
    period: 'II Trimestre',
    title: 'Avaliações Intermédias & Formação Corporativa',
    dates: '11 Mai – 07 Ago',
    category: 'Escola',
  },
  {
    period: 'III Trimestre',
    title: 'Exames Finais Cambridge, IRCA & Cerimónias',
    dates: '07 Set – 04 Dez',
    category: 'Geral',
  },
];

export const ACADEMIC_CALENDAR_EN: AcademicCalendarEntry[] = [
  {
    period: 'Term I',
    title: 'Cambridge Academic Opening (AGAPE) & English/IT',
    dates: '02 Feb – 30 Apr',
    category: 'School',
  },
  {
    period: 'HSE Cycle',
    title: 'NEBOSH IGC, IOSH & OSHA Cohorts & Exams',
    dates: 'Monthly (1st & 3rd Wk)',
    category: 'Training',
  },
  {
    period: 'Term II',
    title: 'Mid-Year Assessments & Corporate Training',
    dates: '11 May – 07 Aug',
    category: 'School',
  },
  {
    period: 'Term III',
    title: 'Cambridge Final Exams, IRCA & Graduation',
    dates: '07 Sep – 04 Dec',
    category: 'General',
  },
];

export function getAcademicCalendar(lang: Language): AcademicCalendarEntry[] {
  return lang === 'en' ? ACADEMIC_CALENDAR_EN : ACADEMIC_CALENDAR;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  fullText: string;
  image: string;
  category: string;
  location: string;
}

export const GWITC_NEWS: NewsItem[] = [
  {
    id: 'news-ao005-cambridge',
    date: '15 DEZEMBRO 2026',
    title: 'Estudantes da Green-Ward (Centro AO005) destacam-se no ciclo Cambridge',
    excerpt:
      'Turmas reduzidas de até 15 alunos no Kilamba alcançam resultados de excelência nos exames internacionais Cambridge Primary e Secondary.',
    fullText:
      'A comunidade académica da Green-Ward International School / AGAPE Christian Academy encerrou mais um período letivo com avaliações de destaque em Língua Inglesa, Matemática e Ciências. Como Centro Cambridge oficial AO005 em Angola, o acompanhamento individualizado e os valores cristãos continuam a preparar os estudantes para universidades globais.',
    image: GWITC_IMAGES.fbShowcase,
    category: 'Academia Cambridge · AO005',
    location: 'Kilamba, Luanda',
  },
  {
    id: 'news-nebosh-graduation',
    date: '20 NOVEMBRO 2026',
    title: 'Nova turma certificada em NEBOSH IGC & IOSH Managing Safely em Luanda',
    excerpt:
      'Profissionais dos sectores petrolífero, industrial e construção concluem com distinção a formação internacional acreditada com o Green World Group.',
    fullText:
      'Mais de 30 supervisores e especialistas de Saúde e Segurança Ocupacional receberam os seus diplomas internacionais após concluírem as unidades IG1 e IG2 em Luanda. A qualificação reforça a capacidade técnica nacional alinhada às exigências do MIREMPET e normas internacionais HSE.',
    image: GWITC_IMAGES.graduation,
    category: 'Certificações HSE',
    location: 'Campus Sede · Luanda',
  },
  {
    id: 'news-mirempet-drill',
    date: '04 NOVEMBRO 2026',
    title: 'Simulado prático de combate a incêndios e resgate industrial no Kilamba',
    excerpt:
      'Equipas corporativas participam em treinos reais de Basic Fire Fighting, Permit to Work e entrada segura em espaços confinados.',
    fullText:
      'Durante três dias intensivos de treino prático em campo, equipas corporativas de empresas parceiras testaram protocolos de emergência, utilização de extintores, medição atmosférica e evacuação vertical sob orientação de instrutores acreditados.',
    image: GWITC_IMAGES.fireDrill,
    category: 'Segurança Industrial',
    location: 'Centro Prático GWITC',
  },
  {
    id: 'news-corporate-irca',
    date: '18 OUTUBRO 2026',
    title: 'Seminário Executivo de Auditoria IRCA e Gestão de Mudança (MoC)',
    excerpt:
      'Gestores de operações e directores de HSE reúnem-se para actualizar metodologias de investigação de causa raiz e mitigação de risco.',
    fullText:
      'O seminário executivo reuniu quadros técnicos de Luanda, Benguela, Huambo e Lubango para analisar casos reais da indústria energética e de engenharia, promovendo culturas preventivas e planos in-company com condições especiais para grupos.',
    image: GWITC_IMAGES.corporateSeminar,
    category: 'Formação Corporativa',
    location: 'Luanda & Regionais',
  },
];

export const GWITC_NEWS_EN: NewsItem[] = [
  {
    id: 'news-ao005-cambridge',
    date: '15 DECEMBER 2026',
    title: 'Green-Ward Students (Centre AO005) Shine in Cambridge Assessments',
    excerpt:
      'Small classes of up to 15 students in Kilamba achieve top international results across Cambridge Primary and Secondary examinations.',
    fullText:
      'Students at Green-Ward International School / AGAPE Christian Academy closed the academic term with standout results in English, Mathematics, and Sciences. As official Cambridge Centre AO005 in Angola, individual mentorship and Christian values continue preparing learners for top global universities.',
    image: GWITC_IMAGES.fbShowcase,
    category: 'Cambridge Academy · AO005',
    location: 'Kilamba, Luanda',
  },
  {
    id: 'news-nebosh-graduation',
    date: '20 NOVEMBER 2026',
    title: 'New Cohort Certified in NEBOSH IGC & IOSH Managing Safely in Luanda',
    excerpt:
      'Professionals from oil & gas, manufacturing, and construction graduate with distinction in partnership with Green World Group.',
    fullText:
      'Over 30 Occupational Health & Safety specialists received internationally recognised certifications after completing IG1 and IG2 units in Luanda, strengthening national HSE leadership aligned with MIREMPET standards.',
    image: GWITC_IMAGES.graduation,
    category: 'HSE Certifications',
    location: 'HQ Campus · Luanda',
  },
  {
    id: 'news-mirempet-drill',
    date: '04 NOVEMBER 2026',
    title: 'Live Fire Fighting & Confined Space Industrial Drill in Kilamba',
    excerpt:
      'Corporate safety teams complete hands-on Basic Fire Fighting, Permit to Work, and gas monitoring field exercises.',
    fullText:
      'Over three intensive days of practical field sessions, partner corporate teams executed live extinguisher drills, atmospheric gas checks, and emergency vertical rescue procedures led by accredited instructors.',
    image: GWITC_IMAGES.fireDrill,
    category: 'Industrial Safety',
    location: 'GWITC Field Ground',
  },
  {
    id: 'news-corporate-irca',
    date: '18 OCTOBER 2026',
    title: 'Executive Seminar on IRCA Auditing & Management of Change (MoC)',
    excerpt:
      'Operations managers and HSE directors gather to sharpen root cause analysis and operational risk mitigation frameworks.',
    fullText:
      'Our executive seminar brought together specialists from Luanda, Benguela, Huambo, and Lubango to inspect real energy and construction case studies while structuring tailored in-company safety programmes.',
    image: GWITC_IMAGES.corporateSeminar,
    category: 'Corporate Training',
    location: 'Luanda & Regional',
  },
];

export function getNewsItems(lang: Language): NewsItem[] {
  return lang === 'en' ? GWITC_NEWS_EN : GWITC_NEWS;
}

export interface EventItem {
  id: string;
  dateBadge: string;
  badgeTone: 'green' | 'gold';
  timeLabel: string;
  title: string;
  location: string;
  description: string;
  image: string;
}

export const GWITC_EVENTS: EventItem[] = [
  {
    id: 'ev-open-day',
    dateBadge: 'HOJE',
    badgeTone: 'green',
    timeLabel: '09H00 – 16H00',
    title: 'Dia Aberto · Admissões AGAPE 2027',
    location: 'Campus Kilamba (Centro AO005)',
    description:
      'Visite as salas de aula até 15 alunos, realize o teste diagnóstico de inglês e converse com a direcção pedagógica sobre o currículo Cambridge.',
    image: GWITC_IMAGES.fbShowcase,
  },
  {
    id: 'ev-nebosh-cohort',
    dateBadge: '18 DEZ',
    badgeTone: 'gold',
    timeLabel: '08H30 – 17H00',
    title: 'Turma Intensiva NEBOSH IGC',
    location: 'Luanda · Sede Xyami Kilamba',
    description:
      'Nova edição presencial do certificado internacional NEBOSH com preparação completa para exames IG1 e avaliação prática IG2. Desconto de 5% para grupos.',
    image: GWITC_IMAGES.hseTraining,
  },
  {
    id: 'ev-fire-emergency',
    dateBadge: '08 JAN',
    badgeTone: 'green',
    timeLabel: '08H30 – 13H30',
    title: 'Workshop Prático: Combate a Incêndios',
    location: 'Centro de Treinamento GWITC',
    description:
      'Sessão prática em campo aprovada pelo MIREMPET cobrindo extintores, resposta inicial a incêndios e evacuação segura em instalações industriais.',
    image: GWITC_IMAGES.fireDrill,
  },
  {
    id: 'ev-english-diagnostic',
    dateBadge: '15 JAN',
    badgeTone: 'gold',
    timeLabel: '10H00 – 17H00',
    title: 'Nivelamento de Inglês & Informática',
    location: 'Luanda · Huambo · Lubango · Benguela',
    description:
      'Sessões de avaliação gratuita para ingresso nos módulos de Inglês (A1 a C1) e Informática Empresarial nas quatro províncias.',
    image: GWITC_IMAGES.learningLab,
  },
  {
    id: 'ev-corporate-briefing',
    dateBadge: '22 JAN',
    badgeTone: 'green',
    timeLabel: '14H00 – 17H30',
    title: 'Encontro Corporativo HSE & IOSH',
    location: 'Auditório GWITC · Kilamba',
    description:
      'Apresentação de planos anuais de formação corporativa para empresas de energia, construção e logística com propostas em 24 horas.',
    image: GWITC_IMAGES.corporateSeminar,
  },
  {
    id: 'ev-graduation-gala',
    dateBadge: '02 FEV',
    badgeTone: 'gold',
    timeLabel: '09H30 – 13H00',
    title: 'Abertura Letiva & Entrega de Diplomas',
    location: 'Escola Internacional AGAPE · AO005',
    description:
      'Cerimónia oficial de início do I Trimestre letivo Cambridge e entrega de certificados aos formandos aprovados nos ciclos anteriores.',
    image: GWITC_IMAGES.graduation,
  },
];

export const GWITC_EVENTS_EN: EventItem[] = [
  {
    id: 'ev-open-day',
    dateBadge: 'TODAY',
    badgeTone: 'green',
    timeLabel: '09H00 – 16H00',
    title: 'Open Day · AGAPE 2027 Admissions',
    location: 'Kilamba Campus (Centre AO005)',
    description:
      'Tour our 15-student classrooms, take an English diagnostic placement test, and meet academic directors regarding the Cambridge International Pathway.',
    image: GWITC_IMAGES.fbShowcase,
  },
  {
    id: 'ev-nebosh-cohort',
    dateBadge: '18 DEC',
    badgeTone: 'gold',
    timeLabel: '08H30 – 17H00',
    title: 'NEBOSH IGC Intensive Cohort',
    location: 'Luanda · Xyami Kilamba HQ',
    description:
      'In-person edition of the globally recognised NEBOSH International General Certificate covering IG1 theory and IG2 practical assessment. 5% group discount.',
    image: GWITC_IMAGES.hseTraining,
  },
  {
    id: 'ev-fire-emergency',
    dateBadge: '08 JAN',
    badgeTone: 'green',
    timeLabel: '08H30 – 13H30',
    title: 'Hands-On Basic Fire Fighting Drill',
    location: 'GWITC Practical Training Ground',
    description:
      'MIREMPET-approved field session covering extinguisher handling, fire containment, and emergency evacuation procedures for industrial personnel.',
    image: GWITC_IMAGES.fireDrill,
  },
  {
    id: 'ev-english-diagnostic',
    dateBadge: '15 JAN',
    badgeTone: 'gold',
    timeLabel: '10H00 – 17H00',
    title: 'English & IT Placement Sessions',
    location: 'Luanda · Huambo · Lubango · Benguela',
    description:
      'Diagnostic placement testing for entry into English Language (A1 to C1) and Business Computing modules across all four campuses.',
    image: GWITC_IMAGES.learningLab,
  },
  {
    id: 'ev-corporate-briefing',
    dateBadge: '22 JAN',
    badgeTone: 'green',
    timeLabel: '14H00 – 17H30',
    title: 'Corporate HSE & IOSH Briefing',
    location: 'GWITC Auditorium · Kilamba',
    description:
      'Annual corporate training briefing for energy, construction, and logistics partners featuring tailored proposals delivered within 24 hours.',
    image: GWITC_IMAGES.corporateSeminar,
  },
  {
    id: 'ev-graduation-gala',
    dateBadge: '02 FEB',
    badgeTone: 'gold',
    timeLabel: '09H30 – 13H00',
    title: 'Term Opening & Certificate Awards',
    location: 'AGAPE International School · AO005',
    description:
      'Official Cambridge Term I convocation and international certificate ceremony honouring recent graduates.',
    image: GWITC_IMAGES.graduation,
  },
];

export function getEventsItems(lang: Language): EventItem[] {
  return lang === 'en' ? GWITC_EVENTS_EN : GWITC_EVENTS;
}

export interface DiscoverExploreItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const DISCOVER_EXPLORE_ITEMS: DiscoverExploreItem[] = [
  {
    id: 'pre-escolar',
    title: 'PRÉ-ESCOLAR · AGAPE',
    description:
      'Espaço acolhedor dos 5 aos 6 anos onde as crianças desenvolvem curiosidade, competências socioemocionais e contacto inicial sólido com a língua inglesa.',
    image: GWITC_IMAGES.fbShowcase,
    href: '/sistema-de-aprendizagem#agape-school',
  },
  {
    id: 'primeiro-ciclo',
    title: '1.º CICLO · PRIMARY',
    description:
      'Educação de qualidade assente no currículo Cambridge Primary, com turmas reduzidas até 15 alunos e forte componente de Inglês, Matemática e Ciências.',
    image: GWITC_IMAGES.learningLab,
    href: '/sistema-de-aprendizagem#disciplinas',
  },
  {
    id: 'secondary-igcse',
    title: 'SECUNDÁRIO · IGCSE',
    description:
      'Programa Cambridge Lower Secondary e IGCSE (Centro AO005), preparando adolescentes com rigor académico, pensamento crítico e valores cristãos.',
    image: GWITC_IMAGES.heroCampus,
    href: '/sistema-de-aprendizagem#disciplinas',
  },
  {
    id: 'cambridge-advanced',
    title: 'CAMBRIDGE ADVANCED',
    description:
      'AS & A Level orientados à preparação universitária internacional, consolidando domínio técnico e autonomia intelectual para estudantes dos 16 aos 19 anos.',
    image: GWITC_IMAGES.graduation,
    href: '/sistema-de-aprendizagem#matriculas',
  },
  {
    id: 'ingles-informatica',
    title: 'INGLÊS & INFORMÁTICA',
    description:
      'Ensino comunicativo de Inglês (A1 a C1) e laboratórios práticos de Informática Empresarial para estudantes, jovens e profissionais em Angola.',
    image: GWITC_IMAGES.corporateSeminar,
    href: '/sistema-de-aprendizagem',
  },
  {
    id: 'hse-profissional',
    title: 'FORMAÇÃO HSE & OFFSHORE',
    description:
      'Qualificações acreditadas NEBOSH, IOSH, OSHA e cursos aprovados pelo MIREMPET para equipas petrolíferas, industriais e de engenharia.',
    image: GWITC_IMAGES.hseTraining,
    href: '/treinamento-profissional',
  },
];

export const DISCOVER_EXPLORE_ITEMS_EN: DiscoverExploreItem[] = [
  {
    id: 'pre-escolar',
    title: 'EARLY YEARS · AGAPE',
    description:
      'A nurturing environment for ages 5–6 where young learners build curiosity, social confidence, and a strong early foundation in English.',
    image: GWITC_IMAGES.fbShowcase,
    href: '/sistema-de-aprendizagem#agape-school',
  },
  {
    id: 'primeiro-ciclo',
    title: 'CAMBRIDGE PRIMARY',
    description:
      'Quality primary schooling in small cohorts of up to 15 students, grounded in the official Cambridge Primary framework for English, Maths, and Science.',
    image: GWITC_IMAGES.learningLab,
    href: '/sistema-de-aprendizagem#disciplinas',
  },
  {
    id: 'secondary-igcse',
    title: 'SECONDARY & IGCSE',
    description:
      'Cambridge Lower Secondary and IGCSE pathway (Centre AO005), developing analytical thinking, bilingual fluency, and ethical Christian character.',
    image: GWITC_IMAGES.heroCampus,
    href: '/sistema-de-aprendizagem#disciplinas',
  },
  {
    id: 'cambridge-advanced',
    title: 'CAMBRIDGE ADVANCED',
    description:
      'AS & A Level university-preparatory schooling for ages 16–19, delivering subject depth recognised by top global universities.',
    image: GWITC_IMAGES.graduation,
    href: '/sistema-de-aprendizagem#matriculas',
  },
  {
    id: 'ingles-informatica',
    title: 'ENGLISH & IT SKILLS',
    description:
      'Communicative English instruction (A1 to C1) and practical computer labs built for students, graduates, and corporate employees across Angola.',
    image: GWITC_IMAGES.corporateSeminar,
    href: '/sistema-de-aprendizagem',
  },
  {
    id: 'hse-profissional',
    title: 'HSE & OFFSHORE TRAINING',
    description:
      'Accredited NEBOSH, IOSH, OSHA, and MIREMPET-approved technical qualifications tailored for Angola’s oil, gas, construction, and industrial sectors.',
    image: GWITC_IMAGES.hseTraining,
    href: '/treinamento-profissional',
  },
];

export function getDiscoverExploreItems(lang: Language): DiscoverExploreItem[] {
  return lang === 'en' ? DISCOVER_EXPLORE_ITEMS_EN : DISCOVER_EXPLORE_ITEMS;
}

export interface CollectionCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  ctaHref: string;
}

export const COLLECTION_COURSES: CollectionCardItem[] = [
  {
    id: 'course-english',
    title: 'Língua Inglesa (Todos os Níveis)',
    description:
      'Desenvolva fluência na fala, escuta e escrita técnica com turmas estruturadas do iniciante ao avançado (A1 a C1).',
    image: GWITC_IMAGES.learningLab,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-computer',
    title: 'Informática & Produtividade',
    description:
      'Aulas práticas em laboratório com foco em folhas de cálculo, elaboração documental e literacia digital empresarial.',
    image: GWITC_IMAGES.corporateSeminar,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-nebosh',
    title: 'NEBOSH IGC & Auditoria IRCA',
    description:
      'Certificação internacional britânica em Saúde e Segurança Ocupacional e análise de causa raiz para líderes de HSE.',
    image: GWITC_IMAGES.graduation,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-iosh-osha',
    title: 'IOSH Managing Safely & OSHA',
    description:
      'Normas internacionais de gestão preventiva de riscos para supervisores de obra, engenheiros e chefias operacionais.',
    image: GWITC_IMAGES.hseTraining,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-fire-safety',
    title: 'Combate a Incêndios & Emergência',
    description:
      'Treino prático em campo em Basic Fire Fighting, HAZWOPER e evacuação segura com equipamentos certificados.',
    image: GWITC_IMAGES.fireDrill,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-offshore',
    title: 'Segurança Offshore & Altura',
    description:
      'Módulos técnicos aprovados pelo MIREMPET cobrindo Permit to Work, Lifting Operations e espaços confinados.',
    image: GWITC_IMAGES.heroCampus,
    ctaHref: '/contacto#formulario',
  },
];

export const COLLECTION_COURSES_EN: CollectionCardItem[] = [
  {
    id: 'course-english',
    title: 'English Language (All Levels)',
    description:
      'Build spoken fluency, listening comprehension, and technical business writing from beginner through advanced (A1 to C1).',
    image: GWITC_IMAGES.learningLab,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-computer',
    title: 'Computer & IT Training',
    description:
      'Hands-on workstation classes focused on spreadsheets, executive documentation, and modern workplace digital productivity.',
    image: GWITC_IMAGES.corporateSeminar,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-nebosh',
    title: 'NEBOSH IGC & IRCA Auditing',
    description:
      'Internationally accredited UK occupational safety qualification and incident root cause auditing for HSE leaders.',
    image: GWITC_IMAGES.graduation,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-iosh-osha',
    title: 'IOSH Managing Safely & OSHA',
    description:
      'Practical global safety standards equipping supervisors, engineers, and site managers with preventive risk leadership.',
    image: GWITC_IMAGES.hseTraining,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-fire-safety',
    title: 'Fire Fighting & Emergency',
    description:
      'Live field drills in Basic Fire Fighting, HAZWOPER containment, and safe emergency evacuation protocols.',
    image: GWITC_IMAGES.fireDrill,
    ctaHref: '/contacto#formulario',
  },
  {
    id: 'course-offshore',
    title: 'Offshore & Working at Height',
    description:
      'MIREMPET-approved technical modules covering Permit to Work, Lifting Operations, and confined space entry.',
    image: GWITC_IMAGES.heroCampus,
    ctaHref: '/contacto#formulario',
  },
];

export const COLLECTION_CLASSES: CollectionCardItem[] = [
  {
    id: 'class-primary',
    title: 'Cambridge Primary (5–11 Anos)',
    description:
      'Turmas até 15 alunos (1.ª à 6.ª Classe) com base sólida em Inglês, Matemática, Ciências e educação com valores cristãos.',
    image: GWITC_IMAGES.fbShowcase,
    ctaHref: '/inscrever-se',
  },
  {
    id: 'class-secondary',
    title: 'Secondary & IGCSE (11–16 Anos)',
    description:
      'Da 7.ª à 11.ª Classe no Centro Cambridge AO005, preparando jovens com exames internacionais e orientação individual.',
    image: GWITC_IMAGES.heroCampus,
    ctaHref: '/inscrever-se',
  },
  {
    id: 'class-advanced',
    title: 'AS & A Level / Inglês & HSE',
    description:
      'Turmas pré-universitárias (16–19 anos), turmas modulares de Inglês & Informática e coortes executivas para empresas.',
    image: GWITC_IMAGES.graduation,
    ctaHref: '/inscrever-se',
  },
];

export const COLLECTION_CLASSES_EN: CollectionCardItem[] = [
  {
    id: 'class-primary',
    title: 'Cambridge Primary (Ages 5–11)',
    description:
      'Small classes of up to 15 students (Grades 1–6) building strong foundations in English, Maths, Science, and Christian values.',
    image: GWITC_IMAGES.fbShowcase,
    ctaHref: '/inscrever-se',
  },
  {
    id: 'class-secondary',
    title: 'Secondary & IGCSE (Ages 11–16)',
    description:
      'Grades 7–11 at Cambridge Centre AO005, preparing students through international examinations and close mentorship.',
    image: GWITC_IMAGES.heroCampus,
    ctaHref: '/inscrever-se',
  },
  {
    id: 'class-advanced',
    title: 'AS & A Level / English & HSE',
    description:
      'Pre-university cohorts (ages 16–19), modular English & IT evening classes, and corporate safety groups.',
    image: GWITC_IMAGES.graduation,
    ctaHref: '/inscrever-se',
  },
];

export function getCollectionCourses(lang: Language): CollectionCardItem[] {
  return lang === 'en' ? COLLECTION_COURSES_EN : COLLECTION_COURSES;
}

export function getCollectionClasses(lang: Language): CollectionCardItem[] {
  return lang === 'en' ? COLLECTION_CLASSES_EN : COLLECTION_CLASSES;
}


