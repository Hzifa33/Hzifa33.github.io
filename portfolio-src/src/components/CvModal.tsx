import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
  X
} from 'lucide-react';
import type { PortfolioCopy } from '../data/content';
import { GlassIcon } from './GlassIcon';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  copy: PortfolioCopy;
  labels: {
    quickView: string;
    pdfView: string;
    openTab: string;
    print: string;
    pdfFallback: string;
  };
}

function isCoarseOrNarrow(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
}

export const CvModal: React.FC<CvModalProps> = ({ open, onClose, copy, labels }) => {
  const [mode, setMode] = useState<'summary' | 'pdf'>(() => (isCoarseOrNarrow() ? 'summary' : 'pdf'));
  const sheetRef = useRef<HTMLDivElement | null>(null);

  // Focus dialog container itself so mobile viewport never jumps or triggers keyboard
  useModalFocusTrap(open, sheetRef, onClose);

  useEffect(() => {
    if (open) {
      setMode(isCoarseOrNarrow() ? 'summary' : 'pdf');
    }
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('cv-print-mode', open);
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.classList.remove('cv-print-mode');
      }
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lg-modal-backdrop lg-modal-backdrop--cv"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            ref={sheetRef}
            tabIndex={-1}
            className="lg-modal-sheet lg-modal-sheet--cv"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            {/* Slim Single-Row Header */}
            <div className="lg-modal-head nb-cv-head">
              <div className="lg-modal-title-group">
                <GlassIcon tone="gold" size="sm">
                  <FileText size={17} />
                </GlassIcon>
                <div className="nb-cv-head-txt">
                  <h2 id="cv-modal-title">{copy.cvModal.title}</h2>
                  <p>{copy.hero.loc}</p>
                </div>
              </div>

              <div className="lg-modal-head-actions">
                {mode === 'summary' && (
                  <button
                    type="button"
                    className="lg-btn-icon"
                    onClick={() => window.print()}
                    aria-label={labels.print}
                    title={labels.print}
                  >
                    <Printer size={16} />
                  </button>
                )}
                <button
                  type="button"
                  className="lg-btn-icon"
                  onClick={onClose}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Full-Width 2-Tab Bar (Quick View vs PDF Viewer) */}
            <div className="nb-cv-tabs" role="tablist" aria-label="CV View Mode">
              {(
                [
                  { id: 'summary', label: labels.quickView },
                  { id: 'pdf', label: labels.pdfView }
                ] as const
              ).map(({ id, label }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`nb-ai-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setMode(id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="nb-cv-tab-bg"
                        className="nb-ai-tab__bg"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="nb-ai-tab__content">
                      <span>{label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {mode === 'summary' ? (
              <div className="nb-cv-summary">
                {/* Editorial Identity Header Card */}
                <div className="nb-cv-hero-card">
                  <div className="nb-cv-hero-main">
                    <img
                      src="/assets/me.jpg"
                      alt={copy.hero.name}
                      width={58}
                      height={58}
                      className="nb-cv-avatar"
                    />
                    <div className="nb-cv-hero-txt">
                      <h3 className="nb-cv-name">{copy.hero.name}</h3>
                      <p className="nb-cv-roles">
                        {copy.hero.roles.map((r) => r.label).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="nb-cv-contact-bar">
                    <span className="nb-cv-chip">
                      <MapPin size={12} />
                      <span>{copy.hero.loc}</span>
                    </span>
                    <a href="mailto:wahdany2003@gmail.com" className="nb-cv-chip nb-ltr-val" dir="ltr">
                      <Mail size={12} />
                      <span>wahdany2003@gmail.com</span>
                    </a>
                    <a
                      href="https://wa.me/hzifa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-cv-chip nb-ltr-val"
                      dir="ltr"
                    >
                      <MessageCircle size={12} />
                      <span>@hzifa</span>
                    </a>
                  </div>
                </div>

                {/* Compact KPI Strip */}
                <div className="nb-cv-kpis">
                  {copy.about.stats.map((st) => (
                    <div key={st.label} className="nb-cv-kpi">
                      <strong className="tabular" dir="ltr">{st.num}+</strong>
                      <span>{st.label}</span>
                    </div>
                  ))}
                </div>

                {/* Executive Bio */}
                <p className="nb-cv-bio">{copy.about.bio}</p>

                {/* Experience Section */}
                <div className="nb-cv-block">
                  <h4 className="nb-cv-sec-title">{copy.exp.title}</h4>
                  <div className="nb-cv-exp-list">
                    {copy.exp.items.slice(0, 6).map((item, idx) => (
                      <div
                        key={item.id}
                        className={`nb-cv-exp-item ${idx === 0 ? 'is-current' : ''}`}
                      >
                        <div className="nb-cv-exp-head">
                          <div className="nb-cv-exp-title-col">
                            <strong>{item.role}</strong>
                            <span className="nb-cv-exp-co">{item.company}</span>
                          </div>
                          <span className={`nb-cv-date ${idx === 0 ? 'is-current' : ''}`}>
                            {item.date}
                          </span>
                        </div>
                        <ul>
                          {item.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills (Technical + Customer Advisory) */}
                <div className="nb-cv-two">
                  <div className="nb-cv-block nb-cv-box">
                    <h4 className="nb-cv-sec-title">{copy.skills.techTitle}</h4>
                    <div className="nb-cv-tags">
                      {copy.skills.techTags.map((t) => (
                        <span key={t} className="nb-tag-stamp">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="nb-cv-block nb-cv-box">
                    <h4 className="nb-cv-sec-title">{copy.skills.softTitle}</h4>
                    <div className="nb-cv-tags">
                      {copy.skills.softTags.map((t) => (
                        <span key={t} className="nb-tag-stamp">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Education & Languages */}
                <div className="nb-cv-two">
                  <div className="nb-cv-block nb-cv-box">
                    <div className="nb-cv-box-head">
                      <GraduationCap size={16} />
                      <h4>{copy.about.eduTitle}</h4>
                    </div>
                    <p className="nb-cv-edu-main">{copy.about.eduDegree}</p>
                    <p className="nb-cv-edu-sub">
                      {copy.about.eduRank} · {copy.about.eduGrade}
                    </p>
                  </div>

                  <div className="nb-cv-block nb-cv-box">
                    <div className="nb-cv-box-head">
                      <Languages size={16} />
                      <h4>{copy.about.langTitle}</h4>
                    </div>
                    <div className="nb-cv-lang-list">
                      {copy.about.langs.map((l) => (
                        <div key={l.name} className="nb-cv-lang-row">
                          <div className="nb-cv-lang-top">
                            <span>{l.name}</span>
                            <strong className="tabular" dir="ltr">{l.pct}%</strong>
                          </div>
                          <div className="nb-fit-bar">
                            <div style={{ width: `${l.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="nb-cv-pdf-wrap">
                <object
                  data="/assets/cv.pdf#view=FitH"
                  type="application/pdf"
                  className="lg-cv-frame"
                  aria-label={copy.cvModal.title}
                >
                  <div className="nb-cv-fallback">
                    <p>{labels.pdfFallback}</p>
                    <div className="nb-cv-fallback-acts">
                      <a
                        className="nb-btn nb-btn--sm nb-btn--accent"
                        href="/assets/cv.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={15} />
                        <span>{labels.openTab}</span>
                      </a>
                      <a
                        className="nb-btn nb-btn--sm nb-btn--primary"
                        href="/assets/cv.pdf"
                        download="Hozaifa_Abozaid_CV.pdf"
                      >
                        <Download size={15} />
                        <span>{copy.cvModal.download}</span>
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            )}

            {/* Pinned Sticky Bottom Action Bar (Always reachable by thumb on mobile!) */}
            <div className="nb-cv-sticky-foot">
              <a
                className="nb-btn nb-btn--sm nb-btn--accent"
                href="/assets/cv.pdf"
                download="Hozaifa_Abozaid_CV.pdf"
              >
                <Download size={15} />
                <span>{copy.cvModal.download}</span>
              </a>
              <a
                className="nb-btn nb-btn--sm nb-btn--paper"
                href="/assets/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={15} />
                <span>{labels.openTab}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
