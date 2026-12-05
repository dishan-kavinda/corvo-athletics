'use client';

import { useId, useState } from 'react';
import { bodyRows } from './SizeChart';
import { STORE_OPEN } from '@/content/site';
import type { Product } from '@/content/catalog';

type Pref = 'snug' | 'true' | 'roomy';

const BODY_KEY = { tee: 'chest', hoodie: 'chest', shorts: 'waist' } as const;

/**
 * Honest size finder: matches one body measurement to the size table, nudges
 * one size for fit preference, then shows the real garment-vs-body difference
 * ("ease") from that size's flat measurement. No avatar, no guessing.
 */
export function SizeFinder({ product, onPick }: { product: Product; onPick: (size: string) => void }) {
  const id = useId();
  const key = BODY_KEY[product.type];
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [pref, setPref] = useState<Pref>('true');
  const [touched, setTouched] = useState(false);

  const n = Number(value);
  const valid = Number.isFinite(n) && n >= 50 && n <= 180;
  const label = key === 'chest' ? 'Chest' : 'Waist';

  let result: { size: string; ease: number | null; edge: 'below' | 'above' | null } | null = null;
  if (valid) {
    const ranges = bodyRows.map((r) => ({ size: r.size, lo: r[key][0], hi: r[key][1] }));
    let idx = ranges.findIndex((r) => n >= r.lo && n <= r.hi + 0.99);
    let edge: 'below' | 'above' | null = null;
    if (idx === -1) {
      if (n < ranges[0].lo) { idx = 0; edge = 'below'; }
      else if (n > ranges[ranges.length - 1].hi) { idx = ranges.length - 1; edge = 'above'; }
      else idx = ranges.findIndex((r) => n < r.lo); // between two ranges: take the larger
    }
    const shift = pref === 'snug' ? -1 : pref === 'roomy' ? 1 : 0;
    const finalIdx = Math.min(Math.max(idx + shift, 0), ranges.length - 1);
    const size = ranges[finalIdx].size;
    const flat = product.measurements[size]?.[key === 'chest' ? 'chest' : 'waist'];
    result = { size, ease: flat != null ? Math.round((flat * 2 - n) * 10) / 10 : null, edge };
  }

  return (
    <div className="mt-4 border border-[var(--chalk-line)]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="display flex min-h-[48px] w-full items-center justify-between px-4 text-xl tracking-[0.04em] hover:bg-[var(--chalk-2)]"
      >
        <span>Find my size</span>
        <span aria-hidden="true" className="measure text-2xl">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div id={id} className="border-t border-[var(--chalk-line)] p-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="min-w-[10rem] flex-1">
              <label htmlFor={`${id}-v`} className="label">{label} in cm</label>
              <input
                id={`${id}-v`}
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={() => setTouched(true)}
                aria-invalid={touched && value !== '' && !valid ? true : undefined}
                aria-describedby={`${id}-help`}
                placeholder={key === 'chest' ? 'e.g. 96' : 'e.g. 80'}
                className="field"
              />
            </div>
            <fieldset className="flex-1">
              <legend className="label">I like it</legend>
              <div role="radiogroup" aria-label="Fit preference" className="inline-flex border border-[var(--ink)]">
                {([['snug', 'Snug'], ['true', 'As designed'], ['roomy', 'Roomy']] as const).map(([v, t]) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    aria-checked={pref === v}
                    onClick={() => setPref(v)}
                    className={`measure min-h-[44px] px-3 text-[0.95rem] ${pref === v ? 'bg-[var(--ink)] text-white' : 'hover:bg-[var(--chalk-2)]'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <p id={`${id}-help`} className={`mt-2 text-sm ${touched && value !== '' && !valid ? 'font-semibold text-[var(--plate-deep)]' : 'text-[var(--steel)]'}`}>
            {touched && value !== '' && !valid
              ? 'Enter a measurement between 50 and 180 cm.'
              : `Measure around the fullest part of your ${key === 'chest' ? 'chest' : 'natural waist'}. See the size guide for how.`}
          </p>

          <div aria-live="polite" className="mt-3">
            {result && (
              <div className="bg-[var(--chalk-2)] p-4">
                <p className="display text-3xl text-[var(--ice-deep)]">Try size {result.size}</p>
                <p className="mt-1 text-[var(--steel)]">
                  {result.edge === 'below' && 'You are below our smallest size range, so this is the closest. '}
                  {result.edge === 'above' && 'You are above our largest size range, so this is the closest. '}
                  {result.ease != null && (
                    <>
                      The garment {key} measures {product.measurements[result.size]?.[key === 'chest' ? 'chest' : 'waist']} cm flat,
                      so {result.ease >= 0 ? `${result.ease} cm of room over` : `${Math.abs(result.ease)} cm tighter than`} your {key}.
                    </>
                  )}
                </p>
                {!STORE_OPEN && (
                  <p className="mt-2 text-sm text-[var(--steel)]">Preview: based on draft size ranges until the print partner confirms garment measurements.</p>
                )}
                <button type="button" onClick={() => onPick(result!.size)} className="btn btn-ink mt-3">
                  Select size {result.size}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
