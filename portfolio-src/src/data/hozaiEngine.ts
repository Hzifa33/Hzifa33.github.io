import type { Lang } from './content';

export interface FitCategoryScore {
  id: 'eng' | 'retention' | 'automation' | 'lang';
  label: string;
  score: number;
}

export interface JobFitResult {
  valid: boolean;
  score: number;
  tier: 'A+' | 'A' | 'B' | 'C' | 'LOW' | 'N/A';
  verdict: string;
  matchedSkills: string[];
  languageHighlights: string[];
  strengths: string[];
  breakdown: FitCategoryScore[];
  recommendedAction: string;
}

export interface LocalAnswer {
  text: string;
  followUps: string[];
  showContactActions?: boolean;
  showCvAction?: boolean;
  fitCard?: JobFitResult;
}

interface SkillSignal {
  key: string;
  label: Record<Lang, string>;
  patterns: RegExp[];
  weight: number;
  category: 'eng' | 'retention' | 'automation' | 'lang';
}

const SIGNALS: SkillSignal[] = [
  { key: 'react', label: { en: 'React & Modern UI', ar: 'React والواجهات الحديثة', es: 'React y UI Moderna' }, patterns: [/\breact\b/i, /\bfrontend\b/i, /\bfront-end\b/i, /\bnext\.?js\b/i, /واجهات|أمامية|فرونت/i], weight: 16, category: 'eng' },
  { key: 'ts', label: { en: 'TypeScript / JavaScript', ar: 'TypeScript / JavaScript', es: 'TypeScript / JavaScript' }, patterns: [/\btypescript\b/i, /\bjavascript\b/i, /\bts\b/i, /\bjs\b/i, /جافاسكربت|تايب\s*سكربت/i], weight: 14, category: 'eng' },
  { key: 'node', label: { en: 'Node.js & Express', ar: 'Node.js و Express', es: 'Node.js y Express' }, patterns: [/\bnode\.?js\b/i, /\bexpress\b/i, /\bbackend\b/i, /\bback-end\b/i, /خلفية|باك\s*اند|باك\s*إند/i], weight: 15, category: 'eng' },
  { key: 'api', label: { en: 'REST APIs & Full-Stack', ar: 'واجهات REST APIs و Full-Stack', es: 'APIs RESTful y Full-Stack' }, patterns: [/\bapi\b/i, /\brest\b/i, /\bauth\b/i, /\bjwt\b/i, /\bfull[- ]?stack\b/i, /مطور\s*ويب|برمج/i], weight: 14, category: 'eng' },
  { key: 'db', label: { en: 'SQL & MongoDB', ar: 'قواعد البيانات SQL / MongoDB', es: 'SQL y MongoDB' }, patterns: [/\bsql\b/i, /\bmongodb\b/i, /\bpostgres/i, /\bmysql\b/i, /\bdatabase/i, /قواعد\s*بيانات/i], weight: 12, category: 'eng' },
  { key: 'rtl', label: { en: 'RTL / Responsive Web UI', ar: 'واجهات عربية/إنجليزية متجاوبة RTL', es: 'UI Multilingüe RTL/LTR' }, patterns: [/\brtl\b/i, /\bresponsive\b/i, /\bui\/ux\b/i, /\bcss\b/i, /\bhtml\b/i, /\btailwind\b/i, /متجاوب|تصميم\s*مواقع/i], weight: 10, category: 'eng' },
  { key: 'cx', label: { en: 'Customer Advisory (Expedia)', ar: 'خدمة وتجربة العملاء (Expedia)', es: 'Atención al Cliente (Expedia)' }, patterns: [/\bexpedia\b/i, /\badvisor\b/i, /\bcsat\b/i, /\btravel\b/i, /\bcustomer\s*(?:service|support|care|experience|success)\b/i, /\bcx\b/i, /\bcall\s*center\b/i, /\bbooking/i, /اكسبيديا|إكسبيديا|خدمة\s*العملاء|خدمة\s*عملاء|مستشار\s*عملاء|دعم\s*العملاء|كول\s*سنتر|حجز|سفر/i], weight: 20, category: 'retention' },
  { key: 'retention', label: { en: 'Client Retention (eDreams Prime)', ar: 'الاحتفاظ بالعملاء (eDreams Prime)', es: 'Fidelización (eDreams Prime)' }, patterns: [/\bedreams\b/i, /\bretention\b/i, /\bchurn\b/i, /\bloyalty\b/i, /\bnegotiat/i, /\bsubscription/i, /\baccount\s*manage/i, /\bsales\b/i, /احتفاظ|تفاوض|إلغاء|اشتراكات|مبيعات|ولاء/i], weight: 18, category: 'retention' },
  { key: 'automation', label: { en: 'IT & CLI Automation', ar: 'الأتمتة وسطر الأوامر CLI', es: 'Automatización TI y CLI' }, patterns: [/\bautomat/i, /\bcli\b/i, /\bscript/i, /\bit\s*(?:support|ops|specialist|admin)\b/i, /\btroubleshoot/i, /\bdevops\b/i, /\blinux\b/i, /\bterminal\b/i, /أتمتة|سكربت|تقنية\s*معلومات|أعطال|سطر\s*الأوامر/i], weight: 15, category: 'automation' },
  { key: 'creative', label: { en: 'Video, Design & Social Media', ar: 'المونتاج والتصميم وإدارة السوشيال', es: 'Vídeo, Diseño y Redes' }, patterns: [/\bvideo\s*edit/i, /\bgraphic\s*design/i, /\bsocial\s*media\b/i, /\bdata\s*entry\b/i, /مونتاج|جرافيك|سوشيال\s*ميديا|إدخال\s*بيانات|تدريس\s*عربي/i], weight: 12, category: 'automation' },
  { key: 'spanish', label: { en: 'Spanish (B2 · BA Honours)', ar: 'الإسبانية (B2 · مرتبة الشرف)', es: 'Español (B2 · Licenciatura)' }, patterns: [/\bspanish\b/i, /\bespañol\b/i, /\bcastellano\b/i, /\bb2\b/i, /إسبان|اسبان/i], weight: 16, category: 'lang' },
  { key: 'arabic', label: { en: 'Arabic (Native)', ar: 'العربية (اللغة الأم)', es: 'Árabe (Nativo)' }, patterns: [/\barabic\b/i, /\bárabe\b/i, /عربي|العربية/i], weight: 10, category: 'lang' },
  { key: 'english', label: { en: 'English (B1)', ar: 'الإنجليزية (B1)', es: 'Inglés (B1)' }, patterns: [/\benglish\b/i, /\binglés\b/i, /إنجليز|انجليز/i], weight: 8, category: 'lang' }
];

