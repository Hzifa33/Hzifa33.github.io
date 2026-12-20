import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardList,
  ClipboardPaste,
  Code2,
  Copy,
  Download,
  Eye,
  Globe,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
  Square,
  Trash2,
  X,
  Zap
} from 'lucide-react';
import type { Lang, PortfolioCopy } from '../data/content';
import {
  analyzeJobFitLocal,
  buildRecruiterBriefText,
  generateLocalResponse,
  type JobFitResult
} from '../data/hozaiEngine';
import { GlassIcon } from './GlassIcon';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

const WORKER_URL = 'https://hozai-chat.wahdany2003.workers.dev';
const JOB_FIT_URL = `${WORKER_URL}/job-fit`;
const SESSION_KEY = 'hozai_session_v2';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  time: string;
  source?: 'live' | 'instant';
  followUps?: string[];
  fitCard?: JobFitResult;
  showContactActions?: boolean;
  showCvAction?: boolean;
}

export interface HozAIRequest {
  nonce: number;
  prompt?: string;
  jobMode?: boolean;
  tab?: 'chat' | 'fit' | 'brief';
}

interface HozAIModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  copy: PortfolioCopy['ai'];
  onToast: (msg: string, tone?: 'ok' | 'error') => void;
  onOpenCv: () => void;
  initialRequest?: HozAIRequest | null;
}

interface StarterCard {
  id: string;
  icon: 'code' | 'briefcase' | 'globe' | 'fit';
  title: string;
  sub: string;
  prompt?: string;
  goFit?: boolean;
}

interface UiStrings {
  statusReady: string;
  statusThinking: string;
  tabChat: string;
  tabFit: string;
  tabBrief: string;
  liveTag: string;
  instantTag: string;
  welcomeBadge: string;
  starters: StarterCard[];
  stopLabel: string;
  copiedLabel: string;
  scrollLatest: string;
  fitTitle: string;
  fitSub: string;
  fitPlaceholder: string;
  fitBtn: string;
  fitDiscussBtn: string;
  fitPasteBtn: string;
  fitClearBtn: string;
  fitPasteFailed: string;
  fitPresetsLabel: string;
  fitPresets: { id: string; label: string; jd: string }[];
  fitScoreLabel: string;
  fitBreakdownLabel: string;
  fitMatchedLabel: string;
  fitLangLabel: string;
  fitCopyReport: string;
  fitCopied: string;
  briefTitle: string;
  briefCopyBtn: string;
  briefCopied: string;
  briefCopyEmail: string;
  briefCopyPhone: string;
  briefRows: { k: string; v: string }[];
  actionCv: string;
  actionWa: string;
  actionDownloadCv: string;
  copyChat: string;
  chatCopied: string;
  enterHint: string;
}

