import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { Reveal } from '@/components/store/Reveal';
import { ProductStage } from '@/components/store/ProductStage';
import { Garment } from '@/components/store/Garment';
import { MeasureOverlay } from '@/components/store/ProductDetail';
import { FirstDropForm } from '@/components/store/FirstDropForm';
import { products, typeLabels } from '@/content/catalog';
import { money, policy, STORE_OPEN } from '@/content/site';

export const metadata = {
  alternates: { canonical: '/' },
};

const heroCategories = (['hoodie', 'tee', 'shorts'] as const).map((type) => ({
  type,
  label: typeLabels[type],
  items: products.filter((p) => p.type === type),
}));

const FIT_NOTES: Record<string, string> = {
  'Regular fit': 'Close through the chest and shoulders, with room to move.',
  'Oversized fit': 'Boxier body and a dropped shoulder. Size down for a regular fit.',
  'Relaxed fit': 'Relaxed through the body so it layers over a tee.',
};
const fits = (['Regular fit', 'Oversized fit', 'Relaxed fit'] as const).map((fit) => {
  const items = products.filter((p) => p.fit === fit);
  return { fit, note: FIT_NOTES[fit], items, art: items[0] };
});

export default function Home() {
  const demo = products[0];
  const demoSize = 'M';
  const m = demo.measurements[demoSize];

  return (
    <>
      {/* ── 1. First screen: pinned product stage, one action ── */}
      <ProductStage categories={heroCategories} />

      {/* ── 2. Pick your fit ── */}
      <section aria-labelledby="range-h" className="py-16 md:py-24">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <h2 id="range-h" className="display text-[clamp(2.4rem,5vw,4rem)]"><Reveal>Pick your fit</Reveal></h2>
            <Link href="/shop" className="link-quiet hidden min-h-[44px] items-center font-semibold sm:flex">
              See everything
            </Link>
          </div>
          <hr className="gauge mt-5 border-0" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
            {fits.map((f) => (
              <li key={f.fit} className="flex flex-col bg-[var(--chalk-2)] p-5 sm:p-6">
                <div className="mx-auto w-full max-w-[220px]">
                  <Garment type={f.art.type} tone="black" variant={f.fit === 'Oversized fit' ? 'oversized' : 'regular'} label={`Illustrated mockup, ${f.fit}`} />
                </div>
                <h3 className="display mt-4 text-3xl">{f.fit}</h3>
                <p className="mt-2 max-w-[34ch] text-[var(--steel)]">{f.note}</p>
                <ul className="mt-5 divide-y divide-[var(--chalk-line)] border-t border-[var(--chalk-line)]">
                  {f.items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/shop/${p.slug}`} className="flex min-h-[48px] items-center justify-between gap-4 font-semibold hover:text-[var(--plate-deep)]">
                        <span>{p.name}</span>
                        <span className="measure">{money(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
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

      {/* ── 4b. Closing: the mark, one line, one action ── */}
      <section aria-label="Corvo Athletic" className="on-dark relative overflow-hidden bg-[var(--rubber)] text-[#f2f2f0]">
        <div className="shell flex flex-col items-center py-20 text-center md:py-28">
          <Logo height={120} style={{ color: '#f4f4f2' }} />
          <p className="display mt-8 max-w-[18ch] text-[clamp(2rem,4.4vw,3.4rem)]">Designed in New Zealand. Printed to order.</p>
          <Link href="/shop" className="btn btn-plate mt-8">
            Shop the range
          </Link>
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