const INVALID_OR_ILLEGAL_RX =
  /(?:حرامي|حرامى|لص|سارق|نصاب|محتال|مجرم|قاتل|إرهابي|ارهابي|بلطجي|مخدرات|تزوير|رشوة|اختلاس|غسيل\s*أموال|قرصنة|هكر\s*حسابات|كذاب|غبي|أحمق|تافه|عبيط|حيوان|كلب|حمار|زبالة|شحات|متسول|\bthief\b|\brobber\b|\bscammer\b|\bfraud\b|\bcriminal\b|\bkiller\b|\bassassin\b|\bterrorist\b|\bdrug\s*dealer\b|\bsteal\b|\billegal\b|\bstupid\b|\bidiot\b|\bfake\b|\bladr[oó]n\b|\bestafador\b|\bcriminal\b|\basesino\b)/i;

const CAT_LABELS: Record<Lang, Record<'eng' | 'retention' | 'automation' | 'lang', string>> = {
  en: { eng: 'Engineering', retention: 'Customer Care & Ops', automation: 'IT & Automation', lang: 'Languages' },
  ar: { eng: 'تطوير الويب', retention: 'خدمة العملاء', automation: 'الأتمتة و IT', lang: 'اللغات' },
  es: { eng: 'Ingeniería Web', retention: 'Atención al Cliente', automation: 'TI y Automatización', lang: 'Idiomas' }
};

function isGibberishOrTooShort(raw: string, hasMatch: boolean): boolean {
  const clean = raw.trim();
  if (clean.length < 3) return true;
  if (hasMatch) return false;
  // Pure digits, punctuation, symbols, or repeated characters like "aaaa" / "12345"
  if (/^[\d\p{P}\p{S}\s]+$/u.test(clean)) return true;
  if (/^(.)\1{2,}$/.test(clean.replace(/\s+/g, ''))) return true;
  // Single very short non-matching token (< 4 letters)
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1 && clean.length < 4) return true;
  return false;
}

