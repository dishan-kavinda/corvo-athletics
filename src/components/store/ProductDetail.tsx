'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SizeFinder } from './SizeFinder';
import { Garment } from './Garment';
import { Dialog } from './Dialog';
import { SizeChart } from './SizeChart';
import { useCart } from './CartProvider';
import { measureLabels, type Measurement, type Product } from '@/content/catalog';
import { money, policy, STORE_OPEN } from '@/content/site';

type View = 'mockup' | 'measure';

/* Schematic measure lines on the 400x480 garment canvas. Lengths are
   drawn for legibility, not to scale: the labels carry the real numbers. */
interface Line {
  key: keyof Measurement;
  x1: number; y1: number; x2: number; y2: number;
  lx: number; ly: number; anchor?: 'start' | 'middle' | 'end';
}
const LINES: Record<'top' | 'shorts', Line[]> = {
  top: [
    { key: 'shoulder', x1: 74, y1: 76, x2: 326, y2: 76, lx: 200, ly: 66, anchor: 'middle' },
    { key: 'chest', x1: 106, y1: 206, x2: 294, y2: 206, lx: 200, ly: 198, anchor: 'middle' },
    { key: 'length', x1: 128, y1: 96, x2: 128, y2: 438, lx: 136, ly: 392, anchor: 'start' },
    { key: 'sleeve', x1: 80, y1: 96, x2: 36, y2: 208, lx: 18, ly: 250, anchor: 'start' },
  ],
  shorts: [
    { key: 'waist', x1: 85, y1: 82, x2: 315, y2: 82, lx: 200, ly: 52, anchor: 'middle' },
    { key: 'hip', x1: 70, y1: 149, x2: 330, y2: 149, lx: 200, ly: 141, anchor: 'middle' },
    { key: 'length', x1: 27, y1: 60, x2: 27, y2: 420, lx: 36, ly: 244, anchor: 'start' },
    { key: 'inseam', x1: 200, y1: 209, x2: 200, y2: 420, lx: 229, ly: 329, anchor: 'start' },
  ],
};

