import { PageHead } from '@/components/store/PageHead';
import { brand } from '@/content/site';

export const metadata = {
  title: 'Contact',
  description: 'Email Corvo Athletic about an order, a size or a return. We reply within one business day.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Contact"
        intro="Questions about a size, an order or a return? Email us. A person reads every message and replies within one business day."
      />
      <div className="shell py-12 md:py-16">
        <dl className="grid max-w-3xl gap-10 sm:grid-cols-2">
          <div>
            <dt className="stamp text-[var(--steel)]">Email</dt>
            <dd className="mt-2">
              <a href={`mailto:${brand.email}`} className="display text-[clamp(1.5rem,3.6vw,2.2rem)] normal-case underline underline-offset-4 [overflow-wrap:anywhere]">
                {brand.email}
              </a>
              <p className="mt-2 text-[var(--steel)]">Include your order number if you have one, and the size you are looking at.</p>
            </dd>
          </div>
          <div>
            <dt className="stamp text-[var(--steel)]">Instagram</dt>
            <dd className="mt-2">
              <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="display text-[clamp(1.5rem,3.6vw,2.2rem)] normal-case underline underline-offset-4">
                @{brand.instagram}
              </a>
              <p className="mt-2 text-[var(--steel)]">Opens in a new tab.</p>
            </dd>
          </div>
        </dl>
      </div>
    </>
  );
}
