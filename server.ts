import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  maskIdentityNumber,
  sanitizeTextInput,
  validateAndSanitizeChatPayload,
  validateAndSanitizeContact,
  validateAndSanitizeEnrollment,
} from './src/utils/contactSecurity.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Sliding-window in-memory rate limiter for /api/contact and /api/enroll (max 6 submissions / 10 min per IP)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;

// Separate sliding-window rate limiter for /api/chat (max 25 messages / 10 min per IP)
const chatRateBuckets = new Map<string, number[]>();
const CHAT_RATE_MAX_REQUESTS = 25;

function isRateLimited(
  ip: string,
  buckets: Map<string, number[]> = rateBuckets,
  maxReq: number = RATE_MAX_REQUESTS
): boolean {
  const now = Date.now();
  const prev = buckets.get(ip) ?? [];
  const recent = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= maxReq) {
    buckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  buckets.set(ip, recent);
  return false;
}

function scrubPrototypeKeys(value: unknown, depth = 0): unknown {
  if (depth > 8 || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) {
    return value.map((item) => scrubPrototypeKeys(item, depth + 1));
  }
  const clean: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    clean[key] = scrubPrototypeKeys(val, depth + 1);
  }
  return clean;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function buildGwitcSystemInstruction(lang: 'pt' | 'en'): string {
  const languageNote =
    lang === 'en'
      ? 'Always reply in clear, warm, professional English (unless the user writes in Portuguese).'
      : 'Responde sempre em Português claro, cordial e profissional (salvo se o utilizador escrever em Inglês).';

  return [
    'You are the official GWITC Angola & AGAPE Christian Academy virtual assistant.',
    languageNote,
    'Keep answers concise (2 to 5 sentences max), accurate, and never output raw HTML or script markup.',
    'Verified institutional facts:',
    '- Organization: GWITC (Green Ward International Training & Consultancy), active in Angola since 2011 in partnership with Green World Group and approved by MIREMPET.',
    '- International School: AGAPE Christian Academy (Green-Ward International School), official Cambridge International Centre AO005 (Ages 5–19 / Grades 1–13: Cambridge Primary, Lower Secondary, IGCSE, AS & A Level), classes capped at max 15 students, bilingual Portuguese/English education.',
    '- Professional Training Courses: NEBOSH International General Certificate (IGC), IRCA Lead & Internal Auditor, IOSH Managing Safely, OSHA Occupational Safety & Health, Basic Offshore Awareness / Permit to Work / Lifting Operations, Working at Height & Confined Space Entry, Basic Fire Fighting / HAZWOPER / Management of Change, English (all levels) & Computer Skills.',
    '- Corporate discount: 5% discount for every 3 sponsored corporate trainees.',
    '- Campuses: Luanda HQ (Centralidade do Kilamba, Xyami do Kilamba, Rua das Alfândegas, 200 m from SUAVE entrance), plus Huambo, Lubango, and Benguela.',
    '- Hours: Monday to Friday, 08:00 – 17:00.',
    '- Official WhatsApp: +244 914 522 274. Primary phones: +244 945 123 078, +244 914 522 274, +244 916 651 759.',
    '- Official Emails: info@gwitc.co.ao, info@gwitic.co.ao, agape@gwitc.co.ao, info.agape@gwitc.co.ao, info.greenwgroupangola@gmail.com.',
    '- Online Enrollment route: /inscrever-se (requires first name, last name, birthdate, email, phone, address, desired class, optional course, and BI/ID).',
    '- If asked about specific tuition fees or exact seat availability, advise visiting /inscrever-se or clicking the WhatsApp button to speak directly with admissions on +244 914 522 274.',
  ].join('\n');
}

function resolveBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = req.headers['x-forwarded-proto']?.toString().split(',')[0] ?? req.protocol ?? 'https';
  const host = req.headers['x-forwarded-host']?.toString().split(',')[0] ?? req.headers.host ?? `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    // Script-injection defense: restrict plugin/object embeds, base-uri, and form destinations;
    // in production enforce strict script-src without unsafe-eval while preserving Google Maps/Fonts & iframe embedding.
    const cspDirectives = [
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      ...(IS_PROD
        ? [
            "script-src 'self' https://maps.googleapis.com https://maps.gstatic.com",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' https://fonts.gstatic.com data:",
            "img-src 'self' https: data: blob:",
            "connect-src 'self' https://maps.googleapis.com https://maps.gstatic.com",
          ]
        : []),
    ];
    res.setHeader('Content-Security-Policy', cspDirectives.join('; '));
    next();
  });

  app.use(express.json({ limit: '24kb', strict: true }));

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err) {
      res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
      return;
    }
    next(err);
  });

  app.use((req: Request, _res: Response, next: NextFunction) => {
    if (req.body && typeof req.body === 'object') {
      req.body = scrubPrototypeKeys(req.body);
    }
    next();
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const routes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/sistema-de-aprendizagem', priority: '0.9', changefreq: 'monthly' },
      { path: '/treinamento-profissional', priority: '0.9', changefreq: 'weekly' },
      { path: '/portfolio', priority: '0.8', changefreq: 'weekly' },
      { path: '/inscrever-se', priority: '0.9', changefreq: 'monthly' },
      { path: '/contacto', priority: '0.9', changefreq: 'monthly' },
      { path: '/sitemap', priority: '0.5', changefreq: 'monthly' },
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes.map(
        (r) =>
          `  <url>\n    <loc>${escapeXml(`${baseUrl}${r.path}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      ),
      '</urlset>',
    ].join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.status(200).send(xml);
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const content = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(content);
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const customHeader = req.get('X-Requested-With');
    if (customHeader !== 'GWITC-Chat-Helper') {
      res.status(403).json({
        ok: false,
        error: 'Pedido rejeitado por verificação de segurança.',
      });
      return;
    }

    const reqLang = req.get('X-App-Lang') === 'en' ? 'en' : 'pt';
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp, chatRateBuckets, CHAT_RATE_MAX_REQUESTS)) {
      res.status(429).json({
        ok: false,
        error:
          reqLang === 'en'
            ? 'Too many chat requests in a short window. Please wait a moment or continue on WhatsApp.'
            : 'Demasiadas mensagens em pouco tempo. Aguarde alguns instantes ou continue no WhatsApp.',
      });
      return;
    }

    const validation = validateAndSanitizeChatPayload(req.body, reqLang);
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        error: validation.error,
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error:
          reqLang === 'en'
            ? 'AI assistant service is not configured yet. Continue directly with our admissions team on WhatsApp.'
            : 'O assistente automático ainda não está configurado. Fale directamente com a nossa equipa no WhatsApp.',
      });
      return;
    }

    try {
      const turns = [
        ...validation.history.map((turn) => ({
          type: (turn.role === 'assistant' ? 'model_output' : 'user_input') as
            | 'user_input'
            | 'model_output',
          content: [{ type: 'text' as const, text: turn.text }],
        })),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: validation.message }],
        },
      ];

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: turns,
        system_instruction: buildGwitcSystemInstruction(reqLang),
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const rawReply = interaction.output_text?.trim() ?? '';
      const safeReply = sanitizeTextInput(rawReply, 1800, true);

      if (!safeReply) {
        res.status(502).json({
          ok: false,
          error:
            reqLang === 'en'
              ? 'No response received from the assistant. You can continue on WhatsApp below.'
              : 'Não foi possível gerar uma resposta. Pode continuar no WhatsApp abaixo.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        reply: safeReply,
      });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status)
          : 500;

      if (status === 429) {
        res.status(429).json({
          ok: false,
          error:
            reqLang === 'en'
              ? 'Assistant quota temporarily busy. Please continue with our WhatsApp support.'
              : 'Limite temporário atingido no assistente. Continue directamente pelo nosso WhatsApp.',
        });
        return;
      }

      if (status === 401 || status === 403) {
        res.status(503).json({
          ok: false,
          error:
            reqLang === 'en'
              ? 'Assistant API credentials need attention in Settings > Secrets. Use WhatsApp below meanwhile.'
              : 'Credenciais do assistente indisponíveis em Settings > Secrets. Use o WhatsApp abaixo entretanto.',
        });
        return;
      }

      res.status(502).json({
        ok: false,
        error:
          reqLang === 'en'
            ? 'Unable to reach the assistant right now. Please chat with us on WhatsApp.'
            : 'Serviço de chat temporariamente indisponível. Fale connosco pelo WhatsApp.',
      });
    }
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const customHeader = req.get('X-Requested-With');
    if (customHeader !== 'GWITC-Contact-Form') {
      res.status(403).json({
        ok: false,
        error: 'Pedido rejeitado por verificação de segurança.',
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Demasiados pedidos em pouco tempo. Aguarde alguns minutos antes de tentar novamente.',
      });
      return;
    }

    const reqLang = req.get('X-App-Lang') === 'en' ? 'en' : 'pt';
    const result = validateAndSanitizeContact(req.body, reqLang);
    if (!result.valid) {
      res.status(400).json({
        ok: false,
        error:
          reqLang === 'en'
            ? 'Please review the highlighted fields in the form.'
            : 'Verifique os campos destacados no formulário.',
        errors: result.errors,
      });
      return;
    }

    const reference = `GWITC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    res.status(201).json({
      ok: true,
      reference,
      sanitizedName: result.sanitized.fullName,
      subject: result.sanitized.subject,
    });
  });

  app.post('/api/enroll', (req: Request, res: Response) => {
    const customHeader = req.get('X-Requested-With');
    if (customHeader !== 'GWITC-Enroll-Form') {
      res.status(403).json({
        ok: false,
        error: 'Pedido rejeitado por verificação de segurança.',
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Demasiadas submissões em pouco tempo. Aguarde alguns minutos antes de tentar novamente.',
      });
      return;
    }

    const reqLang = req.get('X-App-Lang') === 'en' ? 'en' : 'pt';
    const result = validateAndSanitizeEnrollment(req.body, reqLang);
    if (!result.valid) {
      res.status(400).json({
        ok: false,
        error:
          reqLang === 'en'
            ? 'Please check the highlighted enrollment fields.'
            : 'Verifique os campos assinalados na ficha de inscrição.',
        errors: result.errors,
      });
      return;
    }

    const reference = `GWITC-MAT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    res.status(201).json({
      ok: true,
      reference,
      applicantName: `${result.sanitized.firstName} ${result.sanitized.lastName}`,
      birthDate: result.sanitized.birthDate,
      desiredClass: result.sanitized.desiredClass,
      desiredCourse: result.sanitized.desiredCourse || '',
      maskedIdentity: maskIdentityNumber(result.sanitized.identityNumber),
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GWITC server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
