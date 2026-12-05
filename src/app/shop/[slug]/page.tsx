import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductDetail } from '@/components/store/ProductDetail';
import { ProductCard } from '@/components/store/ProductCard';
import { getProduct, products } from '@/content/catalog';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name}. ${p.fit}. ${p.summary} Flat garment measurements for every size.`,
    alternates: { canonical: `/shop/${p.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <div className="shell pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[var(--steel)]">
            <li><Link href="/" className="link-quiet flex min-h-[44px] items-center">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/shop" className="link-quiet flex min-h-[44px] items-center">Shop</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[var(--ink)]">{product.name}</li>
          </ol>
        </nav>
      </div>

      <div className="shell pb-16 pt-4 md:pb-24">
        <ProductDetail product={product} />
      </div>

      <section aria-labelledby="more-h" className="border-t border-[var(--chalk-line)] py-14 md:py-20">
        <div className="shell">
          <h2 id="more-h" className="display text-[clamp(2rem,4vw,3.2rem)]">Also in the range</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
