export type Lang = 'en' | 'ar' | 'es';

export type GlassTone = 'turquoise' | 'petrol' | 'gold' | 'emerald' | 'ocean' | 'amber';

export interface ExperienceItem {
  id: string;
  cats: ('eng' | 'client' | 'creative')[];
  date: string;
  company: string;
  role: string;
  tone: GlassTone;
  icon: 'headset' | 'code' | 'server' | 'film' | 'megaphone' | 'database' | 'book';
  bullets: string[];
  projects?: { name: string; url: string }[];
}

export interface PortfolioCopy {
  seo: {
    title: string;
    description: string;
  };
  brandName: string;
  brandSub: string;
  nav: { home: string; about: string; experience: string; skills: string; contact: string };
  aiBtn: string;
  hero: {
    avail: string;
    loc: string;
    greeting: string;
    name: string;
    roles: { label: string; tone: GlassTone }[];
    ctaContact: string;
    ctaCv: string;
    ctaPreviewCv: string;
    expBadge: string;
    status: string;
  };
  about: {
    eyebrow: string;
    title: string;
    sub: string;
    bioTitle: string;
    locTag: string;
    bio: string;
    bioPills: string[];
    statsTitle: string;
    stats: { num: number; label: string; tone: GlassTone }[];
    eduTitle: string;
    eduRank: string;
    eduDegree: string;
    eduGrade: string;
    eduFaculty: string;
    langTitle: string;
    langBadge: string;
    langs: { name: string; pct: number; tone: GlassTone }[];
  };
  exp: {
    eyebrow: string;
    title: string;
    sub: string;
    filters: { key: 'all' | 'eng' | 'client' | 'creative'; label: string }[];
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    sub: string;
    techTitle: string;
    techBadge: string;
    techTags: string[];
    techItems: string[];
    softTitle: string;
    softBadge: string;
    softTags: string[];
    softItems: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    directTitle: string;
    emailLabel: string;
    copyBtn: string;
    copied: string;
    waLabel: string;
    chatBtn: string;
    socialTitle: string;
  };
  footer: { rights: string };
  ai: {
    sub: string;
    welcomeTitle: string;
    welcomeBody: string;
    placeholder: string;
    jobPlaceholder: string;
    powered: string;
    reset: string;
    you: string;
    copy: string;
    share: string;
    retry: string;
    errTitle: string;
    errBody: string;
    thinking: string[];
    chips: { label: string; prompt: string; job?: boolean }[];
  };
  cvModal: { title: string; download: string };
}

