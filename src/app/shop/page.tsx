import Link from 'next/link';
import { PageHead } from '@/components/store/PageHead';
import { ProductCard } from '@/components/store/ProductCard';
import { products, typeLabels, type ProductType } from '@/content/catalog';
import { STORE_OPEN } from '@/content/site';

export const metadata = {
  title: 'Shop',
  description: 'Gym tees, hoodies and shorts designed in New Zealand, with flat garment measurements on every size.',
  alternates: { canonical: '/shop' },
};

const filters: { id: ProductType | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tee', label: typeLabels.tee },
  { id: 'hoodie', label: typeLabels.hoodie },
  { id: 'shorts', label: typeLabels.shorts },
];

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ type?: string; colour?: string }> }) {
  const { type, colour } = await searchParams;
  const active = filters.some((f) => f.id === type) ? (type as ProductType | 'all') : 'all';
  const colourOptions = Array.from(new Map(products.flatMap((p) => p.colours).map((c) => [c.id, c])).values());
  const activeColour = colourOptions.some((c) => c.id === colour) ? colour! : null;
  const items = products.filter(
    (p) => (active === 'all' || p.type === active) && (!activeColour || p.colours.some((c) => c.id === activeColour)),
  );
  const href = (t: string, c: string | null) => {
    const q = new URLSearchParams();
    if (t !== 'all') q.set('type', t);
    if (c) q.set('colour', c);
    const qs = q.toString();
    return qs ? `/shop?${qs}` : '/shop';
  };

  return (
    <>
      <PageHead
        title="Shop"
        intro={
          !STORE_OPEN
            ? 'Gym tees, hoodies and shorts. This is a preview range: prices and pictures are placeholders until launch.'
            : 'Gym tees, hoodies and shorts designed in New Zealand.'
        }
      />
      <section className="py-8 md:py-12">
        <div className="shell">
          <nav aria-label="Filter by type" className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const on = active === f.id;
              return (
                <Link
                  key={f.id}
                  href={href(f.id, activeColour)}
                  aria-current={on ? 'true' : undefined}
                  className={`display flex min-h-[44px] items-center border-2 border-[var(--ink)] px-5 text-xl tracking-[0.06em] ${
                    on ? 'bg-[var(--ink)] text-white' : 'hover:bg-[var(--chalk-2)]'
                  }`}
                >
                  {f.label}
                </Link>
              );
            })}
            <p className="measure ml-auto text-lg text-[var(--steel)]" aria-live="polite">
              {items.length} {items.length === 1 ? 'product' : 'products'}
            </p>
          </nav>

          <nav aria-label="Filter by colour" className="mt-3 flex flex-wrap items-center gap-2">
            <span className="stamp mr-1 text-[var(--steel)]">Colour</span>
            {colourOptions.map((c) => {
              const on = activeColour === c.id;
              return (
                <Link
                  key={c.id}
                  href={href(active, on ? null : c.id)}
                  aria-current={on ? 'true' : undefined}
                  className={`flex min-h-[44px] items-center gap-2 border-2 px-3 ${on ? 'border-[var(--ink)] bg-[var(--chalk-2)]' : 'border-[var(--chalk-line)] hover:border-[var(--ink)]'}`}
                >
                  <span className="h-5 w-5 rounded-full border border-[var(--steel)]" style={{ background: c.swatch }} aria-hidden="true" />
                  <span className="font-semibold">{c.name}</span>
                </Link>
              );
            })}
          </nav>

          {items.length === 0 ? (
            <p className="mt-12 text-lg">Nothing here yet. <Link href="/shop" className="link-quiet">See everything</Link>.</p>
          ) : (
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {items.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
