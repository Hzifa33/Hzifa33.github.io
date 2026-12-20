import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

/**
 * Traps keyboard focus inside an open modal, closes on Escape,
 * locks body scroll safely, and restores focus to the trigger on close.
 * When `initialFocusRef` is omitted, focuses the dialog container itself
 * (requires `tabIndex={-1}` on container) so mobile virtual keyboards
 * never pop up unexpectedly on open.
 */
export function useModalFocusTrap(
  open: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
  onClose: () => void,
  initialFocusRef?: React.RefObject<HTMLElement | null>
) {
  const prevActiveRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const initialRef = useRef(initialFocusRef);

  onCloseRef.current = onClose;
  initialRef.current = initialFocusRef;

  useEffect(() => {
    if (!open) return;

    prevActiveRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const target = initialRef.current?.current;
      if (target) {
        target.focus({ preventScroll: true });
        return;
      }
      const container = containerRef.current;
      if (container && container.hasAttribute('tabindex')) {
        container.focus({ preventScroll: true });
        return;
      }
      const firstNonInput = container?.querySelector<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      firstNonInput?.focus({ preventScroll: true });
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !containerRef.current) return;

      const focusables = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || !containerRef.current.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !containerRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevActiveRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, containerRef]);
}