const UI_COPY: Record<Lang, UiStrings> = {
  en: {
    statusReady: 'READY',
    statusThinking: 'ANALYZING…',
    tabChat: 'Ask HozAI',
    tabFit: 'Job Fit',
    tabBrief: 'Hiring Brief',
    liveTag: 'LIVE AI',
    instantTag: 'INSTANT ENGINE',
    welcomeBadge: 'TAP A TOPIC OR TYPE BELOW',
    starters: [
      {
        id: 'stack',
        icon: 'code',
        title: 'Technical Stack',
        sub: 'React, TypeScript, Node.js, SQL & CLI',
        prompt: "Break down Hozaifa's technical stack, Back-End APIs, and CLI automation skills."
      },
      {
        id: 'retention',
        icon: 'briefcase',
        title: 'Expedia & eDreams CX',
        sub: 'Global customer advisory & retention',
        prompt: "Summarize Hozaifa's experience as a Customer Experience Advisor at Expedia and Client Retention Specialist at eDreams Prime."
      },
      {
        id: 'langs',
        icon: 'globe',
        title: 'Languages & Honours',
        sub: 'Arabic · Spanish B2 (2nd in Class) · EN',
        prompt: "Tell me about Hozaifa's language levels and academic honours."
      },
      {
        id: 'fit',
        icon: 'fit',
        title: 'Job-Fit Scorer',
        sub: 'Paste any JD for instant % match',
        goFit: true
      }
    ],
    stopLabel: 'Instant Answer',
    copiedLabel: 'Copied',
    scrollLatest: 'Latest',
    fitTitle: 'Instant Role Compatibility Analyzer',
    fitSub: 'Tap a preset role or paste any job description to inspect exact skill & language alignment.',
    fitPlaceholder: 'Paste job title, required stack, languages, or full job description…',
    fitBtn: 'Analyze Match',
    fitDiscussBtn: 'Discuss in Chat',
    fitPasteBtn: 'Paste JD',
    fitClearBtn: 'Clear',
    fitPasteFailed: 'Clipboard access blocked — paste directly.',
    fitPresetsLabel: 'Quick Test Roles:',
    fitPresets: [
      {
        id: 'fs',
        label: 'Full-Stack React/Node',
        jd: 'Seeking a Full-Stack Developer skilled in React, TypeScript, Node.js, Express, REST APIs, SQL/MongoDB, and responsive RTL/LTR UI.'
      },
      {
        id: 'ret',
        label: 'Customer Advisor (AR/ES/EN)',
        jd: 'Customer Experience Advisor fluent in Spanish (B2+), Arabic, and English for global travel bookings, escalations, high CSAT, and retention.'
      },
      {
        id: 'it',
        label: 'IT & Automation Ops',
        jd: 'IT & Automation Specialist comfortable with CLI scripts, workflow automation, database integrity, and fast technical troubleshooting.'
      }
    ],
    fitScoreLabel: 'MATCH SCORE',
    fitBreakdownLabel: 'Dimension Alignment',
    fitMatchedLabel: 'Matched Capabilities',
    fitLangLabel: 'Language Advantage',
    fitCopyReport: 'Copy Fit Report',
    fitCopied: 'Fit report copied!',
    briefTitle: 'Executive Candidate Snapshot',
    briefCopyBtn: 'Copy Full Brief (ATS / Slack)',
    briefCopied: 'Recruiter brief copied!',
    briefCopyEmail: 'Copy Email',
    briefCopyPhone: 'Copy WhatsApp',
    briefRows: [
      { k: 'CORE ROLES', v: 'Customer Experience Advisor (Expedia) · Client Retention (eDreams) · Full-Stack Dev' },
      { k: 'TRACK RECORD', v: '5+ Years Experience · 50+ Projects · 100+ Clients' },
      { k: 'TECH STACK', v: 'React, TypeScript, Node.js, Express, REST APIs, SQL, MongoDB, CLI' },
      { k: 'LANGUAGES', v: 'Arabic (Native) · Spanish (B2 · 2nd in Class Honours) · English (B1)' },
      { k: 'AVAILABILITY', v: 'Cairo, Egypt · Open to Remote, Hybrid & Freelance' }
    ],
    actionCv: 'Preview CV',
    actionWa: 'WhatsApp',
    actionDownloadCv: 'Download PDF',
    copyChat: 'Copy Chat',
    chatCopied: 'Conversation copied!',
    enterHint: 'Enter to send'
  },
  ar: {
    statusReady: 'جاهز',
    statusThinking: 'جاري التحليل…',
    tabChat: 'محادثة ذكية',
    tabFit: 'تحليل وظيفة',
    tabBrief: 'ملخص التوظيف',
    liveTag: 'ذكاء مباشر',
    instantTag: 'محرك فوري',
    welcomeBadge: 'اختر موضوعاً بنقرة أو اكتب سؤالك بالأسفل',
    starters: [
      {
        id: 'stack',
        icon: 'code',
        title: 'المهارات والتقنيات',
        sub: 'React و TypeScript و Node.js و CLI',
        prompt: 'اشرح بالتفصيل مهارات حذيفة التقنية في Front-End و Back-End والأتمتة.'
      },
      {
        id: 'retention',
        icon: 'briefcase',
        title: 'خبرة Expedia و eDreams',
        sub: 'خدمة العملاء العالمية والاحتفاظ بهم',
        prompt: 'لخّص خبرة حذيفة كمستشار خدمة عملاء في Expedia وأخصائي احتفاظ بالعملاء في eDreams Prime.'
      },
      {
        id: 'langs',
        icon: 'globe',
        title: 'اللغات والمؤهل',
        sub: 'عربي · إسباني B2 (الثاني على الدفعة) · إنجليزي',
        prompt: 'ما هي اللغات التي يتقنها حذيفة وما مؤهله الأكاديمي؟'
      },
      {
        id: 'fit',
        icon: 'fit',
        title: 'محلل ملاءمة الوظائف',
        sub: 'الصق أي وصف وظيفي لنسبة توافق فورية',
        goFit: true
      }
    ],
    stopLabel: 'إجابة فورية',
    copiedLabel: 'تم النسخ',
    scrollLatest: 'الأحدث',
    fitTitle: 'محلل ملاءمة الوظائف الفوري',
    fitSub: 'اختر دوراً جاهزاً أو الصق الوصف الوظيفي لمعرفة نسبة التوافق وتوزيع المهارات فوراً.',
    fitPlaceholder: 'الصق المسمى الوظيفي، المهارات المطلوبة، اللغات، أو الوصف الكامل هنا…',
    fitBtn: 'حلّل التوافق الآن',
    fitDiscussBtn: 'ناقشها في المحادثة',
    fitPasteBtn: 'لصق الوصف',
    fitClearBtn: 'مسح',
    fitPasteFailed: 'تعذر قراءة الحافظة — الصق النص مباشرة.',
    fitPresetsLabel: 'أدوار جاهزة للاختبار الفوري:',
    fitPresets: [
      {
        id: 'fs',
        label: 'مطور Full-Stack',
        jd: 'مطلوب مطور ويب متكامل يتقن React و TypeScript و Node.js و Express و REST APIs وقواعد البيانات SQL و MongoDB مع خبرة في الواجهات العربية RTL.'
      },
      {
        id: 'ret',
        label: 'مستشار خدمة عملاء (3 لغات)',
        jd: 'مطلوب مستشار خدمة عملاء يتقن الإسبانية B2 والعربية والإنجليزية لإدارة حجوزات السفر وحل التصعيدات وتحقيق أعلى رضا للعملاء CSAT والاحتفاظ بالاشتراكات.'
      },
      {
        id: 'it',
        label: 'أتمتة وتقنية معلومات',
        jd: 'أخصائي تقنية معلومات وأتمتة يتقن سطر الأوامر CLI وكتابة السكربتات وإدارة قواعد البيانات وحل الأعطال بسرعة.'
      }
    ],
    fitScoreLabel: 'نسبة التوافق',
    fitBreakdownLabel: 'توزيع نقاط القوة',
    fitMatchedLabel: 'المهارات المطابقة',
    fitLangLabel: 'ميزة اللغات',
    fitCopyReport: 'نسخ التقرير',
    fitCopied: 'تم نسخ تقرير التوافق!',
    briefTitle: 'بطاقة المرشح السريعة لمسؤولي التوظيف',
    briefCopyBtn: 'نسخ الملخص الكامل للمشاركة',
    briefCopied: 'تم نسخ ملخص التوظيف!',
    briefCopyEmail: 'نسخ البريد',
    briefCopyPhone: 'نسخ واتساب',
    briefRows: [
      { k: 'التخصصات', v: 'مستشار خدمة العملاء (Expedia) · الاحتفاظ بالعملاء (eDreams) · مطور Full-Stack' },
      { k: 'الإنجازات', v: '+5 سنوات خبرة · +50 مشروعاً منجزاً · +100 عميل' },
      { k: 'التقنيات', v: 'React · TypeScript · Node.js · Express · REST APIs · SQL · MongoDB · CLI' },
      { k: 'اللغات', v: 'العربية (اللغة الأم) · الإسبانية (B2 · الثاني على الدفعة) · الإنجليزية (B1)' },
      { k: 'التوافر', v: 'القاهرة، مصر · متاح للعمل عن بُعد أو الهجين أو المشاريع المستقلة' }
    ],
    actionCv: 'معاينة السيرة',
    actionWa: 'واتساب',
    actionDownloadCv: 'تحميل PDF',
    copyChat: 'نسخ المحادثة',
    chatCopied: 'تم نسخ المحادثة!',
    enterHint: 'Enter للإرسال'
  },
  es: {
    statusReady: 'LISTO',
    statusThinking: 'ANALIZANDO…',
    tabChat: 'Chat IA',
    tabFit: 'Ajuste Laboral',
    tabBrief: 'Ficha Rápida',
    liveTag: 'IA EN VIVO',
    instantTag: 'MOTOR INSTANTÁNEO',
    welcomeBadge: 'ELIGE UN TEMA O ESCRIBE ABAJO',
    starters: [
      {
        id: 'stack',
        icon: 'code',
        title: 'Stack Técnico',
        sub: 'React, TypeScript, Node.js, SQL y CLI',
        prompt: 'Detalla el stack técnico de Hozaifa en Front-End, Back-End y automatización CLI.'
      },
      {
        id: 'retention',
        icon: 'briefcase',
        title: 'Expedia y eDreams CX',
        sub: 'Atención al cliente global y retención',
        prompt: 'Resume la experiencia de Hozaifa como Asesor de Clientes en Expedia y en fidelización en eDreams Prime.'
      },
      {
        id: 'langs',
        icon: 'globe',
        title: 'Idiomas y Honores',
        sub: 'Árabe · Español B2 (2.º) · Inglés',
        prompt: '¿Qué idiomas domina Hozaifa y cuál es su formación académica?'
      },
      {
        id: 'fit',
        icon: 'fit',
        title: 'Analizador de Ajuste',
        sub: 'Pega una oferta y obtén % inmediato',
        goFit: true
      }
    ],
    stopLabel: 'Respuesta rápida',
    copiedLabel: 'Copiado',
    scrollLatest: 'Reciente',
    fitTitle: 'Analizador Instantáneo de Compatibilidad',
    fitSub: 'Elige un rol predefinido o pega cualquier oferta laboral para ver la afinidad real.',
    fitPlaceholder: 'Pega el título del puesto, stack requerido, idiomas o descripción completa…',
    fitBtn: 'Analizar Ajuste',
    fitDiscussBtn: 'Comentar en Chat',
    fitPasteBtn: 'Pegar Oferta',
    fitClearBtn: 'Limpiar',
    fitPasteFailed: 'Acceso al portapapeles bloqueado — pega directamente.',
    fitPresetsLabel: 'Roles de prueba:',
    fitPresets: [
      {
        id: 'fs',
        label: 'Full-Stack React/Node',
        jd: 'Desarrollador Full-Stack con React, TypeScript, Node.js, Express, APIs REST, SQL/MongoDB y diseño responsivo RTL/LTR.'
      },
      {
        id: 'ret',
        label: 'Asesor Clientes (ES/AR/EN)',
        jd: 'Asesor de Experiencia al Cliente con Español B2, Árabe e Inglés para gestión de reservas de viaje, escalaciones, alto CSAT y fidelización.'
      },
      {
        id: 'it',
        label: 'TI y Automatización',
        jd: 'Especialista TI con dominio de CLI, scripts de automatización, bases de datos y soporte técnico ágil.'
      }
    ],
    fitScoreLabel: 'COMPATIBILIDAD',
    fitBreakdownLabel: 'Desglose por Área',
    fitMatchedLabel: 'Capacidades Coincidentes',
    fitLangLabel: 'Ventaja Idiomática',
    fitCopyReport: 'Copiar Informe',
    fitCopied: '¡Informe copiado!',
    briefTitle: 'Resumen Ejecutivo del Candidato',
    briefCopyBtn: 'Copiar Ficha Completa',
    briefCopied: '¡Ficha copiada!',
    briefCopyEmail: 'Copiar Email',
    briefCopyPhone: 'Copiar WhatsApp',
    briefRows: [
      { k: 'ROLES CLAVE', v: 'Asesor de Clientes (Expedia) · Fidelización (eDreams) · Desarrollador Full-Stack' },
      { k: 'TRAYECTORIA', v: '+5 Años · +50 Proyectos · +100 Clientes' },
      { k: 'STACK', v: 'React, TypeScript, Node.js, Express, APIs REST, SQL, MongoDB, CLI' },
      { k: 'IDIOMAS', v: 'Árabe (Nativo) · Español (B2 · 2.º de promoción) · Inglés (B1)' },
      { k: 'DISPONIBILIDAD', v: 'El Cairo, Egipto · Remoto, Híbrido y Freelance' }
    ],
    actionCv: 'Ver CV',
    actionWa: 'WhatsApp',
    actionDownloadCv: 'Descargar PDF',
    copyChat: 'Copiar Chat',
    chatCopied: '¡Conversación copiada!',
    enterHint: 'Enter para enviar'
  }
};