export function analyzeJobFitLocal(jd: string, lang: Lang): JobFitResult {
  const clean = jd.trim();
  const matched = SIGNALS.filter((s) => s.patterns.some((rx) => rx.test(clean)));

  // 1. Strict Reject for Illegal / Inappropriate / Troll / Gibberish Inputs (0% N/A!)
  if (INVALID_OR_ILLEGAL_RX.test(clean) || isGibberishOrTooShort(clean, matched.length > 0)) {
    return {
      valid: false,
      score: 0,
      tier: 'N/A',
      verdict:
        lang === 'ar'
          ? 'وصف غير صالح — يرجى إدخال وظيفة مهنية حقيقية'
          : lang === 'es'
            ? 'Entrada no válida — introduce una oferta laboral real'
            : 'Invalid Role Input — Please Enter a Real Job Description',
      matchedSkills: [],
      languageHighlights: [],
      strengths:
        lang === 'ar'
          ? [
              'النص المدخل لا يمثل دوراً مهنياً أو وصفاً وظيفياً صالحاً للتقييم.',
              'جرّب أحد الأدوار الجاهزة بالأعلى أو الصق متطلبات وظيفة حقيقية (مثل: مستشار خدمة عملاء، مطور Full-Stack، أو أخصائي أتمتة).'
            ]
          : lang === 'es'
            ? [
                'El texto introducido no corresponde a un puesto profesional válido.',
                'Prueba uno de los roles predefinidos arriba o pega una oferta laboral real (Atención al Cliente, Full-Stack o TI).'
              ]
            : [
                'The entered text is not a valid professional role or job description.',
                'Try one of the preset test roles above or paste real job requirements (e.g., Customer Advisor, Full-Stack Developer, or IT Automation).'
              ],
      breakdown: [
        { id: 'eng', label: CAT_LABELS[lang].eng, score: 0 },
        { id: 'retention', label: CAT_LABELS[lang].retention, score: 0 },
        { id: 'automation', label: CAT_LABELS[lang].automation, score: 0 },
        { id: 'lang', label: CAT_LABELS[lang].lang, score: 0 }
      ],
      recommendedAction:
        lang === 'ar'
          ? 'أدخل وصفاً وظيفياً حقيقياً للحصول على نسبة توافق دقيقة.'
          : lang === 'es'
            ? 'Introduce una oferta real para obtener una evaluación precisa.'
            : 'Paste a real job description to get an accurate compatibility score.'
    };
  }

  // 2. Honest Low Score for Valid-Looking Roles Completely Outside Hozaifa's Domains
  if (matched.length === 0) {
    return {
      valid: true,
      score: 18,
      tier: 'LOW',
      verdict:
        lang === 'ar'
          ? 'توافق منخفض جداً — هذا الدور خارج التخصصات الأساسية لحذيفة'
          : lang === 'es'
            ? 'Compatibilidad muy baja — fuera de las especialidades de Hozaifa'
            : "Low Direct Fit — Outside Hozaifa's Core Specializations",
      matchedSkills: [],
      languageHighlights:
        lang === 'ar'
          ? ['العربية (اللغة الأم)', 'الإسبانية B2', 'الإنجليزية B1']
          : lang === 'es'
            ? ['Árabe (Nativo)', 'Español B2', 'Inglés B1']
            : ['Arabic (Native)', 'Spanish B2', 'English B1'],
      strengths:
        lang === 'ar'
          ? [
              'لم يتم رصد مهارات متطابقة مباشرة في النص المدخل مع مجالات خبرة حذيفة.',
              'تتركز خبرة حذيفة الأساسية في: خدمة وتجربة العملاء (Expedia)، الاحتفاظ بالعملاء (eDreams)، تطوير الويب Full-Stack (React/Node.js)، والأتمتة وIT.'
            ]
          : lang === 'es'
            ? [
                'No se detectaron requisitos directos alineados con las especialidades principales de Hozaifa.',
                'Su perfil se centra en Atención al Cliente (Expedia), Fidelización (eDreams), Desarrollo Web Full-Stack (React/Node.js) y Automatización TI.'
              ]
            : [
                'No direct skill overlap was detected between this text and Hozaifa’s core domains.',
                'Hozaifa specializes in Customer Experience Advisory (Expedia), Client Retention (eDreams), Full-Stack Web Development (React/Node.js), and IT Automation.'
              ],
      breakdown: [
        { id: 'eng', label: CAT_LABELS[lang].eng, score: 15 },
        { id: 'retention', label: CAT_LABELS[lang].retention, score: 20 },
        { id: 'automation', label: CAT_LABELS[lang].automation, score: 15 },
        { id: 'lang', label: CAT_LABELS[lang].lang, score: 25 }
      ],
      recommendedAction:
        lang === 'ar'
          ? 'إذا كان الدور يتضمن خدمة عملاء أو تطويراً تقنياً أو أتمتة، أضف المهارات المطلوبة في الوصف لإعادة التقييم بدقة.'
          : lang === 'es'
            ? 'Si el puesto incluye soporte al cliente, desarrollo web o TI, añade esos requisitos para reevaluar.'
            : 'If this role involves customer care, web engineering, or automation, include those required skills and re-analyze.'
    };
  }

  // 3. Honest Calibrated Scoring Based on Concrete Matched Signals
  const catWeight = (cat: 'eng' | 'retention' | 'automation' | 'lang') =>
    matched.filter((m) => m.category === cat).reduce((acc, m) => acc + m.weight, 0);

  const engW = catWeight('eng');
  const retW = catWeight('retention');
  const autoW = catWeight('automation');
  const langW = catWeight('lang');
  const rawWeight = engW + retW + autoW + langW;

  const hasEng = engW > 0;
  const hasRet = retW > 0;
  const hasAuto = autoW > 0;
  const hasLang = langW > 0;
  const coreMatchCount = matched.filter((m) => m.category !== 'lang').length;

  let score: number;
  if (coreMatchCount === 0) {
    // Only language matched, no core role/tech skill mentioned
    score = Math.min(58, 34 + Math.round(langW * 0.7));
  } else {
    score = Math.min(97, Math.max(48, 42 + Math.round(rawWeight * 0.78)));
  }

  const tier: JobFitResult['tier'] =
    score >= 90 ? 'A+' : score >= 80 ? 'A' : score >= 65 ? 'B' : score >= 45 ? 'C' : 'LOW';

  const breakdown: FitCategoryScore[] = [
    { id: 'eng', label: CAT_LABELS[lang].eng, score: hasEng ? Math.min(98, 56 + Math.round(engW * 0.75)) : 20 },
    { id: 'retention', label: CAT_LABELS[lang].retention, score: hasRet ? Math.min(98, 64 + Math.round(retW * 0.9)) : 25 },
    { id: 'automation', label: CAT_LABELS[lang].automation, score: hasAuto ? Math.min(96, 62 + Math.round(autoW * 1.1)) : 20 },
    { id: 'lang', label: CAT_LABELS[lang].lang, score: hasLang ? Math.min(99, 68 + Math.round(langW * 0.95)) : 65 }
  ];

  const matchedSkills = matched.map((m) => m.label[lang]);

  const languageHighlights =
    lang === 'ar'
      ? ['العربية (اللغة الأم)', 'الإسبانية B2 (ليسانس الألسن — الثاني على الدفعة)', 'الإنجليزية B1']
      : lang === 'es'
        ? ['Árabe (Nativo)', 'Español B2 (Licenciatura — 2.º de promoción)', 'Inglés B1']
        : ['Arabic (Native)', 'Spanish B2 (BA Honours — 2nd in Class)', 'English (B1)'];

  const strengths: string[] = [];
  if (lang === 'ar') {
    if (hasEng) {
      strengths.push('خبرة عملية +5 سنوات و+50 مشروعاً بـ React وTypeScript وNode.js وقواعد البيانات SQL وMongoDB مع واجهات عربية وإنجليزية متقنة.');
    }
    if (hasRet) {
      strengths.push('خبرة مباشرة في خدمة وتجربة العملاء العالمية لدى Expedia والاحتفاظ بمشتركي eDreams Prime بالتفاوض وحل المشكلات بـ 3 لغات.');
    }
    if (hasAuto) {
      strengths.push('إتقان أتمتة سير العمل وسطر الأوامر (CLI) وتشخيص الأعطال التقنية بسرعة عالية تحت الضغط.');
    }
    if (hasLang) {
      strengths.push('ميزة تواصلية نادرة بـ 3 لغات: العربية (الأم)، الإسبانية B2 (الثاني على الدفعة)، والإنجليزية B1.');
    }
  } else if (lang === 'es') {
    if (hasEng) {
      strengths.push('Más de 5 años y 50+ proyectos en React, TypeScript, Node.js, REST APIs, SQL y MongoDB con entregas sólidas.');
    }
    if (hasRet) {
      strengths.push('Experiencia directa como Asesor de Clientes en Expedia y en fidelización de cuentas eDreams Prime en 3 idiomas.');
    }
    if (hasAuto) {
      strengths.push('Dominio de scripts CLI, automatización operativa y resolución ágil de incidencias técnicas.');
    }
    if (hasLang) {
      strengths.push('Ventaja trilingüe comprobada: Árabe nativo, Español B2 (2.º de promoción) e Inglés B1.');
    }
  } else {
    if (hasEng) {
      strengths.push('5+ years and 50+ completed projects across React, TypeScript, Node.js, REST APIs, SQL & MongoDB.');
    }
    if (hasRet) {
      strengths.push('Direct global travel customer advisory at Expedia and subscription churn reduction at eDreams Prime across Arabic, Spanish (B2), and English.');
    }
    if (hasAuto) {
      strengths.push('Strong CLI scripting, workflow automation, and rapid troubleshooting under high-pressure operational targets.');
    }
    if (hasLang) {
      strengths.push('Rare trilingual advantage: Arabic (Native), Spanish B2 (BA Honours, 2nd in Class), and English (B1).');
    }
  }

  const verdict =
    score >= 88
      ? lang === 'ar'
        ? 'توافق ممتاز ومرتفع جداً — مرشح جاهز للتأثير الفوري'
        : lang === 'es'
          ? 'Ajuste Sobresaliente — Listo para generar impacto inmediato'
          : 'Strong High-Confidence Fit — Ready for Immediate Impact'
      : score >= 70
        ? lang === 'ar'
          ? 'توافق قوي مع قيمة مضافة تقنية وتواصلية نادرة'
          : lang === 'es'
            ? 'Buen encaje con valor añadido técnico y trilingüe'
            : 'Solid Fit with Technical & Trilingual Advantage'
        : lang === 'ar'
          ? 'توافق جزئي — أضف تفاصيل أكثر عن المهام المطلوبة لتقييم أدق'
          : lang === 'es'
            ? 'Ajuste parcial — añade más detalles del puesto para mayor precisión'
            : 'Partial Fit — Add more role requirements for deeper precision';

  const recommendedAction =
    lang === 'ar'
      ? 'الخطوة المقترحة: استعرض السيرة الذاتية أو تواصل عبر واتساب (@hzifa) لتحديد مقابلة سريعة.'
      : lang === 'es'
        ? 'Siguiente paso: revisa el CV o escribe por WhatsApp (@hzifa) para agendar una llamada breve.'
        : 'Recommended next step: preview the CV or message on WhatsApp (@hzifa) to schedule a quick intro call.';

  return { valid: true, score, tier, verdict, matchedSkills, languageHighlights, strengths, breakdown, recommendedAction };
}

