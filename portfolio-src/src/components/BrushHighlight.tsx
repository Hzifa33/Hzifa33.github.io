import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface BrushHighlightProps {
  children: React.ReactNode;
  tone?: 'yellow' | 'sky';
  delay?: number;
  className?: string;
}

/**
 * Bidirectional Scroll-Drawn Calligraphic Brush Underline:
 * Smoothly draws across via SVG pathLength (0 -> 1) when scrolling into view,
 * and retracts/erases cleanly (1 -> 0) when leaving view so it redraws on every scroll pass.
 */
export const BrushHighlight: React.FC<BrushHighlightProps> = ({
  children,
  tone = 'yellow',
  delay = 0.08,
  className = ''
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.35 });

  return (
    <span ref={ref} className={`nb-brush nb-brush--${tone} ${className}`}>
      <span className="nb-brush__text">{children}</span>
      <svg
        aria-hidden="true"
        className="nb-brush__svg"
        preserveAspectRatio="none"
        viewBox="0 0 400 40"
      >
        <motion.path
          d="M12 24 C115 16, 255 15, 388 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="22"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            inView
              ? {
                  pathLength: 1,
                  opacity: 0.94,
                  transition: {
                    pathLength: { duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.16, delay }
                  }
                }
              : {
                  pathLength: 0,
                  opacity: 0,
                  transition: {
                    pathLength: { duration: 0.32, ease: [0.4, 0, 1, 1] },
                    opacity: { duration: 0.24, delay: 0.08 }
                  }
                }
          }
        />
      </svg>
    </span>
  );
};
