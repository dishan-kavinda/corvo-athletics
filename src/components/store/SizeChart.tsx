'use client';

import { useState } from 'react';
import { STORE_OPEN } from '@/content/site';

/* Body measurements carried over from the previous site. Treated as a draft
   until the print partner's per-size garment measurements are supplied. */
export const bodyRows = [
  { size: 'XS', chest: [80, 85], waist: [63, 68], hips: [87, 92], inseam: 74 },
  { size: 'S', chest: [86, 91], waist: [69, 74], hips: [93, 98], inseam: 76 },
  { size: 'M', chest: [92, 97], waist: [75, 80], hips: [99, 104], inseam: 78 },
  { size: 'L', chest: [98, 103], waist: [81, 86], hips: [105, 110], inseam: 80 },
  { size: 'XL', chest: [104, 109], waist: [87, 92], hips: [111, 116], inseam: 80 },
  { size: '2XL', chest: [110, 116], waist: [93, 99], hips: [117, 122], inseam: 81 },
];

const how = [
  ['Chest', 'Around the fullest part of your chest, tape level under the arms.'],
  ['Waist', 'Around your natural waist, just above the belly button.'],
  ['Hips', 'Around the fullest part of your hips and seat.'],
  ['Inseam', 'From the crotch seam down the inside of the leg to where you want the hem.'],
] as const;

export function SizeChart() {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const conv = (n: number) => (unit === 'cm' ? String(n) : (n / 2.54).toFixed(1));
  const range = (r: number[]) => `${conv(r[0])}–${conv(r[1])}`;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="stamp text-[var(--steel)]">Body measurements</p>
        <div role="radiogroup" aria-label="Units" className="inline-flex border border-[var(--ink)]">
          {(['cm', 'in'] as const).map((u) => (
            <button
              key={u}
              role="radio"
              aria-checked={unit === u}
              onClick={() => setUnit(u)}
              className={`measure min-h-[44px] min-w-[56px] px-4 text-base ${
                unit === u ? 'bg-[var(--ink)] text-white' : 'bg-transparent text-[var(--ink)] hover:bg-[var(--chalk-2)]'
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-left">
          <caption className="sr-only">Body measurements by size</caption>
          <thead>
            <tr className="border-b-2 border-[var(--ink)]">
              {['Size', 'Chest', 'Waist', 'Hips', 'Inseam'].map((h) => (
                <th key={h} scope="col" className="stamp py-3 pr-4 font-semibold text-[var(--steel)]">
                  {h} ({unit})
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((r) => (
              <tr key={r.size} className="border-b border-[var(--chalk-line)]">
                <th scope="row" className="measure py-3 pr-4 text-xl">{r.size}</th>
                <td className="measure py-3 pr-4 text-lg">{range(r.chest)}</td>
                <td className="measure py-3 pr-4 text-lg">{range(r.waist)}</td>
                <td className="measure py-3 pr-4 text-lg">{range(r.hips)}</td>
                <td className="measure py-3 pr-4 text-lg">{conv(r.inseam)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!STORE_OPEN && (
        <p className="mt-4 text-sm text-[var(--steel)]">
          Draft figures. Garment measurements for each style are added once our print partner confirms them.
        </p>
      )}

      <h3 className="display mt-10 text-2xl">How to measure</h3>
      <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {how.map(([k, v]) => (
          <div key={k}>
            <dt className="measure text-lg">{k}</dt>
            <dd className="text-[var(--steel)]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
