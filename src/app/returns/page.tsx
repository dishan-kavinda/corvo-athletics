import Link from 'next/link';
import { PageHead } from '@/components/store/PageHead';
import { brand, policy, STORE_OPEN } from '@/content/site';

export const metadata = {
  title: 'Returns',
  description: 'Return unworn items within 30 days of delivery for a refund or exchange.',
  alternates: { canonical: '/returns' },
};

export default function ReturnsPage() {
  const days = policy.returnsDays.value;
  const steps = [
    ['Email us', `Send your order number to ${brand.email} within ${days} days of delivery.`],
    ['Send it back', 'We reply with a return address within one business day. Items must be unworn, unwashed and in original condition.'],
    ['Refund or exchange', 'When it arrives we process your refund or send the exchange. We will confirm the timing in our reply.'],
  ];
  return (
    <>
      <PageHead
        title="Returns"
        intro={`Not right? You have ${days} days from delivery to return unworn items for a refund or an exchange.`}
      />
      <div className="shell py-12 md:py-16">
        {!STORE_OPEN && (
          <p className="mb-8 max-w-3xl border-2 border-[var(--flag)] bg-[#fff6d6] px-4 py-3 font-semibold">
            Draft terms for review. The return window and refund timing are confirmed before the shop opens.
          </p>
        )}
        <ol className="max-w-3xl divide-y divide-[var(--chalk-line)] border-y border-[var(--chalk-line)]">
          {steps.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
              <span className="display text-4xl text-[var(--ink)]" aria-hidden="true">{i + 1}</span>
              <div>
                <h2 className="display text-2xl">{t}</h2>
                <p className="mt-1 text-[var(--steel)]">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl">
          Not sure which size to exchange to? <Link href="/size-guide" className="link-quiet">Check the size guide</Link> or{' '}
          <Link href="/contact" className="link-quiet">ask us</Link> first.
        </p>
      </div>
    </>
  );
}
