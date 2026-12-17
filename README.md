# GWITC Angola – Escola Internacional Cambridge & Formação Profissional

Portal institucional e plataforma de admissões da **GWITC (Green Ward International Training & Consultancy)** e da **AGAPE Christian Academy (Green-Ward International School)** em Angola.

## Visão Geral do Projecto

Desde **2011**, a GWITC actua em Angola em parceria com o **Green World Group**, oferecendo dois pilares principais:

1. **Educação Internacional Cambridge (AGAPE Christian Academy · Centro AO005)**  
   Ensino bilíngue (Português / Inglês) com turmas reduzidas até 15 alunos nos percursos *Cambridge Primary*, *Lower Secondary*, *IGCSE* e *AS & A Level* (5 aos 19 anos / 1ª à 13ª Classe), com ligação directa ao directório oficial de verificação da **Cambridge International**.

2. **Formação Profissional & Segurança Industrial (Aprovada pelo MIREMPET)**  
   Certificações internacionais acreditadas — incluindo **NEBOSH IGC**, **IRCA Lead & Internal Auditor**, **IOSH Managing Safely**, **OSHA**, **Offshore & Lifting**, **Trabalho em Altura**, **HAZWOPER** — bem como cursos de **Inglês**, **Informática** e **Formação Corporativa In-Company** (com 5% de desconto corporativo a cada 3 formandos).

---

## Funcionalidades Principais

- **Interface Bilíngue (PT / EN):** Selector de idioma em tempo real na barra de navegação superior para Português e Inglês em todas as páginas.
- **Apresentação Institucional em Vídeo:** Secção inicial de boas-vindas com vídeo contínuo legendado, acesso rápido ao vídeo completo e card flutuante do próximo ciclo.
- **Navegação Transparente & Responsiva:** Barra superior dupla que transita suavemente de transparente para branco ao fazer scroll, com menu adaptativo e gaveta lateral para telemóveis e tablets.
- **Descobrir, Cursos, Turmas, Notícias & Eventos:** Secções dedicadas aos programas educativos, galeria de eventos em movimento contínuo e pré-visualização do portfólio (`@gwitc.angola` & Facebook).
- **Mapa Interactivo de Campus (`@vis.gl/react-google-maps`):** Localização exacta da sede na Centralidade do Kilamba (junto ao Xyami Kilamba, Luanda) e polos regionais de Huambo, Lubango e Benguela, com alternância entre vista de mapa/satélite e direcções directas.
- **Inscrição Online (`/inscrever-se`) & Contacto (`/contacto`):** Formulários dedicados com validação de *Bilhete de Identidade (BI)*, data de nascimento, classe e curso pretendido, com mascaramento de dados sensíveis.
- **Assistente Virtual & Handoff WhatsApp:** Chatbot integrado com IA (`@google/genai`) no servidor e botão directo para continuar o atendimento no WhatsApp oficial (`+244 914 522 274`).
- **Protecção Contra Injeção de Scripts & Abusos:** Higienização estrita de entradas no cliente e servidor, bloqueio de esquemas maliciosos (`javascript:`, tags HTML/script), cabeçalhos `Content-Security-Policy` e limitação de pedidos (*rate limiting*) nas rotas `/api/*`.

---

## Tecnologias Utilizadas

- **Frontend:** React 19, TypeScript, React Router DOM, Tailwind CSS v4, Lucide React
- **Mapas:** `@vis.gl/react-google-maps`
- **Backend:** Node.js, Express, `tsx`, `@google/genai` (Interactions API)
- **Build & Tooling:** Vite 8

---

## Estrutura de Pastas

```text
├── public/                 # Vídeos, imagens institucionais e activos estáticos
├── src/
│   ├── components/         # Navbar, Footer, CampusMap, WhatsAppChatbot, Forms, Secções
│   ├── context/            # LanguageContext (PT / EN)
│   ├── data/               # Catálogo de cursos, campus, notícias, eventos e contactos
│   ├── pages/              # Home, Sistema de Aprendizagem, Treinamento, Portfólio, Inscrição, Contacto
│   └── utils/              # contactSecurity.ts (validação, sanitização XSS e URLs seguras)
├── server.ts               # Servidor Express, rotas /api/chat, /api/contact, /api/enroll e headers CSP
├── index.html              # Documento HTML base, fontes e metadados Schema.org
└── metadata.json           # Metadados e capacidades da aplicação
```

---

## Variáveis de Ambiente

Consulte `.env.example` para configurar as chaves necessárias antes de executar ou publicar:

- `GEMINI_API_KEY`: Chave da API Gemini utilizada exclusivamente no servidor (`/api/chat`).
- `VITE_GOOGLE_MAPS_API_KEY`: Chave pública configurada para o Google Maps Platform no frontend.
- `APP_URL`: URL base pública utilizada para `sitemap.xml` e `robots.txt`.

---

## Execução Local

1. Instalar dependências:
   ```bash
   npm install
   ```
2. Iniciar o servidor de desenvolvimento (Express + Vite na porta `3000`):
   ```bash
   npm run dev
   ```
3. Verificar tipos TypeScript:
   ```bash
   npm run lint
   ```
4. Gerar build de produção e iniciar:
   ```bash
   npm run build
   npm start
   ```

---

## Créditos & Contactos

- **Instituição:** GWITC Angola & AGAPE Christian Academy (Centro Cambridge `AO005`)
- **Desenvolvimento:** Copyright [KemetizLab](https://kemetiz.com)
