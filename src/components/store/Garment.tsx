import { Logo } from '@/components/layout/Logo';
import type { ProductType, Tone } from '@/content/catalog';

/**
 * Authored flat-lay garment illustrations. These are placeholders until
 * launch photography or the print partner's mockups exist, and are always
 * captioned as mockups wherever they appear.
 */

const TONES: Record<Tone, { fill: string; line: string; fold: string; print: string }> = {
  black: { fill: '#17171a', line: '#34353a', fold: '#ffffff', print: '#f4f4f2' },
  chalk: { fill: '#e8e8e4', line: '#a9abb0', fold: '#000000', print: '#111113' },
  steel: { fill: '#6b6f77', line: '#8b8f97', fold: '#000000', print: '#f4f4f2' },
};

type Variant = 'regular' | 'oversized';

interface GarmentProps {
  type: ProductType;
  tone?: Tone;
  variant?: Variant;
  label?: string;
  className?: string;
}

/* viewBox 0 0 400 480 for every garment */
const TEE = {
  body: 'M150 52 L74 88 L22 196 L84 222 L106 176 L106 438 L294 438 L294 176 L316 222 L378 196 L326 88 L250 52 C242 86 158 86 150 52 Z',
  collar: 'M150 52 C158 90 242 90 250 52',
  collarInner: 'M158 56 C168 82 232 82 242 56',
  seams: ['M74 88 C96 120 104 150 106 176', 'M326 88 C304 120 296 150 294 176'],
  hems: ['M106 424 L294 424', 'M32 190 L92 216', 'M368 190 L308 216'],
  folds: ['M150 250 C170 270 160 330 170 420', 'M250 240 C232 280 244 340 232 420'],
};
const OVERSIZED = {
  body: 'M150 52 L58 96 L4 232 L74 258 L92 196 L82 448 L318 448 L308 196 L326 258 L396 232 L342 96 L250 52 C242 86 158 86 150 52 Z',
  collar: 'M150 52 C158 90 242 90 250 52',
  collarInner: 'M158 56 C168 82 232 82 242 56',
  seams: ['M58 96 C84 130 92 170 92 196', 'M342 96 C316 130 308 170 308 196'],
  hems: ['M82 434 L318 434', 'M14 226 L80 252', 'M386 226 L320 252'],
  folds: ['M140 260 C162 290 150 350 160 430', 'M262 250 C244 292 256 350 244 430'],
};
const HOODIE = {
  hood: 'M136 74 C122 14 278 14 264 74 C250 40 150 40 136 74 Z',
  body: 'M150 56 L84 84 L40 260 L24 362 L76 374 L96 272 L96 442 L304 442 L304 272 L324 374 L376 362 L360 260 L316 84 L250 56 C242 98 158 98 150 56 Z',
  opening: 'M150 56 C158 98 242 98 250 56 C240 30 160 30 150 56 Z',
  pocket: 'M126 332 L274 332 L296 404 L104 404 Z',
  cuffs: ['M24 362 L76 374', 'M376 362 L324 374'],
  hem: 'M96 426 L304 426',
  cords: ['M180 94 L178 176', 'M220 94 L222 176'],
  seams: ['M84 84 C104 130 100 200 96 272', 'M316 84 C296 130 300 200 304 272'],
};
const SHORTS = {
  body: 'M104 76 L296 76 L310 152 L332 376 L214 376 L200 196 L186 376 L68 376 L90 152 Z',
  waist: 'M104 76 L296 76 L300 114 L100 114 Z',
  hems: ['M70 360 L186 360', 'M214 360 L330 360'],
  cords: ['M182 114 L178 164', 'M218 114 L222 164'],
  inseams: ['M200 196 L200 120'],
};

const chestLogo: Record<ProductType, { left: string; top: string; width: string }> = {
  tee: { left: '36%', top: '27%', width: '28%' },
  hoodie: { left: '37%', top: '35%', width: '26%' },
  shorts: { left: '59%', top: '44.7%', width: '18%' },
};

export function Garment({ type, tone = 'black', variant = 'regular', label, className }: GarmentProps) {
  const t = TONES[tone];
  const g = variant === 'oversized' ? OVERSIZED : TEE;
  const logo = chestLogo[type];

  return (
    <div
      className={className}
      role="img"
      aria-label={label ?? `Illustrated mockup of a ${type}`}
      style={{ position: 'relative', aspectRatio: '5 / 6', width: '100%', color: t.print }}
    >
      <svg viewBox="0 0 400 480" width="100%" height="100%" aria-hidden="true" focusable="false" style={{ display: 'block' }}>
        <g strokeLinejoin="round" strokeLinecap="round">
          {type === 'tee' && (
            <>
              <path d={g.body} fill={t.fill} stroke={t.line} strokeWidth="3" />
              {g.seams.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.line} strokeWidth="2" />
              ))}
              {g.hems.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.line} strokeWidth="2" strokeDasharray="5 6" />
              ))}
              {g.folds.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.fold} strokeWidth="2" opacity="0.07" />
              ))}
              <path d={g.collar} fill="none" stroke={t.line} strokeWidth="9" />
              <path d={g.collarInner} fill="none" stroke={t.fill} strokeWidth="3" />
            </>
          )}
          {type === 'hoodie' && (
            <>
              <path d={HOODIE.hood} fill={t.fill} stroke={t.line} strokeWidth="3" />
              <path d={HOODIE.body} fill={t.fill} stroke={t.line} strokeWidth="3" />
              <path d={HOODIE.opening} fill={t.line} opacity="0.55" stroke={t.line} strokeWidth="3" />
              {HOODIE.seams.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.line} strokeWidth="2" />
              ))}
              <path d={HOODIE.pocket} fill="none" stroke={t.line} strokeWidth="2.5" />
              {HOODIE.cuffs.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.line} strokeWidth="9" />
              ))}
              <path d={HOODIE.hem} fill="none" stroke={t.line} strokeWidth="2" strokeDasharray="5 6" />
              {HOODIE.cords.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.print} strokeWidth="3" opacity="0.7" />
              ))}
            </>
          )}
          {type === 'shorts' && (
            <g transform="translate(200 240) scale(1.2) translate(-200 -226)">
              <path d={SHORTS.body} fill={t.fill} stroke={t.line} strokeWidth="3" />
              <path d={SHORTS.waist} fill={t.fill} stroke={t.line} strokeWidth="3" />
              {SHORTS.hems.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.line} strokeWidth="2" strokeDasharray="5 6" />
              ))}
              {SHORTS.inseams.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.line} strokeWidth="2" />
              ))}
              {SHORTS.cords.map((d) => (
                <path key={d} d={d} fill="none" stroke={t.print} strokeWidth="3" opacity="0.7" />
              ))}
            </g>
          )}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: logo.left, top: logo.top, width: logo.width }}>
        <Logo style={{ width: '100%', height: 'auto' }} />
      </div>
    </div>
  );
}
