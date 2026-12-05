'use client';

import { useId, useState } from 'react';
import { brand } from '@/content/site';

/**
 * No mailing-list backend exists yet, so this form is honest about it:
 * it opens a pre-written email to us rather than pretending to subscribe.
 * Swap for the real list endpoint when the backend is chosen.
 */
export function FirstDropForm({ dark = false }: { dark?: boolean }) {
  const helpId = useId();
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    const subject = encodeURIComponent('Add me to the first-drop list');
    const body = encodeURIComponent(`Please add ${email} to the Corvo first-drop list.`);
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={submit} noValidate className={dark ? 'on-dark' : ''}>
      <label htmlFor={dark ? 'fd-email-dark' : 'fd-email'} className="label">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={dark ? 'fd-email-dark' : 'fd-email'}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={touched && !valid}
          aria-describedby={helpId}
          className="field"
        />
        <button type="submit" className="btn btn-plate shrink-0">
          Join the list
        </button>
      </div>
      <p id={helpId} className={`mt-2 text-sm ${touched && !valid ? (dark ? 'font-semibold text-[#ff8a90]' : 'font-semibold text-[var(--plate-deep)]') : dark ? 'text-[var(--steel-light)]' : 'text-[var(--steel)]'}`}>
        {touched && !valid
          ? 'Enter a valid email address, like you@example.com.'
          : 'Opens an email to us with your address. One message when the first drop opens, nothing else.'}
      </p>
    </form>
  );
}
