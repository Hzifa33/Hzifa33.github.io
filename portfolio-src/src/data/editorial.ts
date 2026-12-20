import type { Lang } from './content';

export interface EditorialPack {
  shortBrand: string;
  skipToContent: string;
  menuLabel: string;
  heroGreet: string;
  heroFirstName: string;
  heroRole1: string;
  heroRole2: string;
  heroRole3: string;
  heroCvShort: string;
  heroMicroTrust: string;
  heroScrollHint: string;
  langsStat: string;
  askAiShort: string;
  currentBadge: string;
  skillsPromptHint: string;
  skillPromptTemplate: (skill: string) => string;
  marqueeExtra: string[];
  whoPrefix: string;
  whoName: string;
  whoSuffix: string;
  aiBadge: string;
  aiCardTitle: string;
  aiCardDesc: string;
  aiCardBtn: string;
  aiCardFitBtn: string;
  contactPhoneCopied: string;
  contactShareBtn: string;
  contactSharedToast: string;
  contactVcardBtn: string;
  contactVcardToast: string;
  quickMsgTitle: string;
  quickMsgPlaceholder: string;
  quickMsgWaBtn: string;
  quickMsgMailBtn: string;
  quickMsgIntents: { id: string; label: string; prefix: string }[];
  railLabels: Record<string, string>;
  footerBio: string;
  footerColExplore: string;
  footerColLang: string;
  footerLoc: string;
  backToTop: string;
  cvLabels: {
    quickView: string;
    pdfView: string;
    openTab: string;
    print: string;
    pdfFallback: string;
  };
  cmdLabels: {
    title: string;
    placeholder: string;
    empty: string;
    groupActions: string;
    groupNavigate: string;
    groupPrefs: string;
    previewCv: string;
    downloadCv: string;
    jobFit: string;
    askAi: string;
    copyEmail: string;
    copyPhone: string;
    openWa: string;
    shareSite: string;
    saveVcard: string;
    toggleTheme: string;
    navExperience: string;
    navSkills: string;
    navAbout: string;
    navContact: string;
    escHint: string;
    enterHint: string;
  };
}