function nowStamp(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  } catch {
    return '';
  }
}

function formatInline(raw: string): string {
  let s = raw;
  s = s.replace(/`([^`\n]+)`/g, '<code class="lg-ai-inline">$1</code>');
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>');
  s = s.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  return s;
}

function renderMarkdown(raw: string): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const codeBlocks: string[] = [];
  const shielded = esc(raw || '').replace(/```(?:\w+)?\n?([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre class="lg-ai-code" dir="ltr"><code>${code.trimEnd()}</code></pre>`);
    return `\n@@CODE_${idx}@@\n`;
  });

  const lines = shielded.split('\n');
  const out: string[] = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      out.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      out.push('</ol>');
      inOl = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeLists();
      continue;
    }
    const codeMatch = trimmed.match(/^@@CODE_(\d+)@@$/);
    if (codeMatch) {
      closeLists();
      out.push(codeBlocks[Number(codeMatch[1])]);
      continue;
    }
    if (trimmed.startsWith('### ')) {
      closeLists();
      out.push(`<h4>${formatInline(trimmed.slice(4))}</h4>`);
      continue;
    }
    if (trimmed.startsWith('## ')) {
      closeLists();
      out.push(`<h3>${formatInline(trimmed.slice(3))}</h3>`);
      continue;
    }
    const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (ulMatch) {
      if (inOl) {
        out.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        out.push('<ul class="lg-ai-list">');
        inUl = true;
      }
      out.push(`<li>${formatInline(ulMatch[1])}</li>`);
      continue;
    }
    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (inUl) {
        out.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        out.push('<ol class="lg-ai-list">');
        inOl = true;
      }
      out.push(`<li>${formatInline(olMatch[1])}</li>`);
      continue;
    }
    closeLists();
    out.push(`<p>${formatInline(trimmed)}</p>`);
  }

  closeLists();
  return out.join('');
}

function loadSavedMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-20) : [];
  } catch {
    return [];
  }
}

export const HozAIModal: React.FC<HozAIModalProps> = ({
  open,
  onClose,
  lang,
  copy,
  onToast,
  onOpenCv,
  initialRequest
}) => {
  const [tab, setTab] = useState<'chat' | 'fit' | 'brief'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>(loadSavedMessages);
  const [input, setInput] = useState('');
  const [jdInput, setJdInput] = useState('');
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [fitResult, setFitResult] = useState<JobFitResult | null>(null);
  const [fitSource, setFitSource] = useState<'live' | 'instant' | null>(null);
  const [fitBusy, setFitBusy] = useState(false);
  const [busy, setBusy] = useState(false);
  const [thinkIdx, setThinkIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const sheetRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const lastModelMsgRef = useRef<HTMLDivElement | null>(null);
  const lastAnchoredIdRef = useRef<string | null>(null);
  const fitResultRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const fitAbortRef = useRef<AbortController | null>(null);
  const lastNonceRef = useRef<number>(0);
  const interactionIdRef = useRef<string | null>(null);
  const historyRef = useRef<{ role: 'user' | 'model'; parts: { text: string }[] }[]>([]);

  const ui = UI_COPY[lang];

  // Focus dialog container (tabIndex={-1}) — NEVER auto-focus textarea so mobile keyboard stays closed!
  useModalFocusTrap(open, sheetRef, onClose);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages.slice(-20)));
    } catch {}
  }, [messages]);

  const syncTextareaHeight = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 124)}px`;
  }, []);

  useEffect(() => {
    syncTextareaHeight();
  }, [input, syncTextareaHeight]);

  useEffect(() => {
    if (!busy) return;
    const timer = window.setInterval(() => {
      setThinkIdx((i) => (i + 1) % copy.thinking.length);
    }, 1150);
    return () => window.clearInterval(timer);
  }, [busy, copy.thinking.length]);

  const scrollToBottom = useCallback((smooth = true) => {
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  const scrollToMessageStart = useCallback((el: HTMLElement | null) => {
    const container = bodyRef.current;
    if (!container || !el) return;
    const targetTop = Math.max(0, el.offsetTop - 12);
    container.scrollTo({ top: targetTop, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const last = messages[messages.length - 1];
    if (!last) return;

    // Anchor ONCE per message ID:
    // - New USER prompt -> scroll to bottom to show prompt + thinking indicator.
    // - New MODEL reply (on FIRST streamed token or full reply) -> lock cleanly to TOP of reply
    //   and NEVER scroll down on subsequent streaming chunks (eliminates down-then-up bounce!).
    if (last.id === lastAnchoredIdRef.current) return;
    lastAnchoredIdRef.current = last.id;

    if (last.role === 'model') {
      window.requestAnimationFrame(() => {
        scrollToMessageStart(lastModelMsgRef.current);
      });
    } else {
      scrollToBottom(true);
    }
  }, [messages, scrollToBottom, scrollToMessageStart]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      fitAbortRef.current?.abort();
    };
  }, []);

  const handleBodyScroll = () => {
    const el = bodyRef.current;
    if (!el) return;
    const gap = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(gap > 110);
  };

  const copyText = async (text: string, toastMsg: string, badgeId?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onToast(toastMsg, 'ok');
      if (badgeId) {
        setCopiedId(badgeId);
        window.setTimeout(() => setCopiedId((cur) => (cur === badgeId ? null : cur)), 1600);
      }
    } catch {
      onToast('Copy failed', 'error');
    }
  };

  const sendMessage = useCallback(
    async (raw: string, forceJobMode = false) => {
      const clean = raw.trim();
      if (!clean || busy) return;
      setTab('chat');
      const payloadText = forceJobMode ? `[JOB FIT ANALYSIS]\n${clean}` : clean;
      setInput('');
      if (inputRef.current) inputRef.current.style.height = 'auto';
      setBusy(true);
      setThinkIdx(0);

      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: clean, time: nowStamp() }
      ]);
      historyRef.current.push({ role: 'user', parts: [{ text: payloadText }] });

      // Pre-compute deterministic local intelligence (follow-ups, fit card & instant fallback)
      const local = generateLocalResponse(clean, lang, forceJobMode);

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      // 14s TTFB budget so live gemini-helium streams connect reliably (user can tap Stop anytime for instant reply)
      const timeoutId = window.setTimeout(() => controller.abort(), 14000);

      try {
        const res = await fetch(WORKER_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'text/event-stream, application/json'
          },
          body: JSON.stringify({
            messages: historyRef.current,
            language: lang,
            stream: true,
            previousInteractionId: interactionIdRef.current || undefined
          }),
          signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const contentType = res.headers.get('content-type') || '';

        // Real-time SSE token streaming (anchors to start of reply on first token!)
        if (contentType.includes('text/event-stream') && res.body) {
          window.clearTimeout(timeoutId);
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let fullReply = '';
          const msgId = `b-${Date.now()}`;
          let inserted = false;

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const rawJson = trimmed.slice(5).trim();
              if (!rawJson || rawJson === '[DONE]') continue;
              try {
                const evt = JSON.parse(rawJson);
                if (evt.interactionId) interactionIdRef.current = evt.interactionId;
                if (evt.type === 'delta' && typeof evt.text === 'string' && evt.text) {
                  fullReply += evt.text;
                  if (!inserted) {
                    inserted = true;
                    setMessages((prev) => [
                      ...prev,
                      {
                        id: msgId,
                        role: 'model',
                        text: fullReply,
                        time: nowStamp(),
                        source: 'live',
                        fitCard: forceJobMode ? local.fitCard : undefined
                      }
                    ]);
                  } else {
                    const snapshot = fullReply;
                    setMessages((prev) =>
                      prev.map((m) => (m.id === msgId ? { ...m, text: snapshot } : m))
                    );
                  }
                }
              } catch {
                // ignore malformed partial frame
              }
            }
          }

          if (!fullReply.trim()) throw new Error('Empty stream');
          historyRef.current.push({ role: 'model', parts: [{ text: fullReply }] });
          setMessages((prev) =>
            prev.map((m) =>
              m.id === msgId
                ? {
                    ...m,
                    text: fullReply,
                    followUps: local.followUps,
                    showContactActions: local.showContactActions,
                    showCvAction: local.showCvAction
                  }
                : m
            )
          );
        } else {
          const data = await res.json();
          if (data.interactionId) interactionIdRef.current = data.interactionId;
          const reply: string =
            data.reply || data.text || data.response || data.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (!reply) throw new Error('Empty reply');

          historyRef.current.push({ role: 'model', parts: [{ text: reply }] });
          setMessages((prev) => [
            ...prev,
            {
              id: `b-${Date.now()}`,
              role: 'model',
              text: reply,
              time: nowStamp(),
              source: 'live',
              followUps: local.followUps,
              fitCard: forceJobMode ? local.fitCard : undefined,
              showContactActions: local.showContactActions,
              showCvAction: local.showCvAction
            }
          ]);
        }
      } catch {
        historyRef.current.push({ role: 'model', parts: [{ text: local.text }] });
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            role: 'model',
            text: local.text,
            time: nowStamp(),
            source: 'instant',
            followUps: local.followUps,
            fitCard: local.fitCard,
            showContactActions: local.showContactActions,
            showCvAction: local.showCvAction
          }
        ]);
      } finally {
        window.clearTimeout(timeoutId);
        setBusy(false);
      }
    },
    [busy, lang]
  );

  useEffect(() => {
    if (!open || !initialRequest || initialRequest.nonce === lastNonceRef.current) return;
    lastNonceRef.current = initialRequest.nonce;
    if (initialRequest.tab) {
      setTab(initialRequest.tab);
    } else if (initialRequest.jobMode) {
      setTab('fit');
    } else if (initialRequest.prompt) {
      setTab('chat');
      void sendMessage(initialRequest.prompt, false);
    }
  }, [open, initialRequest, sendMessage]);

  const handleRunFit = async (jdText: string, presetId: string | null = null) => {
    const clean = jdText.trim();
    if (!clean || fitBusy) return;
    setActivePreset(presetId);
    setJdInput(clean);

    // 0ms pre-check: reject obvious troll/illegal/gibberish inputs immediately without wasting API calls
    const localPrecheck = analyzeJobFitLocal(clean, lang);
    if (!localPrecheck.valid) {
      setFitResult(localPrecheck);
      setFitSource('instant');
      window.setTimeout(() => {
        fitResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
      return;
    }

    // Call real AI evaluator on Cloudflare Worker (gemini-helium / gemini-3.5-flash-lite)
    fitAbortRef.current?.abort();
    const controller = new AbortController();
    fitAbortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 14000);

    setFitBusy(true);
    setFitResult(null);
    setFitSource(null);

    try {
      const res = await fetch(JOB_FIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jd: clean, language: lang }),
        signal: controller.signal
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data?.fit) throw new Error('Invalid fit payload');
      setFitResult(data.fit as JobFitResult);
      setFitSource('live');
    } catch {
      setFitResult(localPrecheck);
      setFitSource('instant');
    } finally {
      window.clearTimeout(timeoutId);
      setFitBusy(false);
      window.setTimeout(() => {
        fitResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 70);
    }
  };

  const handlePasteJd = async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt.trim()) {
        handleRunFit(txt, null);
      }
    } catch {
      onToast(ui.fitPasteFailed, 'error');
    }
  };

  const resetChat = () => {
    abortRef.current?.abort();
    historyRef.current = [];
    interactionIdRef.current = null;
    lastAnchoredIdRef.current = null;
    setMessages([]);
    setBusy(false);
    setInput('');
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {}
  };

  const copyConversation = () => {
    if (messages.length === 0) return;
    const dump = messages
      .map((m) => `${m.role === 'user' ? copy.you : 'HozAI'} (${m.time}):\n${m.text}`)
      .join('\n\n---\n\n');
    void copyText(dump, ui.chatCopied, 'copy-all');
  };

  const renderStarterIcon = (kind: StarterCard['icon']) => {
    if (kind === 'code') return <Code2 size={16} />;
    if (kind === 'briefcase') return <Briefcase size={16} />;
    if (kind === 'globe') return <Globe size={16} />;
    return <Sparkles size={16} />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lg-modal-backdrop lg-modal-backdrop--ai"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hozai-modal-title"
        >
          <motion.div
            ref={sheetRef}
            tabIndex={-1}
            className="lg-modal-sheet lg-modal-sheet--ai"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            {/* Header with live status pill + quick Reset */}
            <div className="lg-modal-head nb-ai-head">
              <div className="lg-modal-title-group">
                <GlassIcon tone="gold" size="sm">
                  <Sparkles size={17} />
                </GlassIcon>
                <div className="nb-ai-head-txt">
                  <div className="nb-ai-head-row">
                    <h2 id="hozai-modal-title">HozAI</h2>
                    <span className={`nb-ai-status-pill ${busy ? 'is-busy' : ''}`}>
                      <span className="nb-ai-status-dot" aria-hidden="true" />
                      <span>{busy ? ui.statusThinking : ui.statusReady}</span>
                    </span>
                  </div>
                  <p>{copy.sub}</p>
                </div>
              </div>

              <div className="lg-modal-head-actions">
                {tab === 'chat' && messages.length > 0 && (
                  <>
                    <button
                      type="button"
                      className="lg-btn-icon"
                      onClick={copyConversation}
                      aria-label={ui.copyChat}
                      title={ui.copyChat}
                    >
                      {copiedId === 'copy-all' ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                    <button
                      type="button"
                      className="lg-btn-icon"
                      onClick={resetChat}
                      aria-label={copy.reset}
                      title={copy.reset}
                    >
                      <RotateCcw size={16} />
                    </button>
                  </>
                )}
                <button type="button" className="lg-btn-icon" onClick={onClose} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* 3 Practical Recruiter Workspace Tabs */}
            <div className="nb-ai-tabs" role="tablist" aria-label="HozAI modes">
              {(
                [
                  { id: 'chat', label: ui.tabChat, Icon: MessageSquare },
                  { id: 'fit', label: ui.tabFit, Icon: Briefcase },
                  { id: 'brief', label: ui.tabBrief, Icon: ClipboardList }
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`nb-ai-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setTab(id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="nb-ai-tab-bg"
                        className="nb-ai-tab__bg"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="nb-ai-tab__content">
                      <Icon size={14} />
                      <span>{label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: CONVERSATIONAL AI CHAT */}
            {tab === 'chat' && (
              <div className="nb-ai-tab-panel">
                <div
                  className="lg-ai-body"
                  ref={bodyRef}
                  onScroll={handleBodyScroll}
                  role="log"
                  aria-live="polite"
                >
                  {messages.length === 0 && (
                    <motion.div
                      className="nb-ai-welcome-wrap"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      {/* Compact Identity Banner */}
                      <div className="nb-ai-id-card">
                        <img
                          src="/assets/me.jpg"
                          alt="Hozaifa Abozaid"
                          width={46}
                          height={46}
                          className="nb-ai-id-avatar"
                        />
                        <div className="nb-ai-id-copy">
                          <h3>{copy.welcomeTitle}</h3>
                          <p>{copy.welcomeBody}</p>
                        </div>
                      </div>

                      <div className="nb-ai-starter-lbl">{ui.welcomeBadge}</div>

                      {/* 2x2 Tactile Zero-Keyboard Starter Cards */}
                      <div className="nb-ai-starters">
                        {ui.starters.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            className={`nb-starter-card ${st.goFit ? 'is-accent' : ''}`}
                            onClick={() => {
                              if (st.goFit) {
                                setTab('fit');
                              } else if (st.prompt) {
                                void sendMessage(st.prompt, false);
                              }
                            }}
                          >
                            <span className="nb-starter-ic">{renderStarterIcon(st.icon)}</span>
                            <span className="nb-starter-txt">
                              <strong>{st.title}</strong>
                              <small>{st.sub}</small>
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {messages.map((m, idx) => {
                    const isLastModel = m.role === 'model' && idx === messages.length - 1;
                    const isCopied = copiedId === m.id;
                    return (
                      <motion.div
                        key={m.id}
                        ref={isLastModel ? lastModelMsgRef : undefined}
                        className={`lg-ai-msg lg-ai-msg--${m.role}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                      >
                        <div className="lg-ai-msg-top">
                          <span className="lg-ai-msg-meta">
                            {m.role === 'user' ? copy.you : 'HozAI'}
                            {m.time && <span className="nb-ai-time tabular" dir="ltr">{m.time}</span>}
                          </span>
                          {m.role === 'model' && m.source && (
                            <span className={`lg-ai-src ${m.source === 'live' ? 'is-live' : ''}`}>
                              <Zap size={10} />
                              <span>{m.source === 'live' ? ui.liveTag : ui.instantTag}</span>
                            </span>
                          )}
                        </div>

                        {m.fitCard && (
                          <div className="nb-fit-inline">
                            <div className="nb-fit-inline__head">
                              <span>{ui.fitScoreLabel}</span>
                              <strong className="tabular">{m.fitCard.score}% · {m.fitCard.tier}</strong>
                            </div>
                            <div className="nb-fit-bar">
                              <div style={{ width: `${m.fitCard.score}%` }} />
                            </div>
                          </div>
                        )}

                        {m.role === 'user' ? (
                          <div className="lg-ai-user-text">{m.text}</div>
                        ) : (
                          <div
                            className="lg-ai-md"
                            dangerouslySetInnerHTML={{ __html: renderMarkdown(m.text) }}
                          />
                        )}

                        {m.role === 'model' && (
                          <>
                            <div className="lg-ai-actions">
                              <button
                                type="button"
                                className={isCopied ? 'is-copied' : ''}
                                onClick={() => void copyText(m.text, `${copy.copy} ✓`, m.id)}
                              >
                                {isCopied ? <Check size={13} /> : <Copy size={13} />}
                                <span>{isCopied ? ui.copiedLabel : copy.copy}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (navigator.share) {
                                    navigator.share({ title: 'HozAI', text: m.text }).catch(() => {});
                                  } else {
                                    void copyText(m.text, `${copy.copy} ✓`, m.id);
                                  }
                                }}
                              >
                                <Share2 size={13} />
                                <span>{copy.share}</span>
                              </button>
                              {m.showCvAction && (
                                <button
                                  type="button"
                                  className="lg-ai-act-accent"
                                  onClick={() => {
                                    onClose();
                                    onOpenCv();
                                  }}
                                >
                                  <Eye size={13} />
                                  <span>{ui.actionCv}</span>
                                </button>
                              )}
                              {m.showContactActions && (
                                <a
                                  href="https://wa.me/hzifa"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="lg-ai-act-blue"
                                >
                                  <MessageCircle size={13} />
                                  <span>{ui.actionWa}</span>
                                </a>
                              )}
                            </div>

                            {isLastModel && m.followUps && m.followUps.length > 0 && !busy && (
                              <div className="lg-ai-followups">
                                {m.followUps.map((f) => (
                                  <button
                                    key={f}
                                    type="button"
                                    className="lg-followup-btn"
                                    onClick={() => void sendMessage(f, false)}
                                  >
                                    {f}
                                  </button>
                                ))}
                              </div>
                            )}
                          </>
                        )}
                      </motion.div>
                    );
                  })}

                  {busy && (
                    <motion.div
                      className="lg-ai-msg lg-ai-msg--model lg-ai-thinking"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="lg-ai-msg-top">
                        <span className="lg-ai-msg-meta">HozAI</span>
                      </div>
                      <div className="lg-thinking-row">
                        <span className="lg-pulse-orb" />
                        <span>{copy.thinking[thinkIdx]}</span>
                      </div>
                      <div className="nb-ai-skel" aria-hidden="true">
                        <span style={{ width: '92%' }} />
                        <span style={{ width: '74%' }} />
                        <span style={{ width: '56%' }} />
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Floating Scroll-to-Latest Button */}
                <AnimatePresence>
                  {showScrollBtn && (
                    <motion.button
                      type="button"
                      className="nb-ai-scroll-btn"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      onClick={() => scrollToBottom(true)}
                    >
                      <ArrowDown size={13} />
                      <span>{ui.scrollLatest}</span>
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Clean Bottom Composer — Never steals focus automatically */}
                <div className="lg-ai-foot">
                  <form
                    className="lg-ai-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (busy) {
                        abortRef.current?.abort();
                      } else {
                        void sendMessage(input, false);
                      }
                    }}
                  >
                    <textarea
                      ref={inputRef}
                      className="lg-ai-input"
                      rows={1}
                      value={input}
                      placeholder={copy.placeholder}
                      enterKeyHint="send"
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          void sendMessage(input, false);
                        }
                      }}
                    />
                    {busy ? (
                      <button
                        type="submit"
                        className="lg-btn nb-ai-stop-btn lg-btn--sq"
                        aria-label={ui.stopLabel}
                        title={ui.stopLabel}
                      >
                        <Square size={15} fill="currentColor" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="lg-btn lg-btn--primary lg-btn--sq"
                        disabled={!input.trim()}
                        aria-label="Send"
                      >
                        <Send size={17} />
                      </button>
                    )}
                  </form>
                </div>
              </div>
            )}

            {/* TAB 2: DEDICATED JOB FIT ANALYZER */}
            {tab === 'fit' && (
              <motion.div
                key="tab-fit"
                className="nb-fit-pane"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
              >
                <div className="nb-fit-intro">
                  <h3>{ui.fitTitle}</h3>
                  <p>{ui.fitSub}</p>
                </div>

                <div className="nb-fit-presets">
                  <span className="nb-fit-presets__lbl">{ui.fitPresetsLabel}</span>
                  <div className="nb-fit-presets__row">
                    {ui.fitPresets.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        disabled={fitBusy}
                        className={`lg-chip-btn ${activePreset === p.id ? 'is-active' : ''}`}
                        onClick={() => void handleRunFit(p.jd, p.id)}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="nb-fit-editor-wrap">
                  <div className="nb-fit-toolbar">
                    <button type="button" className="nb-fit-tool-btn" onClick={() => void handlePasteJd()}>
                      <ClipboardPaste size={13} />
                      <span>{ui.fitPasteBtn}</span>
                    </button>
                    {jdInput && (
                      <button
                        type="button"
                        className="nb-fit-tool-btn"
                        onClick={() => {
                          setJdInput('');
                          setFitResult(null);
                          setActivePreset(null);
                        }}
                      >
                        <Trash2 size={13} />
                        <span>{ui.fitClearBtn}</span>
                      </button>
                    )}
                  </div>
                  <textarea
                    className="nb-fit-textarea"
                    rows={3}
                    value={jdInput}
                    onChange={(e) => {
                      setJdInput(e.target.value);
                      setActivePreset(null);
                    }}
                    placeholder={ui.fitPlaceholder}
                  />
                </div>

                <div className="nb-fit-actions-top">
                  <button
                    type="button"
                    className="nb-btn nb-btn--sm nb-btn--accent"
                    disabled={!jdInput.trim() || fitBusy}
                    onClick={() => void handleRunFit(jdInput, activePreset)}
                  >
                    <Sparkles size={15} />
                    <span>{fitBusy ? ui.statusThinking : ui.fitBtn}</span>
                  </button>
                  <button
                    type="button"
                    className="nb-btn nb-btn--sm nb-btn--paper"
                    disabled={!jdInput.trim() || busy}
                    onClick={() => void sendMessage(jdInput, true)}
                  >
                    <MessageSquare size={14} />
                    <span>{ui.fitDiscussBtn}</span>
                  </button>
                </div>

                {fitBusy && (
                  <div className="nb-fit-result">
                    <div className="lg-thinking-row">
                      <span className="lg-pulse-orb" />
                      <span>{ui.statusThinking}</span>
                    </div>
                    <div className="nb-ai-skel" aria-hidden="true">
                      <span style={{ width: '90%' }} />
                      <span style={{ width: '72%' }} />
                      <span style={{ width: '58%' }} />
                    </div>
                  </div>
                )}

                {fitResult && !fitBusy && (
                  <motion.div
                    ref={fitResultRef}
                    className={`nb-fit-result ${!fitResult.valid ? 'is-invalid' : ''}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="nb-fit-score-row">
                      <div>
                        <div className="nb-fit-badge-row">
                          <span className={`nb-tag-stamp ${!fitResult.valid || fitResult.score < 40 ? 'is-danger' : 'is-yellow'}`}>
                            {ui.fitScoreLabel}
                          </span>
                          <span className="nb-tag-stamp is-ink tabular">{fitResult.tier}</span>
                          {fitSource && (
                            <span className={`lg-ai-src ${fitSource === 'live' ? 'is-live' : ''}`}>
                              <Zap size={10} />
                              <span>{fitSource === 'live' ? ui.liveTag : ui.instantTag}</span>
                            </span>
                          )}
                        </div>
                        <p className="nb-fit-verdict">{fitResult.verdict}</p>
                      </div>
                      <div className="nb-fit-big tabular">{fitResult.score}%</div>
                    </div>

                    <div className="nb-fit-bar nb-fit-bar--lg">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${fitResult.score}%` }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>

                    {/* 4-Dimension Breakdown Matrix (only for valid roles) */}
                    {fitResult.valid && (
                      <div className="nb-fit-sec">
                        <span className="nb-fit-sec-lbl">{ui.fitBreakdownLabel}</span>
                        <div className="nb-fit-matrix">
                          {fitResult.breakdown.map((b) => (
                            <div key={b.id} className="nb-fit-dim">
                              <div className="nb-fit-dim__top">
                                <span>{b.label}</span>
                                <strong className="tabular">{b.score}%</strong>
                              </div>
                              <div className="nb-fit-bar">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${b.score}%` }}
                                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {fitResult.matchedSkills.length > 0 && (
                      <div className="nb-fit-sec">
                        <span className="nb-fit-sec-lbl">{ui.fitMatchedLabel}</span>
                        <div className="nb-fit-tags">
                          {fitResult.matchedSkills.map((sk) => (
                            <span key={sk} className="nb-tag-stamp">
                              <CheckCircle2 size={12} style={{ marginInlineEnd: 4 }} />
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <ul className="nb-fit-bullets">
                      {fitResult.strengths.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>

                    {fitResult.languageHighlights.length > 0 && (
                      <div className="nb-fit-sec">
                        <span className="nb-fit-sec-lbl">{ui.fitLangLabel}</span>
                        <div className="nb-fit-tags">
                          {fitResult.languageHighlights.map((l) => (
                            <span key={l} className="nb-tag-stamp is-blue">
                              {l}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {fitResult.valid && fitResult.score >= 40 && (
                      <div className="nb-fit-foot">
                        <button
                          type="button"
                          className="nb-btn nb-btn--sm nb-btn--paper"
                          onClick={() =>
                            void copyText(
                              `${ui.fitTitle}: ${fitResult.score}% (${fitResult.tier})\n${fitResult.verdict}\n- ${fitResult.strengths.join('\n- ')}\n${fitResult.recommendedAction}`,
                              ui.fitCopied,
                              'fit-report'
                            )
                          }
                        >
                          {copiedId === 'fit-report' ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedId === 'fit-report' ? ui.copiedLabel : ui.fitCopyReport}</span>
                        </button>
                        <a
                          className="nb-btn nb-btn--sm nb-btn--primary"
                          href={`https://wa.me/hzifa?text=${encodeURIComponent(
                            `HozAI Fit (${fitResult.score}%): ${jdInput.slice(0, 180)}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle size={14} />
                          <span>{ui.actionWa}</span>
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* TAB 3: EXECUTIVE RECRUITER BRIEF */}
            {tab === 'brief' && (
              <motion.div
                key="tab-brief"
                className="nb-brief-pane"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
              >
                <div className="nb-brief-card">
                  <div className="nb-brief-head">
                    <h3>{ui.briefTitle}</h3>
                    <span className="nb-tag-stamp is-yellow">HZIFA33.COM</span>
                  </div>

                  <dl className="nb-brief-list">
                    {ui.briefRows.map((row) => (
                      <div key={row.k} className="nb-brief-row">
                        <dt>{row.k}</dt>
                        <dd>{row.v}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* Quick One-Tap Contact Copies */}
                  <div className="nb-brief-quick">
                    <button
                      type="button"
                      className="nb-fit-tool-btn"
                      onClick={() => void copyText('wahdany2003@gmail.com', ui.copiedLabel, 'brief-email')}
                    >
                      {copiedId === 'brief-email' ? <Check size={13} /> : <Copy size={13} />}
                      <span>{ui.briefCopyEmail}: wahdany2003@gmail.com</span>
                    </button>
                    <button
                      type="button"
                      className="nb-fit-tool-btn"
                      onClick={() => void copyText('@hzifa', ui.copiedLabel, 'brief-phone')}
                    >
                      {copiedId === 'brief-phone' ? <Check size={13} /> : <Copy size={13} />}
                      <span dir="ltr">@hzifa</span>
                    </button>
                  </div>

                  <div className="nb-brief-actions">
                    <button
                      type="button"
                      className="nb-btn nb-btn--sm nb-btn--accent"
                      onClick={() => void copyText(buildRecruiterBriefText(lang), ui.briefCopied, 'brief-all')}
                    >
                      {copiedId === 'brief-all' ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedId === 'brief-all' ? ui.copiedLabel : ui.briefCopyBtn}</span>
                    </button>
                    <button
                      type="button"
                      className="nb-btn nb-btn--sm nb-btn--paper"
                      onClick={() => {
                        onClose();
                        onOpenCv();
                      }}
                    >
                      <Eye size={14} />
                      <span>{ui.actionCv}</span>
                    </button>
                    <a
                      className="nb-btn nb-btn--sm nb-btn--paper"
                      href="/assets/cv.pdf"
                      download="Hozaifa_Abozaid_CV.pdf"
                    >
                      <Download size={14} />
                      <span>{ui.actionDownloadCv}</span>
                    </a>
                    <a
                      className="nb-btn nb-btn--sm nb-btn--primary"
                      href="https://wa.me/hzifa"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={14} />
                      <span>{ui.actionWa}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
