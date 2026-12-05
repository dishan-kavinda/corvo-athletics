import Link from 'next/link';
import { PageHead } from '@/components/store/PageHead';
import { Logo } from '@/components/layout/Logo';

export const metadata = {
  title: 'About',
  description: 'Corvo Athletic is a New Zealand gym clothing brand. Corvo means raven.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHead title="About Corvo" intro="A New Zealand gym clothing brand that tells you the numbers." />
      <div className="shell grid gap-12 py-12 md:py-20 lg:grid-cols-[1.3fr_1fr]">
        <div className="prose-plain space-y-5 text-[1.0625rem] leading-relaxed">
          <p>
            Corvo is Italian and Portuguese for raven. The raven is our mark, and the red eye is the detail we keep on everything.
          </p>
          <p>
            We make gym tees, hoodies and shorts. The problem we care about most is the one every online clothes buyer
            has: will it fit? So every product page shows the flat garment measurements for each size, a plain note on
            how the garment is cut, and a size guide that shows you how to measure yourself.
          </p>
          <p>
            Each piece is printed when you order it, so we do not hold piles of unsold stock. The honest trade-off is
            that your order is made after you place it. We state our delivery and returns terms in plain words on the{' '}
            <Link href="/shipping" className="link-quiet">shipping</Link> and{' '}
            <Link href="/returns" className="link-quiet">returns</Link> pages.
          </p>
          <p>
            We are a new brand, and we would rather say so than invent a history. If something is wrong with your order or
            your size, <Link href="/contact" className="link-quiet">email us</Link>. A person reads it.
          </p>
          <div className="pt-4">
            <Link href="/shop" className="btn btn-plate">Shop the range</Link>
          </div>
        </div>
        <div className="on-dark grid place-items-center bg-[var(--rubber)] p-10 text-[#f4f4f2]" aria-hidden="true">
          <Logo style={{ width: '100%', height: 'auto', maxWidth: 420 }} />
        </div>
      </div>
    </>
  );
}