export const CONTENT: Record<Lang, PortfolioCopy> = {
  en: {
    seo: {
      title: 'Hozaifa Abozaid | Customer Experience Advisor & Full-Stack Developer',
      description:
        'Hozaifa Abozaid is a Customer Experience Advisor at Expedia, Full-Stack Developer (React, TypeScript, Node.js), and IT Automation specialist in Cairo.'
    },
    brandName: 'HOZAIFA',
    brandSub: 'PORTFOLIO · CAIRO',
    nav: { home: 'Home', about: 'About', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    aiBtn: 'Ask HozAI',
    hero: {
      avail: 'Available for Work',
      loc: 'Cairo, Egypt',
      greeting: "Hello, I'm",
      name: 'Hozaifa Abozaid',
      roles: [
        { label: 'Customer Experience Advisor', tone: 'gold' },
        { label: 'Full-Stack Developer', tone: 'turquoise' },
        { label: 'IT & Automation Specialist', tone: 'emerald' }
      ],
      ctaContact: 'Get in Touch',
      ctaCv: 'Download CV',
      ctaPreviewCv: 'Preview CV',
      expBadge: '5+ Years Experience',
      status: 'Available Now'
    },
    about: {
      eyebrow: 'Who Am I',
      title: 'About Me',
      sub: 'A blend of multilingual customer advisory, full-stack development, and automation engineering.',
      bioTitle: 'Professional Overview',
      locTag: 'Cairo, Egypt',
      bio: 'A dedicated Customer Experience Advisor at Expedia with a strong background in client retention (eDreams Prime), full-stack web development, and IT automation. I combine technical precision with empathetic multilingual communication to solve complex problems and deliver measurable impact.',
      bioPills: ['Customer Advisory (Expedia)', 'Client Retention', 'Full-Stack Engineering', 'Automation & IT'],
      statsTitle: 'Key Track Record',
      stats: [
        { num: 5, label: 'Years Experience', tone: 'turquoise' },
        { num: 50, label: 'Projects Done', tone: 'gold' },
        { num: 100, label: 'Happy Clients', tone: 'emerald' }
      ],
      eduTitle: 'Academic Formation',
      eduRank: 'Second in Class',
      eduDegree: 'BA in Languages and Translation – Spanish Language and Literature',
      eduGrade: 'Upper Second Class Honours (2:1)',
      eduFaculty: 'Faculty of Languages & Translation',
      langTitle: 'Language Mastery',
      langBadge: 'Trilingual',
      langs: [
        { name: 'Arabic (Native)', pct: 100, tone: 'turquoise' },
        { name: 'Spanish (Upper Intermediate B2)', pct: 75, tone: 'gold' },
        { name: 'English (Intermediate B1)', pct: 55, tone: 'emerald' }
      ]
    },
    exp: {
      eyebrow: 'Career Path',
      title: 'Professional Experience',
      sub: 'Proven track record across software engineering, customer loyalty, and digital management.',
      filters: [
        { key: 'all', label: 'All Roles (7)' },
        { key: 'eng', label: 'Engineering' },
        { key: 'client', label: 'Retention & Growth' },
        { key: 'creative', label: 'Creative & Teaching' }
      ],
      items: [
        {
          id: 'expedia', cats: ['client'], date: 'November 2026 – Present', company: 'Expedia · Customer Support',
          role: 'Customer Experience Advisor', tone: 'gold', icon: 'headset',
          bullets: [
            'Delivering end-to-end multilingual customer support for global travelers across bookings, modifications, and complex itinerary resolutions.',
            'Resolving high-priority escalations with empathy, accuracy, and speed to uphold top customer satisfaction (CSAT).',
            'Advising customers on travel policies, flexible options, and tailored solutions in Arabic, Spanish (B2), and English.'
          ]
        },
        {
          id: 'edreams', cats: ['client'], date: 'November 2025 – July 2026', company: 'eDreams · Prime Subscription',
          role: 'Customer Service Representative - Client Retention', tone: 'turquoise', icon: 'headset',
          bullets: [
            'Managing customer accounts and Prime Subscriptions.',
            'Direct customer interaction to resolve issues, strengthen relationships, and boost company loyalty rates.',
            'Leveraging negotiation and persuasion skills to reduce subscription cancellation rates.'
          ]
        },
        {
          id: 'frontend', cats: ['eng'], date: '2021 – 2025', company: 'Web Development',
          role: 'Front-End Web Developer', tone: 'gold', icon: 'code',
          bullets: [
            'Designing and developing interactive, visually appealing user interfaces for websites.',
            'Writing clean, maintainable code to ensure smooth user experience and responsive design.'
          ]
        },
        {
          id: 'backend', cats: ['eng'], date: '2024 – 2026', company: 'Web Development',
          role: 'Back-End Web Developer', tone: 'petrol', icon: 'server',
          bullets: [
            'Building robust and scalable server-side architectures using Node.js and Express.',
            'Designing and implementing RESTful APIs, database schemas, and secure authentication flows.'
          ]
        },
        {
          id: 'video', cats: ['creative'], date: '4 Years (Freelance)', company: 'Freelance',
          role: 'Video Editor & Graphic Designer', tone: 'amber', icon: 'film',
          bullets: ['Producing and editing professional video content and digital marketing creatives.']
        },
        {
          id: 'social', cats: ['client', 'creative'], date: '3 Years (Freelance)', company: 'Freelance',
          role: 'Social Media Manager', tone: 'ocean', icon: 'megaphone',
          bullets: ['Managing accounts, scheduling content, engaging audiences, and executing growth campaigns.']
        },
        {
          id: 'data', cats: ['eng', 'client'], date: '2 Years (Freelance)', company: 'Freelance',
          role: 'Data Entry Specialist', tone: 'emerald', icon: 'database',
          bullets: ['Processing and entering data with high accuracy, speed, and strict quality verification.']
        },
        {
          id: 'teacher', cats: ['creative'], date: '2 Years', company: 'Education',
          role: 'Arabic & Quran Teacher for Non-Native Speakers', tone: 'gold', icon: 'book',
          bullets: ['Teaching Arabic language fundamentals and Quran recitation to international students.']
        }
      ]
    },
    skills: {
      eyebrow: 'Core Competencies',
      title: 'Skills & Expertise',
      sub: 'A balanced synergy between technical mastery and interpersonal business skills.',
      techTitle: 'Technical Stack',
      techBadge: 'Full-Stack Dev',
      techTags: ['React', 'TypeScript', 'Node.js', 'Express', 'REST APIs', 'SQL & MongoDB', 'CLI & Automation'],
      techItems: [
        'Full-stack web engineering with React, Node.js, Express, JavaScript, and TypeScript.',
        'RESTful API design, database architecture (SQL, MongoDB), and secure authentication.',
        'Command-line proficiency, automation scripts, and systems troubleshooting.'
      ],
      softTitle: 'Customer Service & Retention',
      softBadge: 'Customer Advisor',
      softTags: ['Customer Advisory', 'CSAT Excellence', 'Negotiation', 'Churn Reduction', 'Conflict Resolution'],
      softItems: [
        'Customer Advisory & Care: Delivering calm, accurate, high-CSAT support across global travel accounts (Expedia & eDreams).',
        'Negotiation & Retention: Strong persuasion skills and proven churn reduction expertise.',
        'Multitasking & Resilience: Proven ability to excel in fast-paced, high-pressure environments.'
      ]
    },
    contact: {
      eyebrow: 'Connect',
      title: 'Get In Touch',
      sub: 'Feel free to reach out for freelance projects, full-time opportunities, or collaborations.',
      directTitle: 'Direct Channels',
      emailLabel: 'Email Address',
      copyBtn: 'Copy',
      copied: 'Copied!',
      waLabel: 'WhatsApp Direct',
      chatBtn: 'Start Chat',
      socialTitle: 'Social Presence'
    },
    footer: { rights: 'Hozaifa Abozaid. All rights reserved.' },
    ai: {
      sub: "Hozaifa's AI Assistant",
      welcomeTitle: "Hi there! I'm HozAI",
      welcomeBody: 'Ask me anything about Hozaifa — his skills, experience, projects, or paste a job description to see how well he fits.',
      placeholder: 'Ask about Hozaifa…',
      jobPlaceholder: 'Paste job title or full description…',
      powered: 'Powered by HozAI',
      reset: 'New conversation',
      you: 'You',
      copy: 'Copy',
      share: 'Share',
      retry: 'Retry',
      errTitle: 'Connection Error',
      errBody: 'Could not reach the AI service. Check your connection and try again.',
      thinking: ['Thinking…', 'Analyzing skills & profile…', 'Synthesizing answer…', 'Formatting response…'],
      chips: [
        { label: 'About Hozaifa', prompt: "Tell me about Hozaifa Abozaid — his background and what makes him unique." },
        { label: 'Job Fit Analysis', prompt: '', job: true },
        { label: 'Skills & Stack', prompt: "What are Hozaifa's technical skills and tech stack? Give me a clear breakdown." },
        { label: 'Experience', prompt: "Tell me about Hozaifa's work experience and notable projects." },
        { label: 'Contact & Hire', prompt: "How can I contact or hire Hozaifa? Give me all contact options." },
        { label: 'Languages', prompt: "What languages does Hozaifa speak? How does that benefit employers?" }
      ]
    },
    cvModal: { title: 'Curriculum Vitae', download: 'Download PDF' }
  },

  ar: {
    seo: {
      title: 'حذيفة أبو زيد | مستشار خدمة العملاء ومطور ويب متكامل Full-Stack',
      description:
        'حذيفة أبو زيد، مستشار خدمة وتجربة العملاء في Expedia، مطور ويب متكامل (React وNode.js)، ومتخصص أتمتة وتقنية معلومات في القاهرة، يتقن العربية والإسبانية والإنجليزية.'
    },
    brandName: 'حذيفة أبو زيد',
    brandSub: 'ملف الأعمال · القاهرة',
    nav: { home: 'الرئيسية', about: 'عني', experience: 'الخبرات', skills: 'المهارات', contact: 'تواصل' },
    aiBtn: 'اسأل HozAI',
    hero: {
      avail: 'متاح للعمل والمشاريع',
      loc: 'القاهرة، مصر',
      greeting: 'مرحباً، أنا',
      name: 'حذيفة أبو زيد',
      roles: [
        { label: 'مستشار خدمة العملاء (Customer Advisor)', tone: 'gold' },
        { label: 'مطور ويب متكامل Full-Stack', tone: 'turquoise' },
        { label: 'أخصائي تقنية المعلومات والأتمتة', tone: 'emerald' }
      ],
      ctaContact: 'تواصل معي',
      ctaCv: 'تحميل السيرة الذاتية',
      ctaPreviewCv: 'معاينة السيرة',
      expBadge: 'خبرة +5 سنوات',
      status: 'متواجد الآن'
    },
    about: {
      eyebrow: 'من أنا',
      title: 'نبذة عني',
      sub: 'مزيج متكامل بين استشارات وخدمة العملاء العالمية، تطوير الويب الحديث، والتواصل متعدد اللغات.',
      bioTitle: 'الملف المهني',
      locTag: 'القاهرة، مصر',
      bio: 'مستشار خدمة وتجربة عملاء في Expedia بخبرة قوية في الاحتفاظ بالعملاء (eDreams Prime) وتطوير الويب المتكامل وأتمتة الأنظمة. أجمع بين الدقة التقنية والتواصل الاحترافي متعدد اللغات لتقديم حلول سريعة وتجربة عملاء استثنائية.',
      bioPills: ['خدمة العملاء (Expedia)', 'الاحتفاظ بالعملاء', 'تطوير Full-Stack', 'الأتمتة وتقنية المعلومات'],
      statsTitle: 'سجل الإنجازات',
      stats: [
        { num: 5, label: 'سنوات خبرة', tone: 'turquoise' },
        { num: 50, label: 'مشروع منجز', tone: 'gold' },
        { num: 100, label: 'عميل سعيد', tone: 'emerald' }
      ],
      eduTitle: 'المؤهل الأكاديمي',
      eduRank: 'الثاني على الدفعة',
      eduDegree: 'ليسانس الألسن في اللغات والترجمة – قسم اللغة الإسبانية وآدابها',
      eduGrade: 'جيد جداً مع مرتبة الشرف',
      eduFaculty: 'كلية اللغات والترجمة',
      langTitle: 'اللغات وإتقانها',
      langBadge: '3 لغات',
      langs: [
        { name: 'العربية (اللغة الأم)', pct: 100, tone: 'turquoise' },
        { name: 'الإسبانية (متقدم B2)', pct: 75, tone: 'gold' },
        { name: 'الإنجليزية (متوسط B1)', pct: 55, tone: 'emerald' }
      ]
    },
    exp: {
      eyebrow: 'المسار الوظيفي',
      title: 'الخبرات المهنية',
      sub: 'سجل مهني حافل في هندسة البرمجيات، ولاء العملاء، والإدارة الرقمية.',
      filters: [
        { key: 'all', label: 'جميع الخبرات (7)' },
        { key: 'eng', label: 'التطوير والتقنية' },
        { key: 'client', label: 'العملاء والنمو' },
        { key: 'creative', label: 'التصميم والتعليم' }
      ],
      items: [
        {
          id: 'expedia', cats: ['client'], date: 'نوفمبر 2026 – حتى الآن', company: 'Expedia · خدمة العملاء',
          role: 'مستشار خدمة وتجربة العملاء (Customer Advisor)', tone: 'gold', icon: 'headset',
          bullets: [
            'تقديم دعم شامل ومتعدد اللغات للمسافرين العالميين في إدارة الحجوزات، التعديلات، وحل مشكلات الرحلات المعقدة.',
            'معالجة التصعيدات والحالات الحرجة بدقة واحترافية وسرعة استجابة عالية للحفاظ على أعلى معدلات رضا العملاء (CSAT).',
            'توجيه العملاء بشأن سياسات السفر وتقديم حلول مرنة ومخصصة بالعربية والإسبانية (B2) والإنجليزية.'
          ]
        },
        {
          id: 'edreams', cats: ['client'], date: 'نوفمبر 2025 – يوليو 2026', company: 'eDreams · اشتراكات Prime',
          role: 'ممثل خدمة عملاء - قسم الاحتفاظ بالعملاء', tone: 'turquoise', icon: 'headset',
          bullets: [
            'إدارة حسابات العملاء واشتراكات برايم.',
            'التعامل المباشر مع العملاء لحل المشكلات، تحسين العلاقات، وزيادة معدلات الولاء للشركة.',
            'استخدام مهارات التفاوض والإقناع لتقليل معدلات إلغاء الاشتراكات.'
          ]
        },
        {
          id: 'frontend', cats: ['eng'], date: '2021 – 2025', company: 'تطوير الويب',
          role: 'مطور واجهات أمامية (Front-End)', tone: 'gold', icon: 'code',
          bullets: [
            'تصميم وتطوير واجهات مستخدم تفاعلية وسريعة لمختلف المواقع والتطبيقات.',
            'كتابة كود نظيف وقابل للتطوير لضمان تجربة مستخدم سلسة وتوافق كامل مع جميع الشاشات.'
          ]
        },
        {
          id: 'backend', cats: ['eng'], date: '2024 – 2026', company: 'تطوير الويب',
          role: 'مطور باك إند (Back-End)', tone: 'petrol', icon: 'server',
          bullets: [
            'بناء بنية برمجية قوية وقابلة للتوسع من جانب الخادم باستخدام Node.js و Express.',
            'تصميم وتطوير واجهات برمجية (REST APIs)، وهياكل قواعد البيانات، وأنظمة المصادقة الآمنة.'
          ]
        },
        {
          id: 'video', cats: ['creative'], date: '4 سنوات (عمل حر)', company: 'عمل حر',
          role: 'مونتير ومصمم جرافيك', tone: 'amber', icon: 'film',
          bullets: ['إنتاج ومونتاج مقاطع فيديو احترافية وتصميم مواد بصرية للتسويق الرقمي.']
        },
        {
          id: 'social', cats: ['client', 'creative'], date: '3 سنوات (عمل حر)', company: 'عمل حر',
          role: 'مدير وسائل التواصل الاجتماعي', tone: 'ocean', icon: 'megaphone',
          bullets: ['إدارة الحسابات، جدولة المحتوى، التفاعل مع المتابعين، وتنفيذ حملات لزيادة التفاعل والوصول.']
        },
        {
          id: 'data', cats: ['eng', 'client'], date: 'سنتان (عمل حر)', company: 'عمل حر',
          role: 'أخصائي إدخال بيانات', tone: 'emerald', icon: 'database',
          bullets: ['معالجة وإدخال البيانات بدقة وسرعة عالية، مع مراجعة وتدقيق المعلومات لضمان جودتها.']
        },
        {
          id: 'teacher', cats: ['creative'], date: 'سنتان', company: 'تعليم',
          role: 'معلم لغة عربية وقرآن لغير الناطقين بها', tone: 'gold', icon: 'book',
          bullets: ['تدريس أساسيات وقواعد اللغة العربية وتلاوة القرآن للطلاب من مختلف الجنسيات.']
        }
      ]
    },
    skills: {
      eyebrow: 'الكفاءات الأساسية',
      title: 'المهارات والخبرات',
      sub: 'تكامل احترافي بين المهارات التقنية البرمجية والقدرات التواصلية في إدارة العملاء.',
      techTitle: 'المهارات التقنية',
      techBadge: 'مطور Full-Stack',
      techTags: ['React', 'TypeScript', 'Node.js', 'Express', 'REST APIs', 'SQL و MongoDB', 'الأتمتة والـ CLI'],
      techItems: [
        'تطوير ويب شامل باستخدام React و Node.js و Express و JavaScript و TypeScript.',
        'تصميم واجهات برمجية REST APIs، وقواعد البيانات (SQL, MongoDB)، وأنظمة الأمان.',
        'احتراف سطر الأوامر (Terminal)، وبناء سكربتات الأتمتة، واستكشاف أخطاء الأنظمة وإصلاحها.'
      ],
      softTitle: 'خدمة العملاء والاحتفاظ بهم',
      softBadge: 'مستشار خدمة عملاء',
      softTags: ['استشارات العملاء', 'رضا العملاء CSAT', 'التفاوض والمبيعات', 'تقليل الإلغاء', 'حل النزاعات'],
      softItems: [
        'خدمة وتجربة العملاء: تقديم دعم احترافي دقيق وعالي الرضا لحسابات السفر العالمية (Expedia و eDreams).',
        'التفاوض والاحتفاظ بالعملاء: مهارات إقناع عالية وقدرة مثبتة على الحد من إلغاء الاشتراكات.',
        'تعدد المهام والمرونة: القدرة على العمل بكفاءة عالية تحت الضغط وإدارة الأولويات.'
      ]
    },
    contact: {
      eyebrow: 'تواصل',
      title: 'تواصل معي',
      sub: 'يسعدني دائماً التواصل لبدء مشاريع عمل حر، فرص وظيفية، أو تعاون مهني.',
      directTitle: 'قنوات التواصل المباشر',
      emailLabel: 'البريد الإلكتروني',
      copyBtn: 'نسخ',
      copied: 'تم النسخ!',
      waLabel: 'واتساب مباشر',
      chatBtn: 'بدء المحادثة',
      socialTitle: 'وسائل التواصل الاجتماعي'
    },
    footer: { rights: 'حذيفة أبو زيد. جميع الحقوق محفوظة.' },
    ai: {
      sub: 'مساعد حذيفة الذكي',
      welcomeTitle: 'أهلاً بك! أنا HozAI',
      welcomeBody: 'اسألني أي شيء عن حذيفة — مهاراته، خبراته، مشاريعه، أو الصق وصفاً وظيفياً لترى مدى ملاءمته.',
      placeholder: 'اسأل عن حذيفة…',
      jobPlaceholder: 'الصق المسمى الوظيفي أو الوصف الكامل…',
      powered: 'مدعوم بواسطة HozAI',
      reset: 'محادثة جديدة',
      you: 'أنت',
      copy: 'نسخ',
      share: 'مشاركة',
      retry: 'إعادة المحاولة',
      errTitle: 'خطأ في الاتصال',
      errBody: 'تعذر الوصول إلى خدمة الذكاء الاصطناعي. تحقق من اتصالك وحاول مجدداً.',
      thinking: ['جاري التفكير…', 'جاري تحليل المهارات والملف…', 'جاري إعداد الإجابة…', 'جاري تنسيق الرد…'],
      chips: [
        { label: 'عن حذيفة', prompt: 'أخبرني عن حذيفة أبو زيد — خلفيته وما يميّزه عن غيره.' },
        { label: 'تحليل الوظيفة', prompt: '', job: true },
        { label: 'المهارات والتقنيات', prompt: 'ما مهاراته التقنية والتقنيات التي يستخدمها؟ أعطني شرحاً واضحاً ومفصلاً.' },
        { label: 'الخبرات العملية', prompt: 'أخبرني عن خبراته العملية ومشاريعه البارزة.' },
        { label: 'التواصل والتوظيف', prompt: 'كيف يمكنني التواصل مع حذيفة أو توظيفه؟ أعطني جميع خيارات التواصل.' },
        { label: 'اللغات', prompt: 'ما هي اللغات التي يتحدثها حذيفة؟ وكيف يستفيد منها أصحاب العمل؟' }
      ]
    },
    cvModal: { title: 'السيرة الذاتية', download: 'تحميل PDF' }
  },

  es: {
    seo: {
      title: 'Hozaifa Abozaid | Asesor de Experiencia al Cliente y Desarrollador Full-Stack',
      description:
        'Hozaifa Abozaid, Asesor de Experiencia al Cliente en Expedia, Desarrollador Full-Stack (React, TypeScript, Node.js) y especialista en automatización TI en El Cairo.'
    },
    brandName: 'HOZAIFA',
    brandSub: 'PORTAFOLIO · EL CAIRO',
    nav: { home: 'Inicio', about: 'Perfil', experience: 'Experiencia', skills: 'Competencias', contact: 'Contacto' },
    aiBtn: 'HozAI',
    hero: {
      avail: 'Disponible para proyectos',
      loc: 'El Cairo, Egipto',
      greeting: 'Hola, soy',
      name: 'Hozaifa Abozaid',
      roles: [
        { label: 'Asesor de Experiencia al Cliente', tone: 'gold' },
        { label: 'Desarrollador Full-Stack', tone: 'turquoise' },
        { label: 'Especialista en TI y Automatización', tone: 'emerald' }
      ],
      ctaContact: 'Contactar',
      ctaCv: 'Descargar CV',
      ctaPreviewCv: 'Ver CV',
      expBadge: '5+ Años de Experiencia',
      status: 'Disponible'
    },
    about: {
      eyebrow: '¿Quién Soy?',
      title: 'Sobre Mí',
      sub: 'Combinación estratégica de atención al cliente global, desarrollo full-stack y comunicación multilingüe.',
      bioTitle: 'Resumen Profesional',
      locTag: 'El Cairo, Egipto',
      bio: 'Asesor de Experiencia al Cliente en Expedia con sólida trayectoria en fidelización (eDreams Prime), desarrollo web full-stack y automatización TI. Combino precisión técnica con comunicación empática trilingüe para resolver casos complejos y generar impacto real.',
      bioPills: ['Atención al Cliente (Expedia)', 'Retención de Clientes', 'Desarrollo Full-Stack', 'Automatización TI'],
      statsTitle: 'Trayectoria Clave',
      stats: [
        { num: 5, label: 'Años Exp.', tone: 'turquoise' },
        { num: 50, label: 'Proyectos', tone: 'gold' },
        { num: 100, label: 'Clientes', tone: 'emerald' }
      ],
      eduTitle: 'Formación Académica',
      eduRank: 'Segundo de promoción',
      eduDegree: 'Licenciatura en Lenguas y Traducción – Lengua y Literatura Españolas',
      eduGrade: 'Notable Alto',
      eduFaculty: 'Facultad de Lenguas y Traducción',
      langTitle: 'Idiomas',
      langBadge: 'Trilingüe',
      langs: [
        { name: 'Árabe (Nativo)', pct: 100, tone: 'turquoise' },
        { name: 'Español (Avanzado B2)', pct: 75, tone: 'gold' },
        { name: 'Inglés (Intermedio B1)', pct: 55, tone: 'emerald' }
      ]
    },
    exp: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia Profesional',
      sub: 'Sólida trayectoria en ingeniería de software, retención de clientes y gestión digital.',
      filters: [
        { key: 'all', label: 'Todos (7)' },
        { key: 'eng', label: 'Ingeniería' },
        { key: 'client', label: 'Fidelización' },
        { key: 'creative', label: 'Creativo y Docencia' }
      ],
      items: [
        {
          id: 'expedia', cats: ['client'], date: 'Noviembre 2026 – Actualidad', company: 'Expedia · Atención al Cliente',
          role: 'Asesor de Experiencia al Cliente', tone: 'gold', icon: 'headset',
          bullets: [
            'Atención integral multilingüe a viajeros globales en reservas, cambios y resolución de itinerarios complejos.',
            'Gestión empática y precisa de incidencias prioritarias manteniendo altos índices de satisfacción (CSAT).',
            'Asesoramiento claro sobre políticas de viaje y soluciones a medida en Árabe, Español (B2) e Inglés.'
          ]
        },
        {
          id: 'edreams', cats: ['client'], date: 'Noviembre 2025 – Julio 2026', company: 'eDreams · Suscripción Prime',
          role: 'Agente de Atención al Cliente - Fidelización', tone: 'turquoise', icon: 'headset',
          bullets: [
            'Gestión de cuentas de clientes y suscripciones Prime.',
            'Atención directa al cliente para resolver incidencias, fortalecer relaciones y aumentar la fidelización.',
            'Aplicación de técnicas de negociación y persuasión para reducir la tasa de cancelaciones.'
          ]
        },
        {
          id: 'frontend', cats: ['eng'], date: '2021 – 2025', company: 'Desarrollo Web',
          role: 'Desarrollador Web Front-End', tone: 'gold', icon: 'code',
          bullets: [
            'Diseño y desarrollo de interfaces de usuario interactivas y atractivas para sitios web.',
            'Código limpio y mantenible garantizando óptima experiencia de usuario y diseño adaptativo.'
          ]
        },
        {
          id: 'backend', cats: ['eng'], date: '2024 – 2026', company: 'Desarrollo Web',
          role: 'Desarrollador Web Back-End', tone: 'petrol', icon: 'server',
          bullets: [
            'Construcción de arquitecturas de servidor robustas y escalables con Node.js y Express.',
            'Diseño e implementación de APIs RESTful, bases de datos (SQL, MongoDB) y autenticación segura.'
          ]
        },
        {
          id: 'video', cats: ['creative'], date: '4 Años (Freelance)', company: 'Freelance',
          role: 'Editor de Vídeo y Diseñador Gráfico', tone: 'amber', icon: 'film',
          bullets: ['Producción y edición de contenido audiovisual profesional y piezas de marketing digital.']
        },
        {
          id: 'social', cats: ['client', 'creative'], date: '3 Años (Freelance)', company: 'Freelance',
          role: 'Gestor de Redes Sociales', tone: 'ocean', icon: 'megaphone',
          bullets: ['Gestión de cuentas, programación de contenidos, engagement y campañas de crecimiento.']
        },
        {
          id: 'data', cats: ['eng', 'client'], date: '2 Años (Freelance)', company: 'Freelance',
          role: 'Especialista en Entrada de Datos', tone: 'emerald', icon: 'database',
          bullets: ['Procesamiento y registro de datos con alta precisión, rapidez y verificación rigurosa.']
        },
        {
          id: 'teacher', cats: ['creative'], date: '2 Años', company: 'Educación',
          role: 'Profesor de Árabe y Corán para No Nativos', tone: 'gold', icon: 'book',
          bullets: ['Enseñanza de gramática, conversación árabe y lectura del Corán a estudiantes internacionales.']
        }
      ]
    },
    skills: {
      eyebrow: 'Competencias Clave',
      title: 'Habilidades y Experiencia',
      sub: 'Sinergia probada entre desarrollo tecnológico y gestión estratégica de clientes.',
      techTitle: 'Competencias Técnicas',
      techBadge: 'Full-Stack Dev',
      techTags: ['React', 'TypeScript', 'Node.js', 'Express', 'REST APIs', 'SQL y MongoDB', 'CLI y Automatización'],
      techItems: [
        'Desarrollo web integral con React, Node.js, Express, JavaScript y TypeScript.',
        'Arquitectura de APIs RESTful, bases de datos (SQL, MongoDB) y seguridad web.',
        'Dominio de Terminal/CLI, scripts de automatización y soporte de sistemas TI.'
      ],
      softTitle: 'Atención al Cliente y Fidelización',
      softBadge: 'Asesor de Clientes',
      softTags: ['Asesoría al Cliente', 'Excelencia CSAT', 'Negociación', 'Retención', 'Resolución'],
      softItems: [
        'Atención y Experiencia al Cliente: Soporte empático, ágil y preciso en viajes globales (Expedia y eDreams).',
        'Negociación y Retención: Gran capacidad de persuasión y reducción efectiva de cancelaciones.',
        'Adaptabilidad y Trabajo Bajo Presión: Eficacia demostrada en entornos dinámicos y exigentes.'
      ]
    },
    contact: {
      eyebrow: 'Conectar',
      title: 'Contactar',
      sub: 'Disponible para proyectos freelance, puestos a tiempo completo o colaboraciones estratégicas.',
      directTitle: 'Canales Directos',
      emailLabel: 'Correo Electrónico',
      copyBtn: 'Copiar',
      copied: '¡Copiado!',
      waLabel: 'WhatsApp Directo',
      chatBtn: 'Iniciar Chat',
      socialTitle: 'Redes Sociales'
    },
    footer: { rights: 'Hozaifa Abozaid. Todos los derechos reservados.' },
    ai: {
      sub: 'Asistente IA de Hozaifa',
      welcomeTitle: '¡Hola! Soy HozAI',
      welcomeBody: 'Pregúntame cualquier cosa sobre Hozaifa — sus habilidades, experiencia, proyectos, o pega una descripción de puesto.',
      placeholder: 'Pregunta sobre Hozaifa…',
      jobPlaceholder: 'Pega el título o descripción completa del puesto…',
      powered: 'Impulsado por HozAI',
      reset: 'Nueva conversación',
      you: 'Tú',
      copy: 'Copiar',
      share: 'Compartir',
      retry: 'Reintentar',
      errTitle: 'Error de conexión',
      errBody: 'No se pudo conectar al servicio de IA. Verifica tu conexión e inténtalo de nuevo.',
      thinking: ['Pensando…', 'Analizando competencias…', 'Preparando respuesta…', 'Formateando resultado…'],
      chips: [
        { label: 'Sobre Hozaifa', prompt: 'Háblame de Hozaifa Abozaid: su trayectoria y qué le hace único.' },
        { label: 'Análisis de puesto', prompt: '', job: true },
        { label: 'Habilidades y Stack', prompt: '¿Cuáles son sus habilidades técnicas y stack tecnológico? Dame un resumen claro.' },
        { label: 'Experiencia', prompt: 'Háblame de su experiencia laboral y proyectos destacados.' },
        { label: 'Contacto y Contratación', prompt: '¿Cómo puedo contactar o contratar a Hozaifa? Dame todas las opciones.' },
        { label: 'Idiomas', prompt: '¿Qué idiomas habla Hozaifa? ¿Cómo beneficia esto a los empleadores?' }
      ]
    },
    cvModal: { title: 'Currículum Vitae', download: 'Descargar PDF' }
  }
};
