import React from 'react';
import type { GlassTone } from '../data/content';

interface GlassIconProps {
  children: React.ReactNode;
  tone?: GlassTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Disciplined Monochrome / Accent Square Icon Tile (Strict 60-30-10 Palette).
 */
export const GlassIcon: React.FC<GlassIconProps> = ({
  children,
  tone = 'gold',
  size = 'md',
  className = ''
}) => {
  const mapped =
    tone === 'petrol'
      ? 'blue'
      : tone === 'gold' || tone === 'amber'
        ? 'yellow'
        : 'neutral';
  return (
    <span className={`nb-icon nb-icon--${size} nb-icon--${mapped} ${className}`}>
      {children}
    </span>
  );
};
