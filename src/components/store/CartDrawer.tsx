'use client';

import Link from 'next/link';
import { Dialog } from './Dialog';
import { Garment } from './Garment';
import { useCart } from './CartProvider';
import { getProduct } from '@/content/catalog';
import { money, policy } from '@/content/site';

export function CartDrawer() {
  const cart = useCart();
  const target = policy.freeShippingOver.value;
  const pct = Math.min(100, Math.round((cart.subtotal / target) * 100));

  return (
    <Dialog open={cart.isOpen} onClose={cart.close} label="Your bag" side="right">
      <div className="flex min-h-full flex-col">
        <div className="flex items-center justify-between border-b border-[var(--chalk-line)] px-5 py-4">
          <h2 className="display text-3xl">
            Your bag <span className="measure text-[var(--steel)]">({cart.count})</span>
          </h2>
          <button onClick={cart.close} className="btn btn-line !min-h-[44px] !px-4" data-autofocus>
            Close
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-5 py-16">
            <p className="display text-4xl">Your bag is empty.</p>
            <p className="max-w-[32ch] text-[var(--steel)]">Pick a tee, hoodie or shorts and choose your size.</p>
            <Link href="/shop" onClick={cart.close} className="btn btn-plate">
              Shop the range
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-[var(--chalk-line)] px-5 py-4">
              <p className="font-semibold">
                {cart.toFree > 0
                  ? `${money(cart.toFree)} away from free NZ shipping`
                  : 'You have free NZ shipping'}
              </p>
              <div
                role="progressbar"
                aria-label="Progress to free shipping"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                className="mt-2 h-2 w-full bg-[var(--chalk-line)]"
              >
                <div className="h-full bg-[var(--ice-deep)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-[var(--chalk-line)] px-5">
              {cart.lines.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                const c = p.colours.find((x) => x.id === l.colourId) ?? p.colours[0];
                return (
                  <li key={l.key} className="grid grid-cols-[88px_1fr] gap-4 py-5">
                    <div className="bg-[var(--chalk-2)] p-1.5">
                      <Garment
                        type={p.type}
                        tone={c.tone}
                        variant={p.fit === 'Oversized fit' ? 'oversized' : 'regular'}
                        label={`${p.name}, ${c.name}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <Link href={`/shop/${p.slug}`} onClick={cart.close} className="display text-xl hover:underline">
                          {p.name}
                        </Link>
                        <p className="measure text-lg">{money(p.price * l.qty)}</p>
                      </div>
                      <p className="text-[var(--steel)]">
                        {c.name} · Size {l.size}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[var(--ink)]" role="group" aria-label={`Quantity for ${p.name}`}>
                          <button
                            aria-label="Decrease quantity"
                            onClick={() => cart.setQty(l.key, l.qty - 1)}
                            className="measure grid h-11 w-11 place-items-center text-2xl hover:bg-[var(--chalk-2)]"
                          >
                            −
                          </button>
                          <span className="measure grid h-11 w-10 place-items-center text-lg" aria-live="polite">
                            {l.qty}
                          </span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() => cart.setQty(l.key, l.qty + 1)}
                            className="measure grid h-11 w-11 place-items-center text-2xl hover:bg-[var(--chalk-2)]"
                          >
                            +
                          </button>
                        </div>
                        <button onClick={() => cart.remove(l.key)} className="link-quiet min-h-[44px] px-1 text-[var(--steel)]">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="sticky bottom-0 border-t-2 border-[var(--ink)] bg-[var(--chalk)] px-5 py-5">
              <div className="flex items-baseline justify-between">
                <p className="font-semibold">Subtotal</p>
                <p className="measure text-2xl">{money(cart.subtotal)}</p>
              </div>
              <p className="mt-1 text-sm text-[var(--steel)]">
                {policy.gstNote} Shipping is free over {money(target)}, otherwise shown at checkout.
              </p>
              <Link href="/checkout" onClick={cart.close} className="btn btn-plate btn-block mt-4 !min-h-[56px] text-xl">
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
