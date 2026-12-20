import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Contact,
  Copy,
  Download,
  Eye,
  Globe,
  Mail,
  MessageCircle,
  Moon,
  Search,
  Share2,
  Sparkles,
  Sun,
  Terminal,
  User,
  X
} from 'lucide-react';
import type { Lang } from '../data/content';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

export interface CommandItem {
  id: string;
  group: 'actions' | 'navigate' | 'prefs';
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  dark: boolean;
  onToggleDark: () => void;
  onSetLang: (l: Lang) => void;
  onOpenAi: (opts?: { jobMode?: boolean; prompt?: string }) => void;
  onOpenCv: () => void;
  onCopyEmail: () => void;
  onCopyPhone: () => void;
  onShare: () => void;
  onDownloadVcard: () => void;
  labels: {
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

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lang,
  dark,
  onToggleDark,
  onSetLang,
  onOpenAi,
  onOpenCv,
  onCopyEmail,
  onCopyPhone,
  onShare,
  onDownloadVcard,
  labels
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useModalFocusTrap(open, sheetRef, onClose, inputRef);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
    }
  }, [open]);

  const jumpTo = (id: string) => {
    onClose();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: 'job-fit',
        group: 'actions',
        label: labels.jobFit,
        hint: 'HozAI',
        keywords: 'ai job fit jd recruiter match interview وظيفة تحليل',
        icon: <Sparkles size={16} />,
        run: () => {
          onClose();
          onOpenAi({ jobMode: true });
        }
      },
      {
        id: 'ask-ai',
        group: 'actions',
        label: labels.askAi,
        hint: 'AI',
        keywords: 'hozai chat assistant question ذكاء مساعد',
        icon: <Terminal size={16} />,
        run: () => {
          onClose();
          onOpenAi();
        }
      },
      {
        id: 'preview-cv',
        group: 'actions',
        label: labels.previewCv,
        hint: 'CV',
        keywords: 'resume cv preview view السيرة الذاتية معاينة',
        icon: <Eye size={16} />,
        run: () => {
          onClose();
          onOpenCv();
        }
      },
      {
        id: 'download-cv',
        group: 'actions',
        label: labels.downloadCv,
        hint: 'PDF',
        keywords: 'download pdf resume cv تحميل السيرة',
        icon: <Download size={16} />,
        run: () => {
          onClose();
          const a = document.createElement('a');
          a.href = '/assets/cv.pdf';
          a.download = 'Hozaifa_Abozaid_CV.pdf';
          a.click();
        }
      },
      {
        id: 'copy-email',
        group: 'actions',
        label: labels.copyEmail,
        hint: 'wahdany2003@gmail.com',
        keywords: 'email mail copy contact بريد نسخ',
        icon: <Copy size={16} />,
        run: () => {
          onClose();
          onCopyEmail();
        }
      },
      {
        id: 'copy-phone',
        group: 'actions',
        label: labels.copyPhone,
        hint: '@hzifa',
        keywords: 'whatsapp handle username copy واتساب يوزر @hzifa',
        icon: <Copy size={16} />,
        run: () => {
          onClose();
          onCopyPhone();
        }
      },
      {
        id: 'open-wa',
        group: 'actions',
        label: labels.openWa,
        hint: '@hzifa',
        keywords: 'whatsapp chat message واتساب محادثة @hzifa',
        icon: <MessageCircle size={16} />,
        run: () => {
          onClose();
          window.open('https://wa.me/hzifa', '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'vcard',
        group: 'actions',
        label: labels.saveVcard,
        hint: '.VCF',
        keywords: 'vcard contact save phone address book جهة اتصال',
        icon: <Contact size={16} />,
        run: () => {
          onClose();
          onDownloadVcard();
        }
      },
      {
        id: 'share',
        group: 'actions',
        label: labels.shareSite,
        hint: 'URL',
        keywords: 'share link portfolio copy مشاركة رابط',
        icon: <Share2 size={16} />,
        run: () => {
          onClose();
          onShare();
        }
      },
      {
        id: 'nav-about',
        group: 'navigate',
        label: labels.navAbout,
        hint: '#about',
        keywords: 'about bio education languages عني نبذة لغات',
        icon: <User size={16} />,
        run: () => jumpTo('about')
      },
      {
        id: 'nav-exp',
        group: 'navigate',
        label: labels.navExperience,
        hint: '#experience',
        keywords: 'experience career edreams jobs خبرات مسار',
        icon: <Briefcase size={16} />,
        run: () => jumpTo('experience')
      },
      {
        id: 'nav-skills',
        group: 'navigate',
        label: labels.navSkills,
        hint: '#skills',
        keywords: 'skills react typescript node retention مهارات تقنيات',
        icon: <ArrowRight size={16} className="nb-rtl-flip" />,
        run: () => jumpTo('skills')
      },
      {
        id: 'nav-contact',
        group: 'navigate',
        label: labels.navContact,
        hint: '#contact',
        keywords: 'contact email hire social تواصل',
        icon: <Mail size={16} />,
        run: () => jumpTo('contact')
      },
      {
        id: 'theme',
        group: 'prefs',
        label: labels.toggleTheme,
        hint: dark ? 'LIGHT' : 'DARK',
        keywords: 'theme dark light mode مظهر داكن فاتح',
        icon: dark ? <Sun size={16} /> : <Moon size={16} />,
        run: () => {
          onToggleDark();
          onClose();
        }
      },
      ...(['en', 'ar', 'es'] as Lang[])
        .filter((l) => l !== lang)
        .map((code) => ({
          id: `lang-${code}`,
          group: 'prefs' as const,
          label: code === 'en' ? 'Switch to English' : code === 'ar' ? 'التبديل إلى العربية' : 'Cambiar a Español',
          hint: code.toUpperCase(),
          keywords: `language lang ${code} english arabic español عربي`,
          icon: <Globe size={16} />,
          run: () => {
            onSetLang(code);
            onClose();
          }
        }))
    ],
    [
      labels,
      dark,
      lang,
      onClose,
      onOpenAi,
      onOpenCv,
      onCopyEmail,
      onCopyPhone,
      onShare,
      onDownloadVcard,
      onToggleDark,
      onSetLang
    ]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        (it.hint && it.hint.toLowerCase().includes(q)) ||
        it.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].run();
    }
  };

  const groups: { key: CommandItem['group']; title: string }[] = [
    { key: 'actions', title: labels.groupActions },
    { key: 'navigate', title: labels.groupNavigate },
    { key: 'prefs', title: labels.groupPrefs }
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lg-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={labels.title}
        >
          <motion.div
            ref={sheetRef}
            className="lg-modal-sheet nb-cmd-sheet"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="nb-cmd-head">
              <Search size={18} className="nb-cmd-search-ic" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                className="nb-cmd-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder={labels.placeholder}
                aria-label={labels.placeholder}
              />
              <button type="button" className="lg-btn-icon" onClick={onClose} aria-label="Close">
                <X size={17} />
              </button>
            </div>

            <div className="nb-cmd-list" role="listbox">
              {filtered.length === 0 ? (
                <div className="nb-cmd-empty">{labels.empty}</div>
              ) : (
                groups.map((g) => {
                  const groupItems = filtered.filter((it) => it.group === g.key);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={g.key} className="nb-cmd-group">
                      <div className="nb-cmd-group-lbl mono">{g.title}</div>
                      {groupItems.map((it) => {
                        const idx = filtered.indexOf(it);
                        const isActive = idx === activeIdx;
                        return (
                          <button
                            key={it.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            className={`nb-cmd-item ${isActive ? 'is-active' : ''}`}
                            onMouseEnter={() => setActiveIdx(idx)}
                            onClick={it.run}
                          >
                            <span className="nb-cmd-item-left">
                              <span className="nb-cmd-item-ic">{it.icon}</span>
                              <span>{it.label}</span>
                            </span>
                            {it.hint && (
                              <span className="nb-cmd-item-hint mono" dir="ltr">
                                {it.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="nb-cmd-foot mono">
              <span>↑↓ · {labels.enterHint}</span>
              <span>ESC · {labels.escHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
