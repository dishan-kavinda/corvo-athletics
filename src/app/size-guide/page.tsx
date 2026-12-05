import Link from 'next/link';
import { PageHead } from '@/components/store/PageHead';
import { SizeChart } from '@/components/store/SizeChart';
import { products, measureLabels } from '@/content/catalog';
import { STORE_OPEN } from '@/content/site';

export const metadata = {
  title: 'Size guide',
  description: 'Body measurements by size, how to measure yourself, and how to read the garment measurements on each product.',
  alternates: { canonical: '/size-guide' },
};

export default function SizeGuidePage() {
  const sample = products[0];
  return (
    <>
      <PageHead
        title="Size guide"
        intro="Measure yourself, find your size, then check the garment measurements on the product page before you order."
      />
      <div className="shell grid gap-14 py-12 md:py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] [&>*]:min-w-0">
        <SizeChart />
        <aside>
          <h2 className="display text-3xl">Reading a product page</h2>
          <ol className="mt-5 space-y-4">
            <li>
              <span className="measure text-lg">1. Pick a size.</span>{' '}
              The measurements under the size buttons update to that size.
            </li>
            <li>
              <span className="measure text-lg">2. Compare.</span>{' '}
              These are flat garment measurements in cm: {sample.measureKeys.map((k) => measureLabels[k].toLowerCase()).join(', ')}. Compare them with a tee that fits you well.
            </li>
            <li>
              <span className="measure text-lg">3. Read the fit note.</span>{' '}
              Each product says if it is regular, relaxed or oversized, and whether to size up or down.
            </li>
          </ol>
          {!STORE_OPEN && (
            <p className="mt-6 text-[var(--steel)]">
              Garment measurements are preview figures until our print partner confirms them.
            </p>
          )}
          <Link href="/shop" className="btn btn-ink mt-8">Shop the range</Link>
        </aside>
      </div>
    </>
  );
}
