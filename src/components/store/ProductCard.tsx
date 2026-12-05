import Link from 'next/link';
import { Garment } from './Garment';
import { money } from '@/content/site';
import type { Product } from '@/content/catalog';

export function ProductCard({ product }: { product: Product }) {
  const first = product.colours[0];
  return (
    <Link href={`/shop/${product.slug}`} className="product-card group block" aria-label={`${product.name}, ${money(product.price)}`}>
      <div className="relative overflow-hidden bg-[var(--chalk-2)]">
        <div className="product-art mx-auto w-[88%]">
          <Garment
            type={product.type}
            tone={first.tone}
            variant={product.fit === 'Oversized fit' ? 'oversized' : 'regular'}
            label={`Illustrated mockup of ${product.name} in ${first.name}`}
          />
        </div>
        <span className="stamp absolute left-3 top-3 bg-[var(--chalk)] px-2 py-1 text-[var(--ink)]">Mockup</span>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="display text-[1.35rem] leading-none group-hover:underline group-hover:underline-offset-4">
          {product.name}
        </h3>
        <p className="measure text-xl">{money(product.price)}</p>
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-3 text-[var(--steel)]">
        <p>{product.fit}</p>
        <ul className="flex items-center gap-1.5" aria-label="Colours">
          {product.colours.map((c) => (
            <li
              key={c.id}
              title={c.name}
              className="h-4 w-4 rounded-full border border-[var(--steel)]"
              style={{ background: c.swatch }}
            />
          ))}
        </ul>
      </div>
    </Link>
  );
}