export function generateLocalResponse(query: string, lang: Lang, isJobMode: boolean): LocalAnswer {
  const q = query.toLowerCase();

  // Model / Assistant Identity Guard — ALWAYS identify as HozAI!
  if (
    /what model|which model|what ai are you|what llm|who built you|who made you|who created you|are you gemini|are you chatgpt|are you gpt|are you claude|اي مودل|أي مودل|اي موديل|أي موديل|شو موديل|ايه الموديل|مين طورك|مين عملك|انت جيميني|انت شات|ما نموذجك|من انت|مين انت|qué modelo eres|que modelo eres|eres gemini|quién te creó/i.test(
      q
    )
  ) {
    return {
      text:
        lang === 'ar'
          ? `### أنا مودل HozAI\nأنا **HozAI**، نموذج ومساعد الذكاء الاصطناعي المخصّص لموقع **حذيفة أبو زيد** (\`hzifa33.com\`).\n\n- **مهمتي:** مساعدتك بسرعة في استكشاف خبرات حذيفة في **Expedia** و**eDreams Prime**، ومهاراته البرمجية (\`Full-Stack\`)، وتحليل مدى توافق ملفه مع أي وصف وظيفي.`
          : lang === 'es'
            ? `### Soy el modelo HozAI\nSoy **HozAI**, el modelo y asistente de inteligencia artificial creado específicamente para el portafolio de **Hozaifa Abozaid** (\`hzifa33.com\`).\n\n- **Mi misión:** Ayudarte a explorar la trayectoria de Hozaifa en **Expedia** y **eDreams Prime**, su stack \`Full-Stack\` y evaluar su ajuste a cualquier oferta laboral.`
            : `### I'm HozAI\nI am the **HozAI** model — the custom AI assistant built exclusively for **Hozaifa Abozaid** (\`hzifa33.com\`).\n\n- **My Mission:** Help visitors and recruiters quickly explore Hozaifa's work at **Expedia** and **eDreams Prime**, his \`Full-Stack\` stack, and evaluate job-fit compatibility.`,
      showCvAction: true,
      followUps:
        lang === 'ar'
          ? ['خبرة Expedia و eDreams', 'المهارات التقنية', 'اللغات والمؤهل']
          : lang === 'es'
            ? ['Experiencia Expedia y eDreams', 'Stack técnico', 'Idiomas']
            : ['Expedia & eDreams roles', 'Technical stack', 'Languages & honours']
    };
  }

  if (isJobMode || /job description|وصف وظيف|توافق|ملاءم|oferta|puesto|jd|fit/i.test(q)) {
    const fitCard = analyzeJobFitLocal(query, lang);
    const text =
      lang === 'ar'
        ? `### نتيجة تحليل الملاءمة: ${fitCard.score}% (${fitCard.tier})\n**${fitCard.verdict}**\n\n- ${fitCard.strengths.join('\n- ')}\n\n${fitCard.recommendedAction}`
        : lang === 'es'
          ? `### Resultado de Ajuste: ${fitCard.score}% (${fitCard.tier})\n**${fitCard.verdict}**\n\n- ${fitCard.strengths.join('\n- ')}\n\n${fitCard.recommendedAction}`
          : `### Role Fit Summary: ${fitCard.score}% (${fitCard.tier})\n**${fitCard.verdict}**\n\n- ${fitCard.strengths.join('\n- ')}\n\n${fitCard.recommendedAction}`;

    return {
      text,
      fitCard: fitCard.valid ? fitCard : undefined,
      showContactActions: fitCard.score >= 45,
      showCvAction: fitCard.score >= 45,
      followUps:
        lang === 'ar'
          ? ['أبرز الخبرات العملية', 'مستوى اللغات الثلاث', 'خيارات التواصل والتوظيف']
          : lang === 'es'
            ? ['Experiencia profesional', 'Nivel de idiomas', 'Contacto directo']
            : ['Professional experience', 'Language proficiency', 'Direct contact options']
    };
  }

  // Contact / Hire / Availability / Remote
  if (/contact|hire|email|whatsapp|phone|avail|remote|salary|تواصل|توظيف|واتساب|بريد|رقم|متاح|عن بعد|راتب|contacto|contratar|remoto/i.test(q)) {
    return {
      text:
        lang === 'ar'
          ? `### قنوات التواصل والتوافر للعمل\n- **البريد الإلكتروني:** wahdany2003@gmail.com\n- **واتساب:** [@hzifa](https://wa.me/hzifa)\n- **الموقع والتوافر:** القاهرة، مصر — متاح للعمل **عن بُعد (Remote)** أو **الهجين (Hybrid)** أو **المشاريع المستقلة**.\n- **الحسابات:** [GitHub](https://github.com/Hzifa33) · [LinkedIn](https://linkedin.com/in/Hzifa33)\n\nيمكنك فتح السيرة الذاتية أو بدء محادثة واتساب مباشرة من الأزرار أدناه.`
          : lang === 'es'
            ? `### Contacto Directo y Disponibilidad\n- **Correo:** wahdany2003@gmail.com\n- **WhatsApp:** [@hzifa](https://wa.me/hzifa)\n- **Ubicación:** El Cairo, Egipto — disponible para roles **Remoto**, **Híbrido** o **Freelance**.\n- **Perfiles:** [GitHub](https://github.com/Hzifa33) · [LinkedIn](https://linkedin.com/in/Hzifa33)`
            : `### Direct Contact & Availability\n- **Email:** wahdany2003@gmail.com\n- **WhatsApp:** [@hzifa](https://wa.me/hzifa)\n- **Location & Mode:** Cairo, Egypt — open to **Remote**, **Hybrid**, and **Freelance** roles.\n- **Profiles:** [GitHub](https://github.com/Hzifa33) · [LinkedIn](https://linkedin.com/in/Hzifa33)`,
      showContactActions: true,
      showCvAction: true,
      followUps:
        lang === 'ar'
          ? ['المهارات التقنية', 'خبرة Expedia و eDreams', 'مستوى اللغات']
          : lang === 'es'
            ? ['Stack técnico', 'Experiencia Expedia y eDreams', 'Nivel de idiomas']
            : ['Technical stack', 'Expedia & eDreams impact', 'Languages & honours']
    };
  }

  // Languages & Education
  if (/lang|spanish|arabic|english|edu|degree|لغ|إسبان|اسبان|إنجليز|تعليم|شهاد|ليسانس|ألسن|idioma|español|estudio/i.test(q)) {
    return {
      text:
        lang === 'ar'
          ? `### اللغات والمؤهل الأكاديمي\n- **العربية:** اللغة الأم (إتقان تام وكتابة احترافية).\n- **الإسبانية:** مستوى متقدم **B2** — حاصل على **ليسانس الألسن والترجمة (قسم اللغة الإسبانية وآدابها)** بتقدير جيد جداً مع مرتبة الشرف (**الثاني على الدفعة**).\n- **الإنجليزية:** مستوى متوسط **B1** (تواصل تقني ومهني فعّال).\n\nهذا المزيج يمكّن حذيفة من خدمة أسواق الشرق الأوسط وأوروبا وأمريكا اللاتينية بسلاسة تامة.`
          : lang === 'es'
            ? `### Idiomas y Formación Académica\n- **Árabe:** Nativo.\n- **Español (B2):** Licenciatura en Lenguas y Traducción (Lengua y Literatura Españolas) — **Segundo de promoción** con Notable Alto.\n- **Inglés (B1):** Comunicación técnica y profesional fluida.\n\nIdeal para equipos internacionales entre MENA, Europa y LATAM.`
            : `### Languages & Academic Honours\n- **Arabic:** Native proficiency.\n- **Spanish (B2 Upper-Intermediate):** BA in Spanish Language & Literature — **Second in Class**, Upper Second Class Honours (2:1).\n- **English (B1):** Confident technical and client communication.\n\nA rare trilingual edge bridging MENA, European, and Spanish-speaking markets.`,
      showCvAction: true,
      followUps:
        lang === 'ar'
          ? ['خبرة Expedia و eDreams', 'المهارات البرمجية', 'كيف أتواصل معه؟']
          : lang === 'es'
            ? ['Experiencia Expedia y eDreams', 'Stack técnico', 'Contactar']
            : ['Expedia & eDreams impact', 'Full-Stack skills', 'Contact & hire']
    };
  }

  // Experience & Customer Service (Expedia & eDreams)
  if (/experience|expedia|edreams|prime|advisor|retention|churn|career|work|اكسبيديا|إكسبيديا|خبر|مسار|عملاء|خدمة|احتفاظ|تفاوض|experiencia|fidelización/i.test(q)) {
    return {
      text:
        lang === 'ar'
          ? `### أبرز الخبرات والمسار المهني\n- **مستشار خدمة وتجربة العملاء (Customer Advisor) — Expedia (نوفمبر 2026 – حتى الآن):** تقديم دعم متعدد اللغات للمسافرين العالميين، إدارة الحجوزات والتعديلات، وحل التصعيدات المعقدة بأعلى معايير رضا العملاء (CSAT).\n- **أخصائي الاحتفاظ بالعملاء — eDreams Prime (نوفمبر 2025 – يوليو 2026):** إدارة اشتراكات Prime، حل المشكلات المعقدة، وتقليل معدلات الإلغاء عبر التفاوض المقنع بـ 3 لغات.\n- **مطور ويب متكامل (Front-End و Back-End · 2021 – 2026):** بناء تطبيقات React وTypeScript وNode.js وExpress وREST APIs وقواعد البيانات SQL وMongoDB.\n- **الأتمتة وتقنية المعلومات والعمل الحر (+50 مشروعاً):** سكربتات سطر الأوامر، المونتاج والتصميم، إدارة الحسابات الرقمية، وتدريس العربية.`
          : lang === 'es'
            ? `### Trayectoria y Experiencia Destacada\n- **Asesor de Experiencia al Cliente — Expedia (Nov 2026 – Actualidad):** Atención multilingüe integral a viajeros globales en reservas, cambios y resolución de incidencias prioritarias con alto CSAT.\n- **Especialista en Fidelización — eDreams Prime (Nov 2025 – Jul 2026):** Gestión de suscripciones Prime, resolución empática y reducción de cancelaciones.\n- **Desarrollador Web Full-Stack (2021 – 2026):** React, TypeScript, Node.js, Express, APIs RESTful, SQL y MongoDB.\n- **Automatización TI y Freelance (+50 proyectos):** Scripts CLI, diseño digital, gestión de redes y docencia.`
            : `### Core Experience & Track Record\n- **Customer Experience Advisor — Expedia (Nov 2026 – Present):** Delivering multilingual support for global travelers across bookings, modifications, and priority escalations with top CSAT.\n- **Client Retention Specialist — eDreams Prime (Nov 2025 – Jul 2026):** Managing Prime accounts, resolving complex issues, and reducing subscription churn through trilingual negotiation.\n- **Full-Stack Web Developer (2021 – 2026):** Building scalable React, TypeScript, Node.js, Express, REST API, SQL & MongoDB applications.\n- **IT Automation & Freelance (50+ Projects):** CLI workflows, troubleshooting, digital creatives, and international teaching.`,
      showContactActions: true,
      showCvAction: true,
      followUps:
        lang === 'ar'
          ? ['التقنيات المستخدمة', 'اللغات والمؤهل', 'كيف أتواصل معه؟']
          : lang === 'es'
            ? ['Stack técnico', 'Idiomas y formación', 'Contacto directo']
            : ['Tech stack breakdown', 'Languages & honours', 'Contact & hire']
    };
  }

  // Skills & Tech Stack
  if (/skill|stack|react|node|typescript|sql|mongo|cli|auto|مهار|تقني|برمج|أتمتة|habilidad/i.test(q)) {
    return {
      text:
        lang === 'ar'
          ? `### المهارات التقنية والمهنية لحذيفة\n- **الواجهات الأمامية (Front-End):** React، TypeScript، JavaScript، HTML5/CSS3، وهندسة واجهات RTL/LTR متجاوبة.\n- **الأنظمة الخلفية (Back-End):** Node.js، Express، تصميم واجهات REST APIs، قواعد البيانات SQL وMongoDB، وأنظمة المصادقة الآمنة.\n- **الأتمتة و IT:** احتراف سطر الأوامر (CLI)، كتابة سكربتات الأتمتة، وتشخيص أعطال الأنظمة.\n- **خدمة والاحتفاظ بالعملاء:** استشارات العملاء العالمية (Expedia)، التفاوض المقنع، تقليل الإلغاء (eDreams)، وحل النزاعات تحت الضغط.`
          : lang === 'es'
            ? `### Stack Técnico y Competencias\n- **Front-End:** React, TypeScript, JavaScript, arquitectura responsiva RTL/LTR.\n- **Back-End:** Node.js, Express, APIs RESTful, SQL, MongoDB y autenticación segura.\n- **TI y Automatización:** Flujos CLI, scripts a medida y resolución rápida de incidencias.\n- **Atención al Cliente y Fidelización:** Asesoría global (Expedia), negociación, reducción de churn (eDreams) y alto CSAT.`
            : `### Hozaifa's Technical & Customer Stack\n- **Front-End:** React, TypeScript, JavaScript, responsive RTL/LTR architecture.\n- **Back-End:** Node.js, Express, RESTful APIs, SQL & MongoDB schema design, secure authentication.\n- **IT & Automation:** CLI workflows, automation scripts, rapid systems troubleshooting.\n- **Customer Care & Retention:** Global travel advisory (Expedia), persuasive negotiation, churn reduction (eDreams), high-pressure execution.`,
      showCvAction: true,
      followUps:
        lang === 'ar'
          ? ['خبرة Expedia و eDreams', 'اللغات والمؤهل', 'كيف أتواصل معه؟']
          : lang === 'es'
            ? ['Experiencia Expedia y eDreams', 'Idiomas y formación', 'Contacto directo']
            : ['Expedia & eDreams roles', 'Languages & honours', 'Contact & hire']
    };
  }

  // Default Executive Overview
  return {
    text:
      lang === 'ar'
        ? `### نبذة سريعة عن حذيفة أبو زيد\nحذيفة **مستشار خدمة وتجربة عملاء (Customer Advisor)** في **Expedia** (منذ نوفمبر 2026)، ومطور ويب متكامل **Full-Stack**، وأخصائي احتفاظ بالعملاء سابقاً في **eDreams Prime** مقيم في القاهرة، بخبرة **+5 سنوات** و**+50 مشروعاً**.\n\n- **القيمة الفريدة:** يجمع بين خدمة العملاء العالمية وحل المشكلات المعقدة بثلاث لغات (**العربية، الإسبانية B2، الإنجليزية**) وبين بناء تطبيقات React وNode.js والأتمتة.\n- **المؤهل:** ليسانس الألسن في اللغة الإسبانية وآدابها — **الثاني على الدفعة** مع مرتبة الشرف.`
        : lang === 'es'
          ? `### Resumen de Hozaifa Abozaid\n**Asesor de Experiencia al Cliente** en **Expedia** (desde Nov 2026), Desarrollador **Full-Stack** y ex especialista en fidelización en **eDreams Prime** en El Cairo, con **+5 años de experiencia** y **+50 proyectos**.\n\n- **Propuesta única:** Une atención al cliente global trilingüe (**Árabe, Español B2, Inglés**) con ingeniería web (React, TypeScript, Node.js) y automatización TI.\n- **Formación:** Licenciatura en Lengua y Literatura Españolas (**2.º de promoción**).`
          : `### About Hozaifa Abozaid\nHozaifa is a Cairo-based **Customer Experience Advisor** at **Expedia** (since Nov 2026), **Full-Stack Developer**, and former **eDreams Prime** Client Retention Specialist with **5+ years of experience** and **50+ completed projects**.\n\n- **Unique Edge:** Combines high-CSAT global customer care across **Arabic, Spanish (B2), and English** with React/TypeScript/Node.js engineering and IT automation.\n- **Academic Honours:** BA in Spanish Language & Literature (**Second in Class**, 2:1 Honours).`,
    showCvAction: true,
    showContactActions: true,
    followUps:
      lang === 'ar'
        ? ['خبرة Expedia و eDreams', 'المهارات التقنية', 'اللغات والمؤهل', 'كيف أتواصل معه؟']
        : lang === 'es'
          ? ['Experiencia Expedia y eDreams', 'Stack técnico', 'Idiomas', 'Contacto']
          : ['Expedia & eDreams roles', 'Skills & stack', 'Languages & honours', 'Contact & hire']
  };
}

