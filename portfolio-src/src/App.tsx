import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useSpring
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Command,
  Contact,
  Copy,
  Database,
  Download,
  Eye,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  Languages,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Moon,
  Send,
  Server,
  Share2,
  Sparkles,
  Star,
  Sun,
  X
} from 'lucide-react';
import { CONTENT, type ExperienceItem, type Lang } from './data/content';
import { EDITORIAL } from './data/editorial';
import { GlassIcon } from './components/GlassIcon';
import { CrystalCard } from './components/CrystalCard';
import { HeroPortrait } from './components/HeroPortrait';
import { HozAIModal, type HozAIRequest } from './components/HozAIModal';
import { CvModal } from './components/CvModal';
import { CommandPalette } from './components/CommandPalette';
import { SOCIAL_LINKS } from './components/SocialIcons';
import { BrushHighlight } from './components/BrushHighlight';
import { SectionEyebrow } from './components/SectionEyebrow';
import { BrandMark } from './components/BrandMark';
import { useCairoTime } from './hooks/useCairoTime';

/* Exact 5-section architecture matching hzifa33.com */
const SECTION_IDS = ['home', 'about', 'experience', 'skills', 'contact'] as const;

function detectInitialLang(): Lang {
  const p = window.location.pathname || '/';
  if (p === '/ar' || p.startsWith('/ar/')) return 'ar';
  if (p === '/es' || p.startsWith('/es/')) return 'es';
  const docLang = document.documentElement.lang;
  if (docLang === 'ar' || docLang === 'es') return docLang;
  return 'en';
}

function localizePath(cleanPath: string, lang: Lang): string {
  return lang === 'en' ? cleanPath : `/${lang}${cleanPath}`;
}

function renderExpIcon(name: ExperienceItem['icon']) {
  const p = { size: 17, strokeWidth: 2.2 };
  switch (name) {
    case 'headset':
      return <Headphones {...p} />;
    case 'code':
      return <Code2 {...p} />;
    case 'server':
      return <Server {...p} />;
    case 'film':
      return <Film {...p} />;
    case 'megaphone':
      return <Megaphone {...p} />;
    case 'database':
      return <Database {...p} />;
    case 'book':
      return <BookOpen {...p} />;
  }
}

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({
  target,
  suffix = '+'
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const hasAnimatedRef = useRef(false);
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVal(target);
      return;
    }
    const start = performance.now();
    const dur = 640;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="nb-kpi-num tabular" dir="ltr">
      {val}
      {suffix}
    </span>
  );
};

interface ToastItem {
  id: number;
  msg: string;
  tone?: 'ok' | 'error';
}

