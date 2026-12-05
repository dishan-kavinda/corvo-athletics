import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { FirstDropForm } from './FirstDropForm';
import { brand, footerNav, policy, money } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="on-dark bg-[var(--rubber)] text-[#f2f2f0]">
      <div className="shell py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo height={56} style={{ color: '#f4f4f2' }} />
            <p className="display mt-6 max-w-[14ch] text-[2.4rem]">First drop list.</p>
            <p className="mt-3 max-w-[40ch] text-[var(--steel-light)]">
              Be the first to know when the shop opens. One email, no spam.
            </p>
            <div className="mt-5 max-w-[460px]">
              <FirstDropForm dark />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(footerNav).map(([group, links]) => (
              <div key={group}>
                <h2 className="stamp text-[var(--steel-light)]">{group}</h2>
                <ul className="mt-3">
                  {links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="flex min-h-[44px] items-center hover:text-[var(--plate-bright)] hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <hr className="gauge mt-14 border-0" />
        <div className="mt-6 flex flex-col gap-3 text-[var(--steel-light)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. Designed in {brand.origin}. Prices in NZD, GST included.
          </p>
          <p>
            Free NZ shipping over {money(policy.freeShippingOver.value)} ·{' '}
            <a className="link-quiet inline-flex min-h-11 items-center" href={`mailto:${brand.email}`}>{brand.email}</a>
            {' · '}
            <a className="link-quiet inline-flex min-h-11 items-center" href={brand.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