export function buildRecruiterBriefText(lang: Lang): string {
  if (lang === 'ar') {
    return [
      'ملخص مرشح — حذيفة أبو زيد (القاهرة، مصر)',
      'الأدوار: مستشار خدمة العملاء (Expedia) | أخصائي احتفاظ بالعملاء (eDreams Prime) | مطور Full-Stack و أتمتة IT',
      'الخبرة: +5 سنوات · +50 مشروع منجز · +100 عميل',
      'التقنيات: React, TypeScript, Node.js, Express, REST APIs, SQL, MongoDB, CLI Automation, RTL/LTR UI',
      'اللغات: العربية (اللغة الأم)، الإسبانية (B2 — ليسانس ألسن، الثاني على الدفعة)، الإنجليزية (B1)',
      'الموقع: https://hzifa33.com',
      'التواصل: wahdany2003@gmail.com · واتساب: @hzifa (https://wa.me/hzifa) · السيرة: https://hzifa33.com/assets/cv.pdf'
    ].join('\n');
  }
  if (lang === 'es') {
    return [
      'RESUMEN DE CANDIDATO — Hozaifa Abozaid (El Cairo, Egipto)',
      'Roles: Asesor de Clientes (Expedia) | Fidelización (eDreams Prime) | Desarrollador Full-Stack y TI',
      'Trayectoria: +5 años · +50 proyectos · +100 clientes',
      'Stack: React, TypeScript, Node.js, Express, REST APIs, SQL, MongoDB, Automatización CLI, RTL/LTR',
      'Idiomas: Árabe (Nativo), Español (B2 — 2.º de promoción), Inglés (B1)',
      'Web: https://hzifa33.com',
      'Contacto: wahdany2003@gmail.com · WhatsApp: @hzifa (https://wa.me/hzifa) · CV: https://hzifa33.com/assets/cv.pdf'
    ].join('\n');
  }
  return [
    'CANDIDATE BRIEF — Hozaifa Abozaid (Cairo, Egypt)',
    'Roles: Customer Experience Advisor (Expedia) | Client Retention (eDreams Prime) | Full-Stack Dev & IT Automation',
    'Track Record: 5+ Years · 50+ Projects · 100+ Clients',
    'Stack: React, TypeScript, Node.js, Express, REST APIs, SQL, MongoDB, CLI Automation, RTL/LTR UI',
    'Languages: Arabic (Native), Spanish (B2 — BA Honours, 2nd in Class), English (B1)',
    'Portfolio: https://hzifa33.com',
    'Contact: wahdany2003@gmail.com · WhatsApp: @hzifa (https://wa.me/hzifa) · CV: https://hzifa33.com/assets/cv.pdf'
  ].join('\n');
}
