import Link from 'next/link';
import { ProductCard } from '@/components/store/ProductCard';
import { Reveal } from '@/components/store/Reveal';
import { ProductStage } from '@/components/store/ProductStage';
import { Garment } from '@/components/store/Garment';
import { MeasureOverlay } from '@/components/store/ProductDetail';
import { FirstDropForm } from '@/components/store/FirstDropForm';
import { products } from '@/content/catalog';
import { money, policy, STORE_OPEN } from '@/content/site';

export const metadata = {
  alternates: { canonical: '/' },
};

const heroOrder = ['corvo-pullover-hoodie', 'corvo-training-tee', 'corvo-oversized-tee', 'corvo-training-shorts']
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

export default function Home() {
  const demo = products[0];
  const demoSize = 'M';
  const m = demo.measurements[demoSize];

  return (
    <>
      {/* ── 1. First screen: pinned product stage, one action ── */}
      <ProductStage products={heroOrder} />

      {/* ── 2. The range ── */}
      <section aria-labelledby="range-h" className="py-16 md:py-24">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <h2 id="range-h" className="display text-[clamp(2.4rem,5vw,4rem)]"><Reveal>The first range</Reveal></h2>
            <Link href="/shop" className="link-quiet hidden min-h-[44px] items-center font-semibold sm:flex">
              See everything
            </Link>
          </div>
          <hr className="gauge mt-5 border-0" />
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {products.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
          {!STORE_OPEN && (
            <p className="mt-8 text-[var(--steel)]">
              Preview range. Prices and pictures are placeholders until launch.
            </p>
          )}
        </div>
      </section>

      {/* ── 3. Fit: the mechanism, shown working ── */}
      <section aria-labelledby="fit-h" className="on-dark bg-[var(--rubber)] text-[#f2f2f0]">
        <div className="shell grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <h2 id="fit-h" className="display text-[clamp(2.6rem,5.6vw,4.6rem)]"><Reveal>Check the fit before you order.</Reveal></h2>
            <p className="mt-5 max-w-[46ch] text-lg text-[var(--steel-light)]">
              Every product page shows the flat garment measurements for each size, a plain note on how it is cut, and a
              size guide with how to measure yourself. Launch photos add the model&apos;s height and the size worn.
            </p>
            {!STORE_OPEN && <p className="mt-4 text-sm text-[var(--steel-light)]">The measurements shown are example figures for size {demoSize} until the print partner confirms real ones.</p>}
            <Link href={`/shop/${demo.slug}`} className="btn btn-line mt-8">
              See it on a product
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-[460px] bg-[var(--rubber-2)] p-6">
              <div className="relative">
                <Garment type="tee" tone="black" label="Illustrated mockup of the Corvo Training Tee with measurement lines" />
                <MeasureOverlay product={demo} size={demoSize} tone="black" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Delivery and returns, stated plainly ── */}
      <section aria-labelledby="promise-h" className="py-16 md:py-24">
        <div className="shell">
          <h2 id="promise-h" className="display text-[clamp(2.4rem,5vw,4rem)]"><Reveal>Buying from us</Reveal></h2>
          <hr className="gauge mt-5 border-0" />
          <dl className="mt-4 divide-y divide-[var(--chalk-line)]">
            {[
              {
                t: `Free NZ shipping over ${money(policy.freeShippingOver.value)}`,
                d: <>Delivery within New Zealand is planned at {policy.nzDelivery.value}. <Link href="/shipping" className="link-quiet text-[var(--ink)]">Shipping details</Link></>,
              },
              {
                t: `${policy.returnsDays.value}-day returns`,
                d: <>Unworn and unwashed, back to us within {policy.returnsDays.value} days of delivery for a refund or exchange. <Link href="/returns" className="link-quiet text-[var(--ink)]">How returns work</Link></>,
              },
              {
                t: 'Questions',
                d: <>Email us about a size or an order and we reply within one business day. <Link href="/contact" className="link-quiet text-[var(--ink)]">Contact us</Link></>,
              },
            ].map((r) => (
              <div key={r.t} className="grid gap-2 py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10">
                <dt className="display text-3xl">{r.t}</dt>
                <dd className="text-lg text-[var(--steel)]">{r.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 5. First-drop list ── */}
      <section aria-labelledby="list-h" className="border-t border-[var(--chalk-line)] bg-[var(--chalk-2)]">
        <div className="shell grid gap-8 py-14 md:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="list-h" className="display text-[clamp(2.4rem,5vw,4rem)]"><Reveal>Hear first when the shop opens.</Reveal></h2>
            <p className="mt-4 max-w-[44ch] text-lg text-[var(--steel)]">
              One email when the first drop is live. That is all we will send until there is more to say.
            </p>
          </div>
          <div className="max-w-[520px]">
            <FirstDropForm />
          </div>
        </div>
      </section>
    </>
  );
}
