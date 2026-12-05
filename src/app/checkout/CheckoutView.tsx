'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Garment } from '@/components/store/Garment';
import { useCart } from '@/components/store/CartProvider';
import { getProduct } from '@/content/catalog';
import { money, policy, STORE_OPEN } from '@/content/site';

type Errors = Partial<Record<'email' | 'name' | 'address' | 'city' | 'postcode', string>>;

function Field({
  id, label, autoComplete, error, inputMode, maxLength, type = 'text', span2 = false,
}: {
  id: keyof Errors; label: string; autoComplete: string; error?: string;
  inputMode?: 'numeric' | 'email'; maxLength?: number; type?: string; span2?: boolean;
}) {
  return (
  <div className={span2 ? 'sm:col-span-2' : ''}>
    <label htmlFor={id} className="label">{label}</label>
    <input
      id={id}
      name={id}
      type={type}
      autoComplete={autoComplete}
      inputMode={inputMode}
      maxLength={maxLength}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-err` : undefined}
      className="field"
    />
    {error && (
      <p id={`${id}-err`} className="mt-1.5 font-semibold text-[var(--plate-deep)]">{error}</p>
    )}
  </div>
);
}

export function CheckoutView() {
  const cart = useCart();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const shipping = cart.subtotal >= policy.freeShippingOver.value ? 0 : null;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    const email = String(f.get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address, like you@example.com.';
    if (!String(f.get('name') ?? '').trim()) next.name = 'Enter the name for the delivery.';
    if (!String(f.get('address') ?? '').trim()) next.address = 'Enter the street address.';
    if (!String(f.get('city') ?? '').trim()) next.city = 'Enter the suburb or city.';
    if (!/^\d{4}$/.test(String(f.get('postcode') ?? '').trim())) next.postcode = 'Enter a 4-digit NZ postcode.';
    setErrors(next);
    const first = (Object.keys(next) as (keyof Errors)[])[0];
    if (first) requestAnimationFrame(() => document.getElementById(first)?.focus());
    setSubmitted(Object.keys(next).length === 0);
  }

  if (cart.lines.length === 0) {
    return (
      <div className="shell py-20">
        <h1 className="display text-[clamp(3rem,8vw,5.5rem)]">Your bag is empty.</h1>
        <p className="prose-plain mt-4 text-lg text-[var(--steel)]">Add something from the range, then come back to check out.</p>
        <Link href="/shop" className="btn btn-plate mt-8">Shop the range</Link>
      </div>
    );
  }

  return (
    <div className="shell py-10 md:py-16">
      <h1 className="display text-[clamp(3rem,8vw,5.5rem)]">Checkout</h1>
      {!STORE_OPEN && (
        <p className="mt-5 max-w-3xl border-2 border-[var(--flag)] bg-[#fff6d6] px-4 py-3 font-semibold">
          Preview checkout. The shop is not open, no payment is taken and no order is placed.
        </p>
      )}

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={onSubmit} noValidate aria-label="Delivery details">
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="mb-6 bg-[var(--plate-deep)] px-4 py-3 font-semibold text-white">
              Fix the highlighted fields to continue.
            </p>
          )}
          <h2 className="display text-3xl">Contact</h2>
          <p className="mt-2 text-[var(--steel)]">No account needed. You check out as a guest.</p>
          <div className="mt-4 grid gap-4">
            <Field id="email" label="Email" autoComplete="email" inputMode="email" type="email" error={errors.email} />
          </div>

          <h2 className="display mt-10 text-3xl">Delivery in New Zealand</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Full name" autoComplete="name" error={errors.name} span2 />
            <Field id="address" label="Street address" autoComplete="street-address" error={errors.address} span2 />
            <Field id="city" label="Suburb or city" autoComplete="address-level2" error={errors.city} />
            <Field id="postcode" label="Postcode" autoComplete="postal-code" inputMode="numeric" maxLength={4} error={errors.postcode} />
          </div>

          <h2 className="display mt-10 text-3xl">Payment</h2>
          <p className="mt-3 max-w-[52ch] text-[var(--steel)]">
            Card and wallet payment connects when the shop opens. Nothing is charged from this page.
          </p>

          <button type="submit" className="btn btn-plate btn-block mt-8 !min-h-[56px] text-xl">
            Check details
          </button>
          {submitted && (
            <p role="status" className="mt-4 border-2 border-[var(--ink)] px-4 py-3 font-semibold">
              Details look good. Placing an order switches on when the shop opens.
            </p>
          )}
        </form>

        <aside aria-label="Order summary" className="h-fit bg-[var(--chalk-2)] p-5 sm:p-6 lg:sticky lg:top-32">
          <h2 className="display text-3xl">Order summary</h2>
          <ul className="mt-4 divide-y divide-[var(--chalk-line)]">
            {cart.lines.map((l) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              const c = p.colours.find((x) => x.id === l.colourId) ?? p.colours[0];
              return (
                <li key={l.key} className="grid grid-cols-[64px_1fr_auto] items-center gap-3 py-3">
                  <div className="bg-[var(--chalk)] p-1">
                    <Garment type={p.type} tone={c.tone} variant={p.fit === 'Oversized fit' ? 'oversized' : 'regular'} label={`${p.name}, ${c.name}`} />
                  </div>
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-[var(--steel)]">{c.name} · {l.size} · Qty {l.qty}</p>
                  </div>
                  <p className="measure text-lg">{money(p.price * l.qty)}</p>
                </li>
              );
            })}
          </ul>
          <dl className="mt-4 space-y-2 border-t-2 border-[var(--ink)] pt-4">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="measure text-lg">{money(cart.subtotal)}</dd></div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className="measure text-lg">{shipping === 0 ? 'Free' : `Free over ${money(policy.freeShippingOver.value)}`}</dd>
            </div>
            <div className="flex justify-between border-t border-[var(--chalk-line)] pt-2 text-xl">
              <dt className="font-semibold">Total</dt>
              <dd className="measure text-2xl">{money(cart.subtotal)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-[var(--steel)]">{policy.gstNote} {policy.returnsDays.value}-day returns on unworn items.</p>
        </aside>
      </div>
    </div>
  );
}