const cardMotion = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 'some' as const },
  transition: { duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] as const }
});

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(detectInitialLang);
  const [dark, setDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );
  const [activeSec, setActiveSec] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiRequest, setAiRequest] = useState<HozAIRequest | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [quickIntent, setQuickIntent] = useState<string>('hire');
  const [quickNote, setQuickNote] = useState('');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const c = CONTENT[lang];
  const ed = EDITORIAL[lang];
  const cairo = useCairoTime(lang);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const pushToast = useCallback((msg: string, tone?: 'ok' | 'error') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  const launchAi = useCallback(
    (opts?: { prompt?: string; jobMode?: boolean; tab?: 'chat' | 'fit' | 'brief' }) => {
      setMenuOpen(false);
      if (opts?.prompt || opts?.jobMode || opts?.tab) {
        setAiRequest({ nonce: Date.now() + Math.random(), ...opts });
      }
      setAiOpen(true);
    },
    []
  );

  const switchLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    setLangOpen(false);
    setMenuOpen(false);
    const targetPath = localizePath('/', nextLang);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(
        { lang: nextLang },
        '',
        targetPath + window.location.search + window.location.hash
      );
    }
  }, []);

  const handleLangClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, nextLang: Lang) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      switchLang(nextLang);
    },
    [switchLang]
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('site_theme', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
    const fav = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (fav) fav.href = dark ? '/assets/logo-dark.svg?v=nb16' : '/assets/logo-light.svg?v=nb16';
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = dark ? '#161616' : '#FAF4E6';
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = c.seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };
    const canonicalUrl = `https://hzifa33.com${localizePath('/', lang)}`;
    setMeta('meta[name="description"]', c.seo.description);
    setMeta('meta[property="og:title"]', c.seo.title);
    setMeta('meta[property="og:description"]', c.seo.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', c.seo.title);
    setMeta('meta[name="twitter:description"]', c.seo.description);
    const canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canon) canon.href = canonicalUrl;

    try {
      localStorage.setItem('site_lang', lang);
    } catch {
      // ignore
    }
  }, [lang, c.seo.title, c.seo.description]);

  useEffect(() => {
    const onPop = () => setLang(detectInitialLang());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (
      'serviceWorker' in navigator &&
      (window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1')
    ) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [langOpen]);

  useEffect(() => {
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const sy = window.scrollY;
      setScrolled(sy > 12);
      setShowTop(sy > 520);

      const nearBottom =
        window.innerHeight + sy >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSec('contact');
        return;
      }

      const probe = 145;
      let cur: string = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) {
          cur = id;
        }
      }
      setActiveSec(cur);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    measure();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('wahdany2003@gmail.com');
      setCopiedEmail(true);
      pushToast(c.contact.copied, 'ok');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      pushToast('Copy failed', 'error');
    }
  }, [c.contact.copied, pushToast]);

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('@hzifa');
      setCopiedPhone(true);
      pushToast(ed.contactPhoneCopied, 'ok');
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      pushToast('Copy failed', 'error');
    }
  }, [ed.contactPhoneCopied, pushToast]);

  const handleShare = useCallback(async () => {
    const shareUrl = `https://hzifa33.com${localizePath('/', lang)}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: c.seo.title,
          text: c.seo.description,
          url: shareUrl
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      pushToast(ed.contactSharedToast, 'ok');
    } catch {
      // dismissed
    }
  }, [c.seo.description, c.seo.title, ed.contactSharedToast, lang, pushToast]);

  const handleDownloadVcard = useCallback(() => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Abozaid;Hozaifa;;;',
      'FN:Hozaifa Abozaid',
      'TITLE:Customer Experience Advisor (Expedia) & Full-Stack Developer',
      'EMAIL;TYPE=INTERNET:wahdany2003@gmail.com',
      'URL:https://hzifa33.com/',
      'URL;TYPE=WhatsApp:https://wa.me/hzifa',
      'ADR;TYPE=WORK:;;Cairo;;;Egypt',
      'NOTE:WhatsApp: @hzifa | Arabic (Native), Spanish (B2), English (B1) | GitHub: github.com/Hzifa33',
      'END:VCARD'
    ].join('\r\n');
    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Hozaifa_Abozaid.vcf';
    a.click();
    URL.revokeObjectURL(url);
    pushToast(ed.contactVcardToast, 'ok');
  }, [ed.contactVcardToast, pushToast]);

  const buildComposedMessage = () => {
    const intentObj =
      ed.quickMsgIntents.find((i) => i.id === quickIntent) || ed.quickMsgIntents[0];
    const extra = quickNote.trim();
    return extra ? `${intentObj.prefix}\n${extra}` : intentObj.prefix;
  };

  const sendQuickWhatsApp = () => {
    const msg = encodeURIComponent(buildComposedMessage());
    window.open(`https://wa.me/hzifa?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const sendQuickEmail = () => {
    const intentObj =
      ed.quickMsgIntents.find((i) => i.id === quickIntent) || ed.quickMsgIntents[0];
    const subject = encodeURIComponent(`${intentObj.label} — Hozaifa Abozaid`);
    const body = encodeURIComponent(buildComposedMessage());
    window.location.href = `mailto:wahdany2003@gmail.com?subject=${subject}&body=${body}`;
  };

  const leadExp = c.exp.items[0];
  const gridExp = c.exp.items.slice(1);

  const marqueeItems = useMemo(
    () => [...c.skills.techTags, ...c.skills.softTags, ...ed.marqueeExtra],
    [c.skills.techTags, c.skills.softTags, ed.marqueeExtra]
  );

  /* Exact navigation order matching hzifa33.com */
  const navItems = [
    { id: 'home', label: c.nav.home },
    { id: 'about', label: c.nav.about },
    { id: 'experience', label: c.nav.experience },
    { id: 'skills', label: c.nav.skills },
    { id: 'contact', label: c.nav.contact }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="nb-app">
        <a href="#main-content" className="nb-skip-link">
          {ed.skipToContent}
        </a>

        <motion.div className="nb-progress" style={{ scaleX }} aria-hidden="true" />

        {/* ==================== HEADER (ZERO BOTTOM BAR ON MOBILE) ==================== */}
        <header className={`nb-header ${scrolled ? 'is-scrolled' : ''}`}>
          <div className="nb-wrap nb-header-inner">
            <div className="nb-header-left">
              <a className="nb-brand-link" href="#home" aria-label={c.brandName}>
                <BrandMark dark={dark} label={ed.shortBrand} />
              </a>

              <nav className="nb-nav" aria-label="Main navigation">
                {navItems.map((item) => {
                  const isActive = activeSec === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`nb-nav-link ${isActive ? 'is-active' : ''}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nb-nav-active-pill"
                          className="nb-nav-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="nb-nav-lbl">{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="nb-header-right">
              <button
                type="button"
                className="nb-cmd-trigger"
                onClick={() => setCmdOpen(true)}
                aria-label={ed.cmdLabels.title}
                title={`${ed.cmdLabels.title} (Ctrl+K)`}
              >
                <Command size={14} />
                <span className="mono" dir="ltr">K</span>
              </button>

              <button
                type="button"
                className="nb-header-ai"
                onClick={() => launchAi()}
                aria-label={c.aiBtn}
              >
                <Sparkles size={14} />
                <span>HozAI</span>
              </button>

              <div className="nb-lang-wrap" ref={langMenuRef}>
                <button
                  type="button"
                  className="nb-quiet-btn"
                  onClick={() => setLangOpen((v) => !v)}
                  aria-expanded={langOpen}
                  aria-haspopup="menu"
                  aria-label="Language"
                >
                  <Globe size={15} />
                  <span>{lang === 'ar' ? 'ع' : lang.toUpperCase()}</span>
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      className="nb-lang-menu"
                      role="menu"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.12 }}
                    >
                      {(['en', 'ar', 'es'] as Lang[]).map((code) => (
                        <a
                          key={code}
                          href={localizePath('/', code)}
                          hrefLang={code}
                          role="menuitem"
                          aria-current={lang === code ? 'page' : undefined}
                          className={`nb-lang-opt ${lang === code ? 'is-active' : ''}`}
                          onClick={(e) => handleLangClick(e, code)}
                        >
                          <span>
                            {code === 'en' ? 'English' : code === 'ar' ? 'العربية' : 'Español'}
                          </span>
                          <span className="mono" dir="ltr">{code.toUpperCase()}</span>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="nb-quiet-icon"
                onClick={() => setDark((d) => !d)}
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <button
                type="button"
                className="nb-quiet-icon nb-menu-toggle"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={ed.menuLabel}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="nb-mobile-drawer"
                aria-label="Mobile menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
              >
                <div className="nb-wrap nb-mobile-drawer__inner">
                  <div className="nb-mobile-drawer__grid">
                    {navItems.map((item, idx) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`nb-drawer-link ${activeSec === item.id ? 'is-active' : ''}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="nb-drawer-idx tabular" dir="ltr">0{idx + 1}</span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                  <div className="nb-mobile-drawer__acts">
                    <button
                      type="button"
                      className="nb-btn nb-btn--sm nb-btn--accent"
                      onClick={() => launchAi({ tab: 'fit' })}
                    >
                      <Sparkles size={14} />
                      <span>{ed.aiCardFitBtn}</span>
                    </button>
                    <button
                      type="button"
                      className="nb-btn nb-btn--sm nb-btn--paper"
                      onClick={() => {
                        setMenuOpen(false);
                        setCvOpen(true);
                      }}
                    >
                      <Eye size={14} />
                      <span>{c.hero.ctaPreviewCv}</span>
                    </button>
                  </div>
                  <div className="nb-mobile-drawer__langs" role="group" aria-label="Language">
                    {(['en', 'ar', 'es'] as Lang[]).map((code) => (
                      <a
                        key={code}
                        href={localizePath('/', code)}
                        hrefLang={code}
                        aria-current={lang === code ? 'page' : undefined}
                        className={`nb-drawer-lang ${lang === code ? 'is-active' : ''}`}
                        onClick={(e) => handleLangClick(e, code)}
                      >
                        {code === 'en' ? 'English' : code === 'ar' ? 'العربية' : 'Español'}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="main-content">
          {/* ==================== 1. #HOME — 100% VIEWPORT HERO (DOMAIN-BAR SAFE) ==================== */}
          <section className="nb-hero nb-grid-surface" id="home">
            <div className="nb-wrap nb-hero-grid">
              <motion.div
                className="nb-hero-copy"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="nb-hero-h1">
                  <span>{ed.heroGreet} </span>
                  <BrushHighlight delay={0.08}>{ed.heroFirstName}</BrushHighlight>
                </h1>

                <div className="nb-hero-roles" aria-label="Roles">
                  <span className="nb-role-tag">
                    <span className="nb-role-sq nb-role-sq--yellow" aria-hidden="true" />
                    <span>{ed.heroRole1}</span>
                  </span>
                  <span className="nb-role-tag">
                    <span className="nb-role-sq nb-role-sq--blue" aria-hidden="true" />
                    <span>{ed.heroRole2}</span>
                  </span>
                  <span className="nb-role-tag">
                    <span className="nb-role-sq nb-role-sq--ok" aria-hidden="true" />
                    <span>{ed.heroRole3}</span>
                  </span>
                </div>

                <div className="nb-hero-cta-block">
                  <div className="nb-hero-cta-col">
                    <div className="nb-hero-actions">
                      <a href="#contact" className="nb-btn nb-btn--cta nb-btn--accent">
                        <span>{c.hero.ctaContact}</span>
                        <ArrowRight size={17} className="nb-rtl-flip" />
                      </a>
                      <a
                        href="/assets/cv.pdf"
                        download="Hozaifa_Abozaid_CV.pdf"
                        className="nb-btn nb-btn--cta nb-btn--paper"
                      >
                        <Download size={16} />
                        <span>{ed.heroCvShort}</span>
                      </a>
                    </div>

                    <div className="nb-hero-subrow">
                      <span className="nb-hero-micro">
                        <Star size={13} className="nb-star" />
                        <span>{ed.heroMicroTrust}</span>
                      </span>
                      <button
                        type="button"
                        className="nb-inline-link"
                        onClick={() => setCvOpen(true)}
                      >
                        <Eye size={13} />
                        <span>{c.hero.ctaPreviewCv}</span>
                      </button>
                    </div>

                    <dl className="nb-hero-kpis">
                      {c.about.stats.map((st) => (
                        <div key={st.label} className="nb-kpi">
                          <dd>
                            <AnimatedCounter target={st.num} />
                          </dd>
                          <dt>{st.label}</dt>
                        </div>
                      ))}
                      <div className="nb-kpi">
                        <dd>
                          <AnimatedCounter target={3} suffix="" />
                        </dd>
                        <dt>{ed.langsStat}</dt>
                      </div>
                    </dl>
                  </div>

                  <svg aria-hidden="true" viewBox="0 0 56 56" className="nb-dot-matrix">
                    {[7, 21, 35, 49].map((cy) =>
                      [7, 21, 35, 49].map((cx) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" fill="currentColor" />
                      ))
                    )}
                  </svg>
                </div>
              </motion.div>

              <div className="nb-hero-media">
                <HeroPortrait
                  expBadge={c.hero.expBadge}
                  status={c.hero.status}
                  loc={c.hero.loc}
                  cairoTime={cairo.timeStr}
                />
              </div>
            </div>

            <a href="#about" className="nb-hero-cue" aria-label={ed.heroScrollHint}>
              <span>{ed.heroScrollHint}</span>
              <ArrowDown size={14} />
            </a>
          </section>

          {/* ==================== 2. #ABOUT — ABOUT ME (EXACT HZIFA33.COM ORDER) ==================== */}
          <section className="nb-band nb-band--panel" id="about">
            <div className="nb-wrap">
              <header className="nb-sec-head">
                <div className="nb-sec-head__main">
                  <SectionEyebrow index="01" label={c.about.eyebrow} />
                  <h2 className="nb-h2">
                    <BrushHighlight delay={0.1}>{c.about.title}</BrushHighlight>
                  </h2>
                </div>
                <p className="nb-sec-lead">{c.about.sub}</p>
              </header>

              <div className="nb-about-grid">
                <motion.div {...cardMotion(0.04)}>
                  <p className="nb-about-bio">{c.about.bio}</p>

                  <div className="nb-about-pills">
                    {c.about.bioPills.map((pill) => (
                      <span key={pill} className="nb-tag-stamp">
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="nb-about-edu">
                    <div className="nb-subblock-head">
                      <GraduationCap size={18} />
                      <h3>{c.about.eduTitle}</h3>
                      <span className="nb-tag-stamp is-yellow">{c.about.eduRank}</span>
                    </div>
                    <p className="nb-edu-title">{c.about.eduDegree}</p>
                    <p className="nb-edu-meta">
                      {c.about.eduGrade} · {c.about.eduFaculty}
                    </p>
                  </div>
                </motion.div>

                <motion.div className="nb-card nb-card--panel nb-lang-card" {...cardMotion(0.1)}>
                  <div className="nb-subblock-head">
                    <Languages size={18} />
                    <h3>{c.about.langTitle}</h3>
                    <span className="nb-tag-stamp is-blue">{c.about.langBadge}</span>
                  </div>

                  <div className="nb-lang-bars">
                    {c.about.langs.map((item) => (
                      <div key={item.name} className="nb-lang-row">
                        <div className="nb-lang-labels">
                          <span>{item.name}</span>
                          <span className="tabular" dir="ltr">{item.pct}%</span>
                        </div>
                        <div className="nb-bar-track">
                          <motion.div
                            className="nb-bar-fill"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.pct}%` }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ==================== 3. #EXPERIENCE — PROFESSIONAL EXPERIENCE ==================== */}
          <section className="nb-band nb-band--stone nb-grid-surface" id="experience">
            <div className="nb-wrap">
              <header className="nb-sec-head">
                <div className="nb-sec-head__main">
                  <SectionEyebrow index="02" label={c.exp.eyebrow} />
                  <h2 className="nb-h2">
                    <BrushHighlight delay={0.1}>{c.exp.title}</BrushHighlight>
                  </h2>
                </div>
                <p className="nb-sec-lead">{c.exp.sub}</p>
              </header>

              {leadExp && (
                <CrystalCard panel strong className="nb-exp-spotlight" {...cardMotion(0.04)}>
                  <div className="nb-exp-spotlight__spine">
                    <div className="nb-exp-top-pair">
                      <span className="nb-index mono" dir="ltr">01</span>
                      <span className="nb-tag-stamp is-ink">{ed.currentBadge}</span>
                    </div>
                    <div>
                      <span className="nb-exp-co">{leadExp.company}</span>
                      <span className="nb-exp-date">{leadExp.date}</span>
                    </div>
                  </div>
                  <div className="nb-exp-spotlight__body">
                    <h3 className="nb-exp-role nb-exp-role--lg">{leadExp.role}</h3>
                    <ul className="nb-exp-bullets">
                      {leadExp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </CrystalCard>
              )}

              <div className="nb-exp-grid">
                {gridExp.map((item, idx) => {
                  const displayNum = idx + 2;
                  return (
                    <CrystalCard
                      key={item.id}
                      panel
                      className="nb-exp-card"
                      {...cardMotion((idx % 2) * 0.06)}
                    >
                      <div className="nb-exp-card__head">
                        <div className="nb-exp-top-pair">
                          <span className="nb-index nb-index--sm mono" dir="ltr">0{displayNum}</span>
                          <GlassIcon tone={item.tone} size="sm">
                            {renderExpIcon(item.icon)}
                          </GlassIcon>
                        </div>
                        <span className="nb-exp-date">{item.date}</span>
                      </div>

                      <span className="nb-exp-co">{item.company}</span>
                      <h3 className="nb-exp-role">{item.role}</h3>

                      <ul className="nb-exp-bullets">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </CrystalCard>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ==================== 4. #SKILLS — SKILLS & EXPERTISE ==================== */}
          <section className="nb-band nb-band--panel nb-band--flush-bottom" id="skills">
            <div className="nb-wrap">
              <header className="nb-sec-head">
                <div className="nb-sec-head__main">
                  <SectionEyebrow index="03" label={c.skills.eyebrow} />
                  <h2 className="nb-h2">
                    <BrushHighlight delay={0.1}>{c.skills.title}</BrushHighlight>
                  </h2>
                </div>
                <p className="nb-sec-lead">{c.skills.sub}</p>
              </header>

              <div className="nb-swiss-split">
                <motion.div className="nb-swiss-col" {...cardMotion(0.05)}>
                  <div className="nb-swiss-head">
                    <span className="nb-index mono" dir="ltr">A</span>
                    <div>
                      <h3 className="nb-swiss-h3">{c.skills.techTitle}</h3>
                      <span className="nb-swiss-sub">{c.skills.techBadge}</span>
                    </div>
                  </div>

                  <div className="nb-skill-stamps">
                    {c.skills.techTags.map((tag) => (
                      <span key={tag} className="nb-skill-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ol className="nb-swiss-list">
                    {c.skills.techItems.map((it, i) => (
                      <li key={it}>
                        <span className="nb-swiss-num mono" dir="ltr">0{i + 1}</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>

                <motion.div className="nb-swiss-col" {...cardMotion(0.1)}>
                  <div className="nb-swiss-head">
                    <span className="nb-index nb-index--blue mono" dir="ltr">B</span>
                    <div>
                      <h3 className="nb-swiss-h3">{c.skills.softTitle}</h3>
                      <span className="nb-swiss-sub">{c.skills.softBadge}</span>
                    </div>
                  </div>

                  <div className="nb-skill-stamps">
                    {c.skills.softTags.map((tag) => (
                      <span key={tag} className="nb-skill-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ol className="nb-swiss-list">
                    {c.skills.softItems.map((it, i) => (
                      <li key={it}>
                        <span className="nb-swiss-num mono" dir="ltr">0{i + 1}</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </div>
            </div>

            <div className="nb-ticker" aria-hidden="true">
              <div className="nb-ticker-track">
                {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                  <span key={`${item}-${idx}`} className="nb-ticker-item">
                    <span>{item}</span>
                    <span className="nb-ticker-sep">◆</span>
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ==================== 5. #CONTACT — GET IN TOUCH & HOZAI ==================== */}
          <section className="nb-band nb-band--paper nb-grid-surface" id="contact">
            <div className="nb-wrap">
              <header className="nb-sec-head">
                <div className="nb-sec-head__main">
                  <SectionEyebrow index="04" label={c.contact.eyebrow} />
                  <h2 className="nb-h2">
                    <BrushHighlight delay={0.1}>{c.contact.title}</BrushHighlight>
                  </h2>
                </div>
                <p className="nb-sec-lead">{c.contact.sub}</p>
              </header>

              <div className="nb-contact-grid">
                <motion.div className="nb-card nb-card--panel nb-contact-box" {...cardMotion(0.05)}>
                  <div className="nb-contact-rows">
                    <div className="nb-contact-row">
                      <div className="nb-contact-info">
                        <span className="nb-contact-lbl">{c.contact.emailLabel}</span>
                        <a
                          className="nb-contact-val nb-ltr-val mono"
                          dir="ltr"
                          href="mailto:wahdany2003@gmail.com"
                        >
                          wahdany2003@gmail.com
                        </a>
                      </div>
                      <div className="nb-contact-row-acts">
                        <button
                          type="button"
                          className="nb-btn nb-btn--sm nb-btn--paper"
                          onClick={() => void handleCopyEmail()}
                        >
                          {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedEmail ? c.contact.copied : c.contact.copyBtn}</span>
                        </button>
                      </div>
                    </div>

                    <div className="nb-contact-row">
                      <div className="nb-contact-info">
                        <span className="nb-contact-lbl">{c.contact.waLabel}</span>
                        <a
                          className="nb-contact-val nb-ltr-val mono"
                          dir="ltr"
                          href="https://wa.me/hzifa"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          @hzifa
                        </a>
                      </div>
                      <div className="nb-contact-row-acts">
                        <button
                          type="button"
                          className="nb-btn nb-btn--sm nb-btn--paper"
                          onClick={() => void handleCopyPhone()}
                          aria-label={ed.cmdLabels.copyPhone}
                        >
                          {copiedPhone ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedPhone ? c.contact.copied : c.contact.copyBtn}</span>
                        </button>
                        <a
                          className="nb-btn nb-btn--sm nb-btn--primary"
                          href="https://wa.me/hzifa"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle size={14} />
                          <span>{c.contact.chatBtn}</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Quick Direct Message Composer */}
                  <div className="nb-quick-msg">
                    <span className="nb-contact-lbl">{ed.quickMsgTitle}</span>
                    <div className="nb-intent-row" role="group" aria-label={ed.quickMsgTitle}>
                      {ed.quickMsgIntents.map((it) => (
                        <button
                          key={it.id}
                          type="button"
                          className={`nb-intent-btn ${quickIntent === it.id ? 'is-active' : ''}`}
                          onClick={() => setQuickIntent(it.id)}
                        >
                          {it.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      className="nb-quick-input"
                      value={quickNote}
                      onChange={(e) => setQuickNote(e.target.value)}
                      placeholder={ed.quickMsgPlaceholder}
                      aria-label={ed.quickMsgPlaceholder}
                    />
                    <div className="nb-quick-acts">
                      <button
                        type="button"
                        className="nb-btn nb-btn--sm nb-btn--accent"
                        onClick={sendQuickWhatsApp}
                      >
                        <Send size={14} />
                        <span>{ed.quickMsgWaBtn}</span>
                      </button>
                      <button
                        type="button"
                        className="nb-btn nb-btn--sm nb-btn--paper"
                        onClick={sendQuickEmail}
                      >
                        <Mail size={14} />
                        <span>{ed.quickMsgMailBtn}</span>
                      </button>
                    </div>
                  </div>

                  <div className="nb-contact-foot">
                    <div className="nb-social-strip">
                      {SOCIAL_LINKS.map((s) => (
                        <a
                          key={s.id}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nb-social-link"
                          aria-label={s.label}
                          title={s.label}
                        >
                          {s.icon}
                        </a>
                      ))}
                    </div>

                    <div className="nb-utility-strip">
                      <button
                        type="button"
                        className="nb-btn nb-btn--sm nb-btn--paper"
                        onClick={() => void handleShare()}
                      >
                        <Share2 size={14} />
                        <span>{ed.contactShareBtn}</span>
                      </button>
                      <button
                        type="button"
                        className="nb-btn nb-btn--sm nb-btn--paper"
                        onClick={handleDownloadVcard}
                      >
                        <Contact size={14} />
                        <span>{ed.contactVcardBtn}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>

                <motion.div className="nb-card nb-ai-card" {...cardMotion(0.1)}>
                  <span className="nb-tag-stamp is-yellow">{ed.aiBadge}</span>
                  <h3 className="nb-ai-card-h3">{ed.aiCardTitle}</h3>
                  <p className="nb-ai-card-p">{ed.aiCardDesc}</p>
                  <div className="nb-ai-card-acts">
                    <button
                      type="button"
                      className="nb-btn nb-btn--cta nb-btn--accent"
                      onClick={() => launchAi({ tab: 'fit' })}
                    >
                      <Briefcase size={16} />
                      <span>{ed.aiCardFitBtn}</span>
                    </button>
                    <button
                      type="button"
                      className="nb-btn nb-btn--sm nb-btn--paper nb-ai-card-sec"
                      onClick={() => launchAi({ tab: 'chat' })}
                    >
                      <Sparkles size={15} />
                      <span>{ed.aiCardBtn}</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* ==================== EDITORIAL DARK FOOTER ==================== */}
        <footer className="nb-footer">
          <div className="nb-wrap">
            <div className="nb-footer-grid">
              <div className="nb-footer-brand-col">
                <BrandMark inverse label={ed.shortBrand} />
                <p className="nb-footer-bio">{ed.footerBio}</p>
                <div className="nb-footer-socials">
                  {SOCIAL_LINKS.slice(0, 5).map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-footer-social"
                      aria-label={s.label}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              <div className="nb-footer-col">
                <p className="nb-footer-col-title">{ed.footerColExplore}</p>
                <ul>
                  <li><a href="#home">{c.nav.home}</a></li>
                  <li><a href="#about">{c.nav.about}</a></li>
                  <li><a href="#experience">{c.nav.experience}</a></li>
                  <li><a href="#skills">{c.nav.skills}</a></li>
                  <li><a href="#contact">{c.nav.contact}</a></li>
                </ul>
              </div>

              <div className="nb-footer-col">
                <p className="nb-footer-col-title">{c.hero.ctaCv}</p>
                <ul>
                  <li>
                    <button type="button" onClick={() => setCvOpen(true)}>
                      {c.hero.ctaPreviewCv}
                    </button>
                  </li>
                  <li>
                    <a href="/assets/cv.pdf" download="Hozaifa_Abozaid_CV.pdf">
                      {c.hero.ctaCv}
                    </a>
                  </li>
                  <li>
                    <button type="button" onClick={() => launchAi({ tab: 'fit' })}>
                      {ed.aiCardFitBtn}
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => launchAi({ tab: 'brief' })}>
                      HozAI
                    </button>
                  </li>
                </ul>
              </div>

              <div className="nb-footer-col nb-footer-lang-col">
                <p className="nb-footer-col-title">{ed.footerColLang}</p>
                <ul className="nb-footer-lang-list">
                  <li>
                    <a
                      href="/"
                      hrefLang="en"
                      aria-current={lang === 'en' ? 'page' : undefined}
                      className={lang === 'en' ? 'is-active' : ''}
                      onClick={(e) => handleLangClick(e, 'en')}
                    >
                      English
                    </a>
                  </li>
                  <li>
                    <a
                      href="/ar/"
                      hrefLang="ar"
                      aria-current={lang === 'ar' ? 'page' : undefined}
                      className={lang === 'ar' ? 'is-active' : ''}
                      onClick={(e) => handleLangClick(e, 'ar')}
                    >
                      العربية
                    </a>
                  </li>
                  <li>
                    <a
                      href="/es/"
                      hrefLang="es"
                      aria-current={lang === 'es' ? 'page' : undefined}
                      className={lang === 'es' ? 'is-active' : ''}
                      onClick={(e) => handleLangClick(e, 'es')}
                    >
                      Español
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="nb-footer-bottom">
              <span>© 2026 {c.footer.rights}</span>
              <div className="nb-footer-bottom-right">
                <span className="tabular">
                  {ed.footerLoc}
                  {cairo.timeStr ? ` · ${cairo.timeStr} EET` : ''}
                </span>
                <a href="#home" className="nb-footer-top">
                  <span>{ed.backToTop}</span>
                  <ArrowUp size={13} />
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* DESKTOP VERTICAL SECTION INDEX RAIL (>= 1360px) */}
        <nav className="nb-section-rail" aria-label="Section index">
          {SECTION_IDS.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nb-rail-dot ${activeSec === id ? 'is-active' : ''}`}
              aria-label={ed.railLabels[id]}
              title={ed.railLabels[id]}
            >
              <span className="nb-rail-tick" aria-hidden="true" />
              <span className="nb-rail-lbl">
                0{i + 1} · {ed.railLabels[id]}
              </span>
            </a>
          ))}
        </nav>

        {/* SMART BACK-TO-TOP STAMP BUTTON */}
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              className="nb-back-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={ed.backToTop}
              title={ed.backToTop}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.16 }}
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* MODALS */}
        <HozAIModal
          open={aiOpen}
          onClose={() => setAiOpen(false)}
          lang={lang}
          copy={c.ai}
          onToast={pushToast}
          onOpenCv={() => setCvOpen(true)}
          initialRequest={aiRequest}
        />
        <CvModal
          open={cvOpen}
          onClose={() => setCvOpen(false)}
          copy={c}
          labels={ed.cvLabels}
        />
        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          lang={lang}
          dark={dark}
          onToggleDark={() => setDark((d) => !d)}
          onSetLang={switchLang}
          onOpenAi={(opts) => launchAi(opts?.jobMode ? { tab: 'fit' } : opts)}
          onOpenCv={() => setCvOpen(true)}
          onCopyEmail={() => void handleCopyEmail()}
          onCopyPhone={() => void handleCopyPhone()}
          onShare={() => void handleShare()}
          onDownloadVcard={handleDownloadVcard}
          labels={ed.cmdLabels}
        />

        {/* TOASTS */}
        <div className="nb-toast-region" aria-live="polite">
          <AnimatePresence>
            {toasts.map((t) => (
              <motion.div
                key={t.id}
                className={`nb-toast ${t.tone ? `nb-toast--${t.tone}` : ''}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
              >
                {t.msg}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
};
