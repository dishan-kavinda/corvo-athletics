import { PageHead, Prose } from '@/components/store/PageHead';
import { brand, STORE_OPEN } from '@/content/site';

export const metadata = {
  title: 'Privacy',
  description: 'What personal information Corvo Athletic collects, why, and how to ask about it.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy" intro="What we collect, why, and how to ask about it. We follow New Zealand's Privacy Act 2020." />
      <Prose>
        {!STORE_OPEN && (
          <p className="border-2 border-[var(--flag)] bg-[#fff6d6] px-4 py-3 font-semibold">
            Draft for review. This is replaced with a final policy that names our shop, email and payment providers before launch.
          </p>
        )}
        <h2 className="display text-3xl">What we collect</h2>
        <p>
          When you order we collect your name, delivery address, email address and what you bought, so we can make and
          deliver it and answer your questions. When you join the first-drop list we use your email address to tell you
          when the shop opens.
        </p>
        <h2 className="display text-3xl">Size and measurements</h2>
        <p>
          The size guide and product measurements do not ask for your body measurements. If we later add a tool that
          does, it will say plainly what it keeps, and it will keep nothing without your say-so.
        </p>
        <h2 className="display text-3xl">Who sees it</h2>
        <p>
          Only the services needed to run the shop: our shop platform, our payment provider and our print and delivery
          partners. We do not sell your information.
        </p>
        <h2 className="display text-3xl">Your rights</h2>
        <p>
          You can ask to see, correct or delete the information we hold about you. Email{' '}
          <a href={`mailto:${brand.email}`} className="link-quiet">{brand.email}</a>.
        </p>
      </Prose>
    </>
  );
}
