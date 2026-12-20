import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SectionEyebrowProps {
  index?: string;
  label: string;
  inverse?: boolean;
  square?: boolean;
}

/**
 * Bidirectional Scroll-Drawn Eyebrow Marker Bar:
 * Expands cleanly from 0 -> 1 on scroll down and retracts on scroll out.
 */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  index,
  label,
  inverse = false,
  square = false
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.45 });

  return (
    <div ref={ref} className={`nb-eyebrow ${inverse ? 'nb-eyebrow--inverse' : ''}`}>
      <motion.span
        aria-hidden="true"
        className={`nb-eyebrow__bar ${square ? 'nb-eyebrow__bar--sq' : ''}`}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          inView
            ? {
                scaleX: 1,
                opacity: 1,
                transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
              }
            : {
                scaleX: 0,
                opacity: 0,
                transition: { duration: 0.26, ease: [0.4, 0, 1, 1] }
              }
        }
      />
      {index && <span className="nb-eyebrow__idx mono">{index}</span>}
      <motion.span
        className="nb-eyebrow__label"
        initial={{ opacity: 0, x: -6 }}
        animate={
          inView
            ? { opacity: 1, x: 0, transition: { duration: 0.36, delay: 0.08 } }
            : { opacity: 0.35, x: -4, transition: { duration: 0.22 } }
        }
      >
        {label}
      </motion.span>
    </div>
  );
};
