'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Line-mask headline reveal. Content is visible by default (no JS, reduced
 * motion, crawlers); once mounted, headings below the fold arm and rise in
 * when they enter the viewport. Runs once.
 */
export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'seen'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // already on screen: leave it alone
    setState('armed');
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState('seen');
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`reveal ${className}`} data-state={state}>
      <span className="reveal-inner">{children}</span>
    </span>
  );
}
