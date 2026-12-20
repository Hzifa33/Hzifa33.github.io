import React, { useRef } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';

interface HeroPortraitProps {
  expBadge: string;
  status: string;
  loc: string;
  cairoTime: string;
}

/**
 * Editorial Portrait calibrated to keep Hero 100% above the fold on Mobile & Desktop.
 */
export const HeroPortrait: React.FC<HeroPortraitProps> = ({
  expBadge,
  status,
  loc,
  cairoTime
}) => {
  const stageRef = useRef<HTMLElement | null>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start']
  });
  const plateY = useSpring(useTransform(scrollYProgress, [0, 1], [-6, 12]), {
    stiffness: 160,
    damping: 26
  });

  const drawTransition = (delay: number) => ({
    pathLength: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
    opacity: { duration: 0.14, delay }
  });

  return (
    <motion.figure
      ref={stageRef}
      className="nb-portrait"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nb-portrait__box">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="nb-ink-burst">
          <motion.path
            d="M23 58 C25 40, 27 24, 30 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={drawTransition(0.14)}
          />
          <motion.path
            d="M32 64 C46 46, 62 28, 78 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={drawTransition(0.24)}
          />
          <motion.path
            d="M37 72 C55 66, 73 60, 91 55"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={drawTransition(0.34)}
          />
        </svg>

        <svg aria-hidden="true" viewBox="0 0 100 70" className="nb-ink-accent">
          <motion.path
            d="M14 48 C34 32, 58 18, 84 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={drawTransition(0.3)}
          />
          <motion.path
            d="M24 62 C42 48, 58 38, 74 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={drawTransition(0.4)}
          />
        </svg>

        <motion.div className="nb-portrait__plate" style={{ y: plateY }} aria-hidden="true" />

        <div className="nb-portrait__frame">
          <img
            src="/assets/me.jpg"
            alt="Hozaifa Abozaid"
            width={640}
            height={760}
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>

      <figcaption className="nb-portrait__caption">
        <span className="nb-portrait__status">
          <span className="nb-live-dot is-online" aria-hidden="true" />
          <span>{status}</span>
        </span>
        <span className="nb-portrait__meta tabular">
          {loc}
          {cairoTime ? ` · ${cairoTime}` : ''} · {expBadge}
        </span>
      </figcaption>
    </motion.figure>
  );
};
