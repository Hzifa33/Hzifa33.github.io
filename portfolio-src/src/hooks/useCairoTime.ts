import { useEffect, useState } from 'react';
import type { Lang } from '../data/content';

export interface CairoTimeInfo {
  timeStr: string;
  isActiveHours: boolean;
}

function getCairoNow(): CairoTimeInfo {
  const now = new Date();
  try {
    const timeStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);

    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo',
      hour: 'numeric',
      hour12: false
    }).format(now);

    const hour = Number.parseInt(hourStr, 10);
    const isActiveHours = Number.isNaN(hour) ? true : hour >= 9 && hour < 23;
    return { timeStr, isActiveHours };
  } catch {
    return { timeStr: '', isActiveHours: true };
  }
}

export function useCairoTime(_lang?: Lang): CairoTimeInfo {
  const [info, setInfo] = useState<CairoTimeInfo>(() => getCairoNow());

  useEffect(() => {
    setInfo(getCairoNow());
    const timer = window.setInterval(() => {
      setInfo(getCairoNow());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return info;
}
