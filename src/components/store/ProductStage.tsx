'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Garment } from './Garment';
import { money } from '@/content/site';
import type { Product, ProductType, Tone } from '@/content/catalog';

export interface StageCategory {
  type: ProductType;
  label: string;
  items: Product[];
}

/**
 * Pinned product stage. The page scrolls natively while a sticky stage
 * changes product and background colour. No scroll hijacking, no libraries:
 * one rAF-throttled scroll listener sets the active phase and CSS does the rest.
 * Reduced motion: the stage unpins and the four products stack as cards.
 */

const PHASES: { bg: string; fg: string; ghost: string; ghostV: string; ghostO: string; tone: Tone; ctaBg: string; ctaFg: string }[] = [
  { bg: '#e2dbcb', fg: '#111113', ghost: 'rgba(0,0,0,0.07)', ghostV: 'rgba(217,38,46,0.22)', ghostO: 'rgba(11,107,103,0.18)', tone: 'black', ctaBg: '#111113', ctaFg: '#ffffff' },
  { bg: '#0c0c0d', fg: '#f2f2f0', ghost: 'rgba(255,255,255,0.07)', ghostV: 'rgba(190,62,68,0.2)', ghostO: 'rgba(90,190,184,0.1)', tone: 'chalk', ctaBg: '#d9262e', ctaFg: '#ffffff' },
  { bg: '#0c3b3c', fg: '#ffffff', ghost: 'rgba(56,217,207,0.12)', ghostV: 'rgba(236,230,217,0.2)', ghostO: 'rgba(56,217,207,0.26)', tone: 'chalk', ctaBg: '#ece6d9', ctaFg: '#0c3b3c' },
];

function fitsOf(c: StageCategory): string {
  const fits = [...new Set(c.items.map((p) => p.fit.replace(' fit', '').toLowerCase()))];
  const text = fits.length > 1 ? fits.slice(0, -1).join(', ') + ' and ' + fits[fits.length - 1] : fits[0];
  return text.charAt(0).toUpperCase() + text.slice(1) + (fits.length > 1 ? ' fits' : ' fit');
}

export function ProductStage({ categories }: { categories: StageCategory[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const n = Math.min(categories.length, PHASES.length);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const stage = stageRef.current;
      if (!wrap || !stage) return;
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const rect = wrap.getBoundingClientRect();
      const travel = rect.height - stage.offsetHeight;
      if (travel <= 0) return;
      const p = Math.min(1, Math.max(0, (top - rect.top) / travel));
      setPhase(Math.min(n - 1, Math.floor(p * n)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const goTo = useCallback(
    (i: number) => {
      const wrap = wrapRef.current;
      const stage = stageRef.current;
      if (!wrap || !stage) return;
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const rect = wrap.getBoundingClientRect();
      const travel = rect.height - stage.offsetHeight;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: window.scrollY + rect.top - top + ((i + 0.5) / n) * travel, behavior: reduce ? 'auto' : 'smooth' });
    },
    [n],
  );

  const cur = PHASES[phase];

  return (
    <section ref={wrapRef} aria-label="The range" className="stage-wrap" style={{ backgroundColor: cur.bg }}>
      <div
        ref={stageRef}
        className="stage"
        style={{ backgroundColor: cur.bg, color: cur.fg, ['--stage-bg' as string]: cur.bg, ['--ghost' as string]: cur.ghost, ['--ghost-v' as string]: cur.ghostV, ['--ghost-o' as string]: cur.ghostO }}
      >
        <h1 className="sr-only">Corvo Athletic. Training wear made to fit.</h1>

        {/* ghost wordmark */}
        <div aria-hidden="true" className="stage-ghost display">
          <span>
            COR<i className="gv">V</i><i className="go">O</i>
          </span>
        </div>

        {/* top row: pitch + product dots */}
        <div className="stage-top shell">
          <p className="stage-pitch">
            <span className="font-semibold">Training wear made to fit.</span> Designed in New Zealand, printed to order.
          </p>
        </div>

        <div className="stage-dots" role="group" aria-label="Choose category">
          {categories.slice(0, n).map((c, i) => (
            <button
              key={c.type}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${c.label}`}
              aria-current={phase === i ? 'true' : undefined}
              className="stage-dot"
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* slides: one per category */}
        {categories.slice(0, n).map((c, i) => {
          const ph = PHASES[i];
          const rep = c.items[0];
          const from = Math.min(...c.items.map((x) => x.price));
          const state = i === phase ? 'on' : i < phase ? 'before' : 'after';
          return (
            <div
              key={c.type}
              className="stage-slide"
              data-state={state}
              inert={i !== phase}
              style={{ ['--card-bg' as string]: ph.bg, ['--card-fg' as string]: ph.fg }}
            >
              <Link href={`/shop?type=${c.type}`} aria-label={`Shop ${c.label.toLowerCase()}`} className="stage-art">
                <div className="h-full max-w-full" style={{ aspectRatio: '5 / 6' }}>
                  <Garment
                    type={rep.type}
                    tone={ph.tone}
                    variant={rep.fit === 'Oversized fit' ? 'oversized' : 'regular'}
                    label={`Illustrated mockup of ${c.label.toLowerCase()}`}
                  />
                </div>
              </Link>
              <div className="stage-info shell">
                <p className="measure stage-count">
                  {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </p>
                <p className="display stage-name">{c.label}</p>
                <p className="measure stage-price">From {money(from)}</p>
              </div>
            </div>
          );
        })}

        <Link
          href={`/shop?type=${categories[phase].type}`}
          className="btn stage-cta"
          style={{ backgroundColor: cur.ctaBg, color: cur.ctaFg }}
        >
          Shop {categories[phase].label.toLowerCase()}
        </Link>

        {/* spec strip: facts about the product on screen */}
        <dl className="stage-facts">
          <div>
            <dt className="sr-only">Fits</dt>
            <dd>{fitsOf(categories[phase])}</dd>
          </div>
          <div>
            <dt>Sizes</dt>
            <dd className="measure">
              {categories[phase].items[0].sizes[0]} to {categories[phase].items[0].sizes[categories[phase].items[0].sizes.length - 1]}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