export const EDITORIAL: Record<Lang, EditorialPack> = {
  en: {
    shortBrand: 'HOZAIFA',
    skipToContent: 'Skip to main content',
    menuLabel: 'Menu',
    heroGreet: "Hey, I'm",
    heroFirstName: 'Hozaifa.',
    heroRole1: 'Customer Advisor',
    heroRole2: 'Full-Stack Dev',
    heroRole3: 'IT & Automation',
    heroCvShort: 'Download CV',
    heroMicroTrust: 'Cairo · AR · ES B2 · EN',
    heroScrollHint: 'Scroll to explore',
    langsStat: 'Languages',
    askAiShort: 'Ask HozAI',
    currentBadge: 'CURRENT ROLE',
    skillsPromptHint: 'Tap any skill to ask HozAI for real examples',
    skillPromptTemplate: (skill) => `Give concrete examples of Hozaifa's real work with "${skill}".`,
    marqueeExtra: ['Expedia · eDreams Prime', 'RTL / LTR Architecture', 'Arabic · Spanish · English'],
    whoPrefix: 'Who is ',
    whoName: 'Hozaifa',
    whoSuffix: '?',
    aiBadge: 'AI RECRUITER COPILOT',
    aiCardTitle: 'Evaluating role fit? Test HozAI.',
    aiCardDesc: 'Paste any job description for an instant compatibility score, matched skills breakdown, or a ready-to-share recruiter brief.',
    aiCardBtn: 'Open HozAI Chat',
    aiCardFitBtn: 'Run Job-Fit Analyzer',
    contactPhoneCopied: 'WhatsApp username copied!',
    contactShareBtn: 'Share Site',
    contactSharedToast: 'Portfolio link copied!',
    contactVcardBtn: 'Save vCard',
    contactVcardToast: 'Contact card downloaded!',
    quickMsgTitle: 'Quick Direct Message',
    quickMsgPlaceholder: 'Short note (role, project scope, or timeline)…',
    quickMsgWaBtn: 'Send via WhatsApp',
    quickMsgMailBtn: 'Send via Email',
    quickMsgIntents: [
      { id: 'hire', label: 'Full-Time Role', prefix: 'Hi Hozaifa, reaching out about a Full-Time opportunity:' },
      { id: 'freelance', label: 'Freelance Build', prefix: 'Hi Hozaifa, I have a web/automation project:' },
      { id: 'retention', label: 'Retention / Ops', prefix: 'Hi Hozaifa, interested in your Client Retention & trilingual expertise:' }
    ],
    railLabels: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact'
    },
    footerBio: 'Customer Experience Advisor at Expedia, Full-Stack Developer, and IT & Automation specialist — Cairo.',
    footerColExplore: 'Explore',
    footerColLang: 'Language',
    footerLoc: 'CAIRO, EG',
    backToTop: 'TOP',
    cvLabels: {
      quickView: 'Quick View',
      pdfView: 'PDF Viewer',
      openTab: 'Open PDF',
      print: 'Print Resume',
      pdfFallback: 'Your browser cannot render inline PDFs. Open or download the full PDF below.'
    },
    cmdLabels: {
      title: 'Quick Command Palette',
      placeholder: 'Type a command or search sections…',
      empty: 'No matching commands.',
      groupActions: 'Recruiter Actions',
      groupNavigate: 'Navigate',
      groupPrefs: 'Appearance & Language',
      previewCv: 'Preview CV (Quick View & PDF)',
      downloadCv: 'Download CV PDF',
      jobFit: 'Run Job-Fit Analyzer (Paste JD)',
      askAi: 'Ask HozAI Assistant',
      copyEmail: 'Copy Email Address',
      copyPhone: 'Copy WhatsApp (@hzifa)',
      openWa: 'Open WhatsApp Chat',
      shareSite: 'Share Portfolio URL',
      saveVcard: 'Download Contact vCard',
      toggleTheme: 'Toggle Dark / Light Mode',
      navAbout: 'Jump to About & Languages',
      navExperience: 'Jump to Experience',
      navSkills: 'Jump to Skills & Stack',
      navContact: 'Jump to Contact',
      escHint: 'Close',
      enterHint: 'Select'
    }
  },

  ar: {
    shortBrand: 'حذيفة',
    skipToContent: 'انتقل إلى المحتوى الرئيسي',
    menuLabel: 'القائمة',
    heroGreet: 'أهلاً، أنا',
    heroFirstName: 'حذيفة.',
    heroRole1: 'مستشار خدمة العملاء',
    heroRole2: 'مطور Full-Stack',
    heroRole3: 'الأتمتة وتقنية المعلومات',
    heroCvShort: 'السيرة الذاتية',
    heroMicroTrust: 'القاهرة · عربي · إسباني B2 · إنجليزي',
    heroScrollHint: 'مرّر للاستكشاف',
    langsStat: 'لغات',
    askAiShort: 'اسأل HozAI',
    currentBadge: 'الدور الحالي',
    skillsPromptHint: 'اضغط على أي مهارة لسؤال HozAI عن أمثلة عملية',
    skillPromptTemplate: (skill) => `أعطني أمثلة عملية ملموسة على خبرة حذيفة وإتقانه لمهارة "${skill}".`,
    marqueeExtra: ['Expedia · eDreams Prime', 'هندسة واجهات RTL / LTR', 'العربية · الإسبانية · الإنجليزية'],
    whoPrefix: 'من هو ',
    whoName: 'حذيفة',
    whoSuffix: '؟',
    aiBadge: 'مساعد التوظيف الذكي',
    aiCardTitle: 'تقيّم ملاءمتي لوظيفة؟ جرّب HozAI.',
    aiCardDesc: 'الصق أي وصف وظيفي لتحصل فوراً على نسبة التوافق، المهارات المطابقة، أو بطاقة ملخص جاهزة للمشاركة مع فريق التوظيف.',
    aiCardBtn: 'افتح محادثة HozAI',
    aiCardFitBtn: 'محلل توافق الوظيفة',
    contactPhoneCopied: 'تم نسخ يوزر واتساب!',
    contactShareBtn: 'مشاركة الموقع',
    contactSharedToast: 'تم نسخ رابط الموقع!',
    contactVcardBtn: 'حفظ جهة اتصال',
    contactVcardToast: 'تم تحميل بطاقة التواصل!',
    quickMsgTitle: 'رسالة مباشرة سريعة',
    quickMsgPlaceholder: 'اكتب نبذة سريعة (الوظيفة، المشروع، أو الموعد المتوقع)…',
    quickMsgWaBtn: 'إرسال عبر واتساب',
    quickMsgMailBtn: 'إرسال عبر البريد',
    quickMsgIntents: [
      { id: 'hire', label: 'وظيفة بدوام كامل', prefix: 'مرحباً حذيفة، أتواصل معك بخصوص فرصة وظيفية:' },
      { id: 'freelance', label: 'مشروع عمل حر', prefix: 'مرحباً حذيفة، لدي مشروع تطوير ويب / أتمتة:' },
      { id: 'retention', label: 'ولاء العملاء', prefix: 'مرحباً حذيفة، مهتم بخبرتك في الاحتفاظ بالعملاء واللغات:' }
    ],
    railLabels: {
      home: 'الرئيسية',
      about: 'عني',
      experience: 'الخبرات',
      skills: 'المهارات',
      contact: 'تواصل'
    },
    footerBio: 'مستشار خدمة وتجربة العملاء في Expedia، مطور ويب متكامل Full-Stack، وأخصائي أتمتة وتقنية معلومات — القاهرة.',
    footerColExplore: 'تصفح',
    footerColLang: 'اللغة',
    footerLoc: 'القاهرة، مصر',
    backToTop: 'للأعلى',
    cvLabels: {
      quickView: 'عرض سريع',
      pdfView: 'ملف PDF',
      openTab: 'فتح PDF',
      print: 'طباعة السيرة',
      pdfFallback: 'لا يدعم متصفحك عرض PDF المضمن مباشرة. يمكنك فتح الملف أو تحميله من الأزرار أدناه.'
    },
    cmdLabels: {
      title: 'لوحة الأوامر السريعة',
      placeholder: 'اكتب أمراً أو ابحث عن قسم…',
      empty: 'لا توجد أوامر مطابقة.',
      groupActions: 'إجراءات سريعة',
      groupNavigate: 'التنقل في الصفحة',
      groupPrefs: 'المظهر واللغة',
      previewCv: 'معاينة السيرة الذاتية',
      downloadCv: 'تحميل السيرة الذاتية PDF',
      jobFit: 'تحليل ملاءمة وظيفة (الصق الوصف)',
      askAi: 'اسأل مساعد HozAI',
      copyEmail: 'نسخ البريد الإلكتروني',
      copyPhone: 'نسخ يوزر واتساب (@hzifa)',
      openWa: 'فتح محادثة واتساب',
      shareSite: 'مشاركة رابط الموقع',
      saveVcard: 'تحميل بطاقة اتصال vCard',
      toggleTheme: 'تبديل الوضع الداكن / الفاتح',
      navAbout: 'الانتقال إلى نبذة عني واللغات',
      navExperience: 'الانتقال إلى الخبرات المهنية',
      navSkills: 'الانتقال إلى المهارات',
      navContact: 'الانتقال إلى التواصل',
      escHint: 'إغلاق',
      enterHint: 'تنفيذ'
    }
  },

  es: {
    shortBrand: 'HOZAIFA',
    skipToContent: 'Saltar al contenido principal',
    menuLabel: 'Menú',
    heroGreet: 'Hola, soy',
    heroFirstName: 'Hozaifa.',
    heroRole1: 'Asesor de Clientes',
    heroRole2: 'Dev Full-Stack',
    heroRole3: 'TI y Automatización',
    heroCvShort: 'Descargar CV',
    heroMicroTrust: 'El Cairo · AR · ES B2 · EN',
    heroScrollHint: 'Desliza para explorar',
    langsStat: 'Idiomas',
    askAiShort: 'Consultar HozAI',
    currentBadge: 'ROL ACTUAL',
    skillsPromptHint: 'Pulsa cualquier etiqueta para pedir ejemplos a HozAI',
    skillPromptTemplate: (skill) => `Dame ejemplos concretos de la experiencia real de Hozaifa con "${skill}".`,
    marqueeExtra: ['Expedia · eDreams Prime', 'Arquitectura RTL / LTR', 'Árabe · Español · Inglés'],
    whoPrefix: '¿Quién es ',
    whoName: 'Hozaifa',
    whoSuffix: '?',
    aiBadge: 'COPILOTO DE SELECCIÓN IA',
    aiCardTitle: '¿Evaluando mi perfil? Prueba HozAI.',
    aiCardDesc: 'Pega una oferta para ver la compatibilidad real, habilidades coincidentes o copiar una ficha ejecutiva lista para tu equipo.',
    aiCardBtn: 'Abrir Chat HozAI',
    aiCardFitBtn: 'Analizar Oferta',
    contactPhoneCopied: '¡Usuario de WhatsApp copiado!',
    contactShareBtn: 'Compartir',
    contactSharedToast: '¡Enlace copiado!',
    contactVcardBtn: 'Guardar vCard',
    contactVcardToast: '¡Tarjeta vCard descargada!',
    quickMsgTitle: 'Mensaje Rápido Directo',
    quickMsgPlaceholder: 'Escribe una nota breve (puesto, proyecto o plazo)…',
    quickMsgWaBtn: 'Enviar por WhatsApp',
    quickMsgMailBtn: 'Enviar por Correo',
    quickMsgIntents: [
      { id: 'hire', label: 'Tiempo Completo', prefix: 'Hola Hozaifa, te contacto por una vacante a tiempo completo:' },
      { id: 'freelance', label: 'Proyecto Freelance', prefix: 'Hola Hozaifa, tengo un proyecto web / automatización:' },
      { id: 'retention', label: 'Fidelización', prefix: 'Hola Hozaifa, me interesa tu perfil de retención trilingüe:' }
    ],
    railLabels: {
      home: 'Inicio',
      about: 'Perfil',
      experience: 'Experiencia',
      skills: 'Skills',
      contact: 'Contacto'
    },
    footerBio: 'Asesor de Experiencia al Cliente en Expedia, Desarrollador Full-Stack y especialista TI — El Cairo.',
    footerColExplore: 'Explorar',
    footerColLang: 'Idioma',
    footerLoc: 'EL CAIRO, EG',
    backToTop: 'SUBIR',
    cvLabels: {
      quickView: 'Vista Rápida',
      pdfView: 'Visor PDF',
      openTab: 'Abrir PDF',
      print: 'Imprimir CV',
      pdfFallback: 'Tu navegador no muestra PDFs incrustados. Abre o descarga el PDF completo abajo.'
    },
    cmdLabels: {
      title: 'Paleta de Comandos',
      placeholder: 'Escribe un comando o busca una sección…',
      empty: 'Sin resultados.',
      groupActions: 'Acciones Rápidas',
      groupNavigate: 'Navegar',
      groupPrefs: 'Tema e Idioma',
      previewCv: 'Ver CV (Vista Rápida y PDF)',
      downloadCv: 'Descargar CV PDF',
      jobFit: 'Analizar Oferta Laboral (HozAI)',
      askAi: 'Preguntar a HozAI',
      copyEmail: 'Copiar Correo Electrónico',
      copyPhone: 'Copiar WhatsApp (@hzifa)',
      openWa: 'Abrir Chat de WhatsApp',
      shareSite: 'Compartir Enlace',
      saveVcard: 'Descargar Tarjeta vCard',
      toggleTheme: 'Cambiar Modo Oscuro / Claro',
      navAbout: 'Ir a Perfil e Idiomas',
      navExperience: 'Ir a Experiencia',
      navSkills: 'Ir a Competencias',
      navContact: 'Ir a Contacto',
      escHint: 'Cerrar',
      enterHint: 'Ejecutar'
    }
  }
};
