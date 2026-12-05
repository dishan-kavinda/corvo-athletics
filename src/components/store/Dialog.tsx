'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name for the dialog. */
  label: string;
  side?: 'right' | 'left' | 'center';
  tone?: 'light' | 'dark';
  children: ReactNode;
  className?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Shared accessible dialog: portal, scroll lock, Escape to close,
 * focus moves in, is trapped while open, and returns to the opener.
 * Unmounted when closed, so nothing inside stays tabbable.
 */
export function Dialog({ open, onClose, label, side = 'right', tone = 'light', children, className }: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>('[data-autofocus]') ?? panel?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const placement =
    side === 'right'
      ? 'right-0 top-0 h-full w-full max-w-[440px] panel-right'
      : side === 'left'
        ? 'left-0 top-0 h-full w-full max-w-[420px] panel-left'
        : 'left-1/2 top-1/2 max-h-[88vh] w-[min(94vw,720px)] -translate-x-1/2 -translate-y-1/2 rise';

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <div className="scrim absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`absolute overflow-y-auto ${
          tone === 'dark' ? 'on-dark bg-[var(--rubber)] text-[#f2f2f0]' : 'bg-[var(--chalk)] text-[var(--ink)]'
        } ${placement} ${className ?? ''}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