export function MeasureOverlay({ product, size, tone }: { product: Product; size: string | null; tone: string }) {
  const set = product.type === 'shorts' ? LINES.shorts : LINES.top;
  const stroke = tone === 'chalk' ? '#0b6b67' : '#38d9cf';
  const text = tone === 'chalk' ? '#111113' : '#f4f4f2';
  const m = size ? product.measurements[size] : null;
  return (
    <svg viewBox="0 0 400 480" className="absolute inset-0 h-full w-full" aria-hidden="true" fontFamily="var(--font-barlow-condensed)">
      {set
        .filter((l) => product.measureKeys.includes(l.key))
        .map((l) => {
          const v = m?.[l.key];
          const label = `${measureLabels[l.key]} ${v != null ? `${v} cm` : '—'}`;
          return (
            <g key={l.key}>
              <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={stroke} strokeWidth="2.5" />
              <circle cx={l.x1} cy={l.y1} r="4" fill={stroke} />
              <circle cx={l.x2} cy={l.y2} r="4" fill={stroke} />
              <text
                x={l.lx}
                y={l.ly}
                textAnchor={l.anchor ?? 'middle'}
                fontSize="19"
                fontWeight="700"
                letterSpacing="0.5"
                fill={text}
                stroke={tone === 'chalk' ? '#e8e8e4' : '#17171a'}
                strokeWidth="5"
                paintOrder="stroke"
              >
                {label}
              </text>
            </g>
          );
        })}
    </svg>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const cart = useCart();
  const [colourId, setColourId] = useState(product.colours[0].id);
  const [size, setSize] = useState<string | null>(null);
  const [view, setView] = useState<View>('mockup');
  const [error, setError] = useState(false);
  const [guide, setGuide] = useState(false);
  const [stuck, setStuck] = useState(false);
  const ctaRef = useRef<HTMLButtonElement>(null);

  const colour = product.colours.find((c) => c.id === colourId) ?? product.colours[0];
  const m = size ? product.measurements[size] : null;

  // Show the phone buy bar only while the main button is off screen.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function addToBag() {
    if (!size) {
      setError(true);
      requestAnimationFrame(() => (document.querySelector('[aria-label="Size"] button, [role=radiogroup][aria-describedby] button') as HTMLElement | null)?.focus());
      document.getElementById('size-group')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    setError(false);
    cart.add({ slug: product.slug, colourId: colour.id, size });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
      {/* ── Plate: image, view switch, ruled caption ── */}
      <div>
        <div className="relative bg-[var(--chalk-2)] p-4 sm:p-8">
          <div className="relative mx-auto max-w-[260px] sm:max-w-[620px]">
            <Garment
              type={product.type}
              tone={colour.tone}
              variant={product.fit === 'Oversized fit' ? 'oversized' : 'regular'}
              label={`Illustrated mockup of ${product.name} in ${colour.name}`}
            />
            {view === 'measure' && <MeasureOverlay product={product} size={size} tone={colour.tone} />}
          </div>
          <div
            role="radiogroup"
            aria-label="Image view"
            className="absolute bottom-3 left-3 inline-flex border border-[var(--ink)] bg-[var(--chalk)]"
          >
            {(
              [
                ['mockup', 'Mockup'],
                ['measure', 'Measurements'],
              ] as const
            ).map(([id, text]) => (
              <button
                key={id}
                role="radio"
                aria-checked={view === id}
                onClick={() => setView(id)}
                className={`measure min-h-[44px] px-3.5 text-[0.95rem] ${
                  view === id ? 'bg-[var(--ink)] text-white' : 'hover:bg-[var(--chalk-2)]'
                }`}
              >
                {text}
              </button>
            ))}
          </div>
        </div>
        <hr className="gauge mt-4 border-0" />
        <p className="mt-3 text-[var(--steel)]">
          <span className="measure text-[var(--ink)]">{product.name}, {colour.name}.</span>{' '}
          Illustrated mockup.{' '}
          {view === 'measure'
            ? size
              ? `Flat garment measurements for size ${size}. Lines are schematic, the figures are real.`
              : 'Choose a size to see its flat garment measurements.'
            : 'Launch photography with model height, weight and size follows.'}
        </p>
      </div>

      {/* ── Buy panel ── */}
      <div className="lg:pt-2">
        <h1 className="display text-[clamp(2.4rem,5vw,3.6rem)]">{product.name}</h1>
        <p className="measure mt-3 text-3xl">{money(product.price)}</p>
        <p className="mt-1 text-[var(--steel)]">
          {policy.gstNote}
          {!STORE_OPEN && ' Preview price.'}
        </p>

        <p className="mt-5 prose-plain text-lg">{product.summary}</p>

        {/* Colour */}
        <fieldset className="mt-8">
          <legend className="label">
            Colour: <span className="font-normal">{colour.name}</span>
          </legend>
          <div role="radiogroup" aria-label="Colour" className="flex flex-wrap gap-3">
            {product.colours.map((c) => (
              <button
                key={c.id}
                role="radio"
                aria-checked={colourId === c.id}
                aria-label={c.name}
                onClick={() => setColourId(c.id)}
                className="grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--ink)]"
                style={{ outlineOffset: 3 }}
              >
                <span
                  className="h-8 w-8 rounded-full border border-[var(--steel)]"
                  style={{
                    background: c.swatch,
                    boxShadow: colourId === c.id ? '0 0 0 3px var(--chalk), 0 0 0 5px var(--ink)' : 'none',
                  }}
                />
              </button>
            ))}
          </div>
        </fieldset>

        {/* Size */}
        <fieldset className="mt-7" id="size-group">
          <div className="flex items-end justify-between gap-4">
            <legend className="label !mb-0">
              Size{size ? <span className="font-normal">: {size}</span> : null}
            </legend>
            <button onClick={() => setGuide(true)} className="link-quiet min-h-[44px] font-semibold">
              Size guide
            </button>
          </div>
          <p className="mt-1 text-[var(--steel)]">
            <span className="font-semibold text-[var(--ink)]">{product.fit}.</span> {product.fitNote}
          </p>
          <div
            role="radiogroup"
            aria-label="Size"
            aria-describedby={error ? 'size-error' : undefined}
            className={`mt-4 grid grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:gap-3 ${error ? 'outline outline-2 outline-offset-8 outline-[var(--plate-deep)]' : ''}`}
          >
            {product.sizes.map((s) => (
              <button
                key={s}
                role="radio"
                aria-checked={size === s}
                tabIndex={size === s || (size === null && s === product.sizes[0]) ? 0 : -1}
                onClick={() => {
                  setSize(s);
                  setError(false);
                }}
                onKeyDown={(e) => {
                  const k = e.key;
                  if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(k)) return;
                  e.preventDefault();
                  const i = product.sizes.indexOf(s);
                  const d = k === 'ArrowRight' || k === 'ArrowDown' ? 1 : -1;
                  const n = product.sizes[(i + d + product.sizes.length) % product.sizes.length];
                  setSize(n);
                  setError(false);
                  (e.currentTarget.parentElement?.querySelectorAll('button')[product.sizes.indexOf(n)] as HTMLElement)?.focus();
                }}
                className="plate-chip"
              >
                {s}
              </button>
            ))}
          </div>
          {error && (
            <p id="size-error" role="alert" className="mt-5 bg-[var(--plate-deep)] px-3 py-2 font-semibold text-white">
              Select a size to add this to your bag.
            </p>
          )}

          <SizeFinder product={product} onPick={(sz) => { setSize(sz); setError(false); }} />

          {/* Measurement caption for the chosen size */}
          <dl className="mt-5 grid grid-cols-4 gap-2 border-y border-[var(--chalk-line)] py-3" aria-live="polite">
            {product.measureKeys.map((k) => (
              <div key={k}>
                <dt className="stamp text-[var(--steel)]">{measureLabels[k]}</dt>
                <dd className="measure text-xl">
                  {m?.[k] != null ? `${m[k]} cm` : (() => {
                    const vals = product.sizes.map((s) => product.measurements[s]?.[k]).filter((v): v is number => v != null);
                    return vals.length ? `${Math.min(...vals)}–${Math.max(...vals)}` : '—';
                  })()}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm text-[var(--steel)]">
            {size ? 'Flat garment measurements' : 'Range across sizes. Pick a size for its exact measurements'}{!STORE_OPEN ? '. Preview figures until our print partner confirms them' : ''}.
          </p>
        </fieldset>

        <button ref={ctaRef} onClick={addToBag} className="btn btn-plate btn-block mt-7 !min-h-[56px] text-xl">
          {size ? `Add to bag · ${money(product.price)}` : 'Add to bag'}
        </button>

        <ul className="mt-6 space-y-2 border-t border-[var(--chalk-line)] pt-5">
          <li>
            <span className="font-semibold">Free NZ shipping</span> over {money(policy.freeShippingOver.value)}.{' '}
            <Link href="/shipping" className="link-quiet">Shipping details</Link>
          </li>
          <li>
            <span className="font-semibold">{policy.returnsDays.value}-day returns</span> on unworn items.{' '}
            <Link href="/returns" className="link-quiet">How returns work</Link>
          </li>
        </ul>

        <h2 className="display mt-9 text-2xl">Details</h2>
        <ul className="mt-3 space-y-1.5">
          {product.details.map((d) => (
            <li key={d} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--ink)]" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* Phone buy bar */}
      {stuck && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--ink)] bg-[var(--chalk)] p-3 lg:hidden">
          <button onClick={addToBag} className="btn btn-plate btn-block !min-h-[52px]">
            {size ? `Add to bag · ${money(product.price)}` : 'Select a size'}
          </button>
        </div>
      )}

      <Dialog open={guide} onClose={() => setGuide(false)} label="Size guide" side="center">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2 className="display text-4xl">Size guide</h2>
            <button onClick={() => setGuide(false)} className="btn btn-line !min-h-[44px] !px-4" data-autofocus>
              Close
            </button>
          </div>
          <SizeChart />
        </div>
      </Dialog>
    </div>
  );
}
