'use client';

import { usePathname } from 'next/navigation';
import { FirstDropForm } from './FirstDropForm';

/** The home page already has its own sign-up block, so the footer one steps aside there. */
export function FooterSignup() {
  if (usePathname() === '/') return null;
  return (
    <>
      <p className="display mt-6 max-w-[14ch] text-[2.4rem]">First drop list.</p>
      <p className="mt-3 max-w-[40ch] text-[var(--steel-light)]">
        Be the first to know when the shop opens. One email, no spam.
      </p>
      <div className="mt-5 max-w-[460px]">
        <FirstDropForm dark />
      </div>
    </>
  );
}
