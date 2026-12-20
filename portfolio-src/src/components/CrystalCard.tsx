import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import type { GlassTone } from '../data/content';

interface CrystalCardProps extends HTMLMotionProps<'article'> {
  tone?: GlassTone;
  interactive?: boolean;
  strong?: boolean;
  panel?: boolean;
  children: React.ReactNode;
}

/**
 * Restrained Neo-Brutalist Card with snappy scroll entrance & mechanical press.
 */
export const CrystalCard: React.FC<CrystalCardProps> = ({
  tone: _tone,
  interactive = true,
  strong = false,
  panel = false,
  className = '',
  children,
  ...rest
}) => {
  return (
    <motion.article
      className={[
        'nb-card',
        interactive ? 'nb-card--interactive' : '',
        strong ? 'nb-card--strong' : '',
        panel ? 'nb-card--panel' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </motion.article>
  );
};
