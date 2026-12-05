import Link from 'next/link';
import { PageHead } from '@/components/store/PageHead';
import { money, policy, STORE_OPEN } from '@/content/site';

export const metadata = {
  title: 'Shipping',
  description: 'Free New Zealand shipping on orders over NZ$100. How made-to-order delivery works.',
  alternates: { canonical: '/shipping' },
};

export default function ShippingPage() {
  const rows = [
    { where: `New Zealand, orders over ${money(policy.freeShippingOver.value)}`, time: policy.nzDelivery.value, cost: 'Free' },
    { where: `New Zealand, orders under ${money(policy.freeShippingOver.value)}`, time: policy.nzDelivery.value, cost: 'Shown at checkout' },
    { where: 'Rural addresses', time: 'Add 1–2 business days', cost: 'Same as above' },
  ];
  return (
    <>
      <PageHead
        title="Shipping"
        intro="Every piece is printed to order, so there are two stages: making it, then delivering it. We tell you both."
      />
      <div className="shell py-12 md:py-16">
        {!STORE_OPEN && (
          <p className="mb-8 max-w-3xl border-2 border-[var(--flag)] bg-[#fff6d6] px-4 py-3 font-semibold">
            Draft terms for review. Making and delivery times are confirmed with our print partner before the shop opens.
          </p>
        )}
        <div className="max-w-3xl overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <caption className="sr-only">Delivery times and cost</caption>
            <thead>
              <tr className="border-b-2 border-[var(--ink)]">
                {['Destination', 'Delivery time', 'Cost'].map((h) => (
                  <th key={h} scope="col" className="stamp py-3 pr-4 text-[var(--steel)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.where} className="border-b border-[var(--chalk-line)] align-top">
                  <th scope="row" className="py-4 pr-4 font-semibold">{r.where}</th>
                  <td className="py-4 pr-4">{r.time}</td>
                  <td className="measure py-4 pr-4 text-lg">{r.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="prose-plain mt-10 space-y-4">
          <h2 className="display text-3xl">Making time</h2>
          <p>{policy.dispatch.value}. Your confirmation email will state the making time for your order, and you will get tracking when it ships.</p>
          <p>
            Questions about a delivery? <Link href="/contact" className="link-quiet">Email us</Link> with your order number.
          </p>
        </div>
      </div>
    </>
  );
}
