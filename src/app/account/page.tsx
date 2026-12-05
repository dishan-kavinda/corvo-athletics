import Link from 'next/link';
import { PageHead } from '@/components/store/PageHead';
import { brand } from '@/content/site';

export const metadata = {
  title: 'Account',
  description: 'Customer accounts open with the shop.',
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <>
      <PageHead title="Account" intro="Customer accounts open with the shop. You will not need one to check out." />
      <div className="shell py-12 md:py-16">
        <p className="prose-plain text-lg">
          Until then, if you need help with an order, email{' '}
          <a className="link-quiet" href={`mailto:${brand.email}`}>{brand.email}</a> with your order number.
        </p>
        <Link href="/shop" className="btn btn-ink mt-8">Shop the range</Link>
      </div>
    </>
  );
}
