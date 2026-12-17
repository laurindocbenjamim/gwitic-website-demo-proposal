import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  ExternalLink,
  MessageCircle,
  Send,
  X,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { GWITC_CONTACT } from '../data/gwitcData';
import { useLanguage } from '../context/LanguageContext';
import {
  containsScriptInjection,
  sanitizeSafeUrl,
  sanitizeTextInput,
} from '../utils/contactSecurity';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export function WhatsAppChatbot() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text:
        lang === 'en'
          ? 'Welcome to GWITC Angola! Ask about AGAPE Cambridge Admissions (AO005), NEBOSH/IOSH/OSHA courses, or click WhatsApp anytime to speak with our team.'
          : 'Bem-vindo à GWITC Angola! Pergunte sobre matrículas AGAPE Cambridge (AO005), cursos NEBOSH/IOSH/OSHA, ou clique em WhatsApp para falar directamente com a nossa equipa.',
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            id: 'welcome',
            role: 'assistant',
            text:
              lang === 'en'
                ? 'Welcome to GWITC Angola! Ask about AGAPE Cambridge Admissions (AO005), NEBOSH/IOSH/OSHA courses, or click WhatsApp anytime to speak with our team.'
                : 'Bem-vindo à GWITC Angola! Pergunte sobre matrículas AGAPE Cambridge (AO005), cursos NEBOSH/IOSH/OSHA, ou clique em WhatsApp para falar directamente com a nossa equipa.',
          },
        ];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, sending]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open]);

  const quickPrompts = [
    {
      label: t('Matrículas AGAPE', 'AGAPE Admissions'),
      question: t(
        'Como posso matricular um aluno na Escola AGAPE (Cambridge AO005)?',
        'How can I enroll a student at AGAPE School (Cambridge AO005)?'
      ),
    },
    {
      label: t('Cursos NEBOSH / HSE', 'NEBOSH / HSE Courses'),
      question: t(
        'Quais cursos profissionais NEBOSH, IOSH e OSHA estão disponíveis?',
        'Which NEBOSH, IOSH, and OSHA professional courses are available?'
      ),
    },
    {
      label: t('Campus & Horário', 'Campuses & Hours'),
      question: t(
        'Onde fica o campus sede em Luanda e qual o horário de atendimento?',
        'Where is the Luanda HQ campus and what are your office hours?'
      ),
    },
  ];

  const lastUserQuestion =
    [...messages].reverse().find((m) => m.role === 'user')?.text ?? '';

  const buildWhatsAppHref = () => {
    const cleanText = sanitizeTextInput(
      lastUserQuestion ||
        t(
          'Olá GWITC Angola, gostaria de obter informações sobre matrículas e cursos.',
          'Hello GWITC Angola, I would like information about admissions and courses.'
        ),
      400,
      false
    );
    const url = `${GWITC_CONTACT.whatsappUrl}?text=${encodeURIComponent(cleanText)}`;
    return sanitizeSafeUrl(url, false);
  };

  const sendMessage = async (rawQuestion: string) => {
    setErrorMsg(null);

    if (containsScriptInjection(rawQuestion)) {
      setErrorMsg(
        t(
          'Conteúdo não permitido detectado. Escreva apenas texto simples.',
          'Disallowed markup detected. Please enter plain text only.'
        )
      );
      return;
    }

    const cleaned = sanitizeTextInput(rawQuestion, 800, true);
    if (!cleaned || cleaned.length < 2) {
      setErrorMsg(
        t('Escreva uma questão com pelo menos 2 caracteres.', 'Type at least 2 characters.')
      );
      return;
    }

    const userTurn: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: cleaned,
    };

    const nextHistory = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userTurn]);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'GWITC-Chat-Helper',
          'X-App-Lang': lang,
        },
        body: JSON.stringify({
          message: cleaned,
          history: nextHistory,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        setErrorMsg(
          data.error ??
            t(
              'Não foi possível obter resposta automática. Continue pelo WhatsApp abaixo.',
              'Unable to get an automated reply right now. Continue on WhatsApp below.'
            )
        );
        return;
      }

      const safeReply = sanitizeTextInput(data.reply, 1800, true);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: safeReply,
        },
      ]);
    } catch {
      setErrorMsg(
        t(
          'Erro de ligação. Utilize o botão WhatsApp para falar directamente connosco.',
          'Connection error. Use the WhatsApp button below to chat with our team.'
        )
      );
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!sending) {
      void sendMessage(input);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t('Assistente GWITC & WhatsApp', 'GWITC Assistant & WhatsApp')}
          className="w-[calc(100vw-2rem)] sm:w-[390px] bg-white border border-[#dcd8cb] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[min(80vh,580px)]"
        >
          {/* Header */}
          <div className="bg-[#14532d] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-9 w-9 rounded-full bg-white/15 flex items-center justify-center shrink-0 text-[#e0b04b]">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold leading-tight truncate">
                  {t('Assistente GWITC', 'GWITC Helper')}
                </div>
                <div className="text-[11px] text-[#e8ede9]/90 truncate">
                  {t('Apoio online & WhatsApp Directo', 'Online support & Direct WhatsApp')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#25D366] text-[#0b2917] text-[11px] font-bold shadow-sm hover:brightness-105 transition-all whitespace-nowrap"
                title={t('Abrir conversa no WhatsApp', 'Open chat on WhatsApp')}
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t('Fechar assistente', 'Close helper')}
                className="h-8 w-8 rounded-lg text-white/90 hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf8f2]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap break-words shadow-xs ${
                    msg.role === 'user'
                      ? 'bg-[#14532d] text-white rounded-br-sm'
                      : 'bg-white border border-[#dcd8cb] text-[#14201a] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#dcd8cb] text-[#4a5a50] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs shadow-xs">
                  {t('A escrever resposta...', 'Typing response...')}
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-[#0b2917] font-semibold text-xs shadow-xs hover:brightness-105 transition-all"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('Continuar no WhatsApp', 'Continue on WhatsApp')}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Quick Starter Buttons */}
            {messages.length <= 2 && !sending && (
              <div className="pt-1 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4a5a50]">
                  {t('Tópicos rápidos', 'Quick questions')}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((qp) => (
                    <button
                      key={qp.label}
                      type="button"
                      onClick={() => void sendMessage(qp.question)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#14532d] bg-white border border-[#dcd8cb] hover:bg-[#eef3ec] hover:border-[#14532d] transition-colors cursor-pointer text-left"
                    >
                      {qp.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Direct WhatsApp Handoff + Enrollment Link Strip */}
          <div className="px-4 py-2 bg-[#eef3ec] border-t border-[#dcd8cb] flex items-center justify-between gap-2 text-[11px]">
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#14532d] hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
              <span>{t('Enviar para WhatsApp (+244 914 522 274)', 'Send to WhatsApp (+244 914 522 274)')}</span>
            </a>
            <Link
              to="/inscrever-se"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-0.5 font-semibold text-[#7a5410] hover:underline whitespace-nowrap"
            >
              <span>{t('Inscrever-se', 'Enroll')}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          {/* Message Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#dcd8cb] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              maxLength={800}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('Escreva a sua dúvida...', 'Ask your question...')}
              aria-label={t('Mensagem para o assistente GWITC', 'Message for GWITC assistant')}
              className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#dcd8cb] bg-[#faf8f2]/70 text-[#14201a] focus:outline-none focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/20"
            />
            <button
              type="submit"
              disabled={sending || input.trim().length < 2}
              aria-label={t('Enviar mensagem', 'Send message')}
              className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-[#14532d] text-white shadow-sm hover:bg-[#114425] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? t('Fechar chat de apoio GWITC', 'Close GWITC support chat')
            : t('Abrir chat e WhatsApp GWITC', 'Open GWITC helper & WhatsApp')
        }
        className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#14532d] text-white shadow-[0_12px_28px_-6px_rgba(20,83,45,0.55)] hover:shadow-[0_16px_34px_-6px_rgba(20,83,45,0.7)] hover:-translate-y-0.5 active:translate-y-0 border border-white/25 transition-all duration-200 cursor-pointer"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-[#0b2917]">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="text-xs sm:text-sm font-semibold whitespace-nowrap pr-1">
          {open ? t('Fechar Ajuda', 'Close Helper') : t('Ajuda & WhatsApp', 'Help & WhatsApp')}
        </span>
      </button>
    </div>
  );
}
