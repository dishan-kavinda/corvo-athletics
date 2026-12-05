'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/layout/Logo';
import { Dialog } from './Dialog';
import { useCart } from './CartProvider';
import { nav, policy, STORE_OPEN, money, brand } from '@/content/site';

export function SiteHeader() {
  const cart = useCart();
  const path = usePathname();
  const [menu, setMenu] = useState(false);

  return (
    <header className="on-dark sticky top-0 z-50 bg-[var(--rubber)] text-[#f2f2f0]">
      <div className="bg-[var(--plate-deep)] text-white">
        <p className="shell stamp py-2 text-center !text-[0.8125rem] !tracking-[0.06em]">
          {STORE_OPEN
            ? `Free NZ shipping over ${money(policy.freeShippingOver.value)} · ${policy.returnsDays.value}-day returns`
            : 'Preview: shop opens soon. Pictures are mockups.'}
        </p>
      </div>
      <div className="shell grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-[var(--rubber-line)] md:flex md:justify-between">
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="-ml-2 grid h-12 w-12 place-items-center"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>
        </div>

        <Link href="/" aria-label={`${brand.name} home`} className="flex h-12 items-center md:-ml-1">
          <Logo height={34} className="-translate-y-[2px] md:translate-y-0" style={{ color: '#f4f4f2' }} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => {
            const active = path === n.href || path.startsWith(`${n.href}/`);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? 'page' : undefined}
                className={`display flex min-h-[48px] items-center px-4 text-[1.15rem] tracking-[0.06em] hover:text-[var(--plate-bright)] ${
                  active ? 'underline decoration-[var(--plate-bright)] decoration-2 underline-offset-[10px]' : ''
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={cart.open}
          aria-haspopup="dialog"
          aria-label={`Open bag, ${cart.count} ${cart.count === 1 ? 'item' : 'items'}`}
          className="display relative -mr-2 flex h-12 min-w-12 items-center justify-self-end justify-center gap-2 px-2 text-[1.15rem] tracking-[0.06em] hover:text-[var(--plate-bright)]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          <span className="measure grid h-6 min-w-6 place-items-center rounded-full bg-[var(--plate)] px-1.5 text-sm text-white" aria-hidden="true">
            {cart.count}
          </span>
        </button>
      </div>

      <Dialog open={menu} onClose={() => setMenu(false)} label="Menu" side="left" tone="dark">
        <div className="flex min-h-full flex-col px-5 py-4">
          <div className="flex items-center justify-between">
            <Logo height={30} style={{ color: '#f4f4f2' }} />
            <button onClick={() => setMenu(false)} className="btn btn-line !min-h-[44px] !px-4" data-autofocus>
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="mt-8 flex flex-col">
            {[{ label: 'Home', href: '/' }, ...nav, { label: 'Contact', href: '/contact' }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenu(false)}
                className="display border-b border-[var(--rubber-line)] py-4 text-[2.4rem] hover:text-[var(--plate-bright)]"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-10 text-[var(--steel-light)]">
            <p>
              Questions? <a className="link-quiet text-white" href={`mailto:${brand.email}`}>{brand.email}</a>
            </p>
          </div>
        </div>
      </Dialog>
    </header>
  );
}
