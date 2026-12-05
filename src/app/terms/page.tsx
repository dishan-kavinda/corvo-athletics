import Link from 'next/link';
import { PageHead, Prose } from '@/components/store/PageHead';
import { STORE_OPEN, policy } from '@/content/site';

export const metadata = {
  title: 'Terms',
  description: 'Terms for buying from Corvo Athletic.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <>
      <PageHead title="Terms" intro="The short version of how buying from us works." />
      <Prose>
        {!STORE_OPEN && (
          <p className="border-2 border-[var(--flag)] bg-[#fff6d6] px-4 py-3 font-semibold">
            Draft for review. Final terms, including our legal business name and address, are added before the shop opens.
          </p>
        )}
        <h2 className="display text-3xl">Prices and orders</h2>
        <p>
          Prices are in New Zealand dollars and include GST. An order is accepted when we send you a confirmation email.
          Items are made to order, so we cannot change an order once it has gone into production.
        </p>
        <h2 className="display text-3xl">Delivery and returns</h2>
        <p>
          See <Link href="/shipping" className="link-quiet">shipping</Link> and <Link href="/returns" className="link-quiet">returns</Link>. You
          can return unworn items within {policy.returnsDays.value} days of delivery. Your rights under the Consumer Guarantees
          Act and the Fair Trading Act are not affected by anything on this site.
        </p>
        <h2 className="display text-3xl">Product information</h2>
        <p>
          Pictures show illustrated mockups until launch photography is available. Garment measurements are flat
          measurements and can vary slightly between pieces.
        </p>
      </Prose>
    </>
  );
}
