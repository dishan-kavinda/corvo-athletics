import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/store/CartProvider';
import { CartDrawer } from '@/components/store/CartDrawer';
import { SiteHeader } from '@/components/store/SiteHeader';
import { SiteFooter } from '@/components/store/SiteFooter';
import { brand } from '@/content/site';

const barlow = Barlow({
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  subsets: ['latin'],
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  weight: ['500', '600', '700'],
  variable: '--font-barlow-condensed',
  subsets: ['latin'],
  display: 'swap',
});

const description =
  'Gym tees, hoodies and shorts designed in New Zealand. Flat garment measurements on every size, 30-day returns.';

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: 'Corvo Athletic | Gym tees, hoodies and shorts from New Zealand',
    template: '%s | Corvo Athletic',
  },
  description,
  applicationName: brand.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    url: brand.siteUrl,
    siteName: brand.name,
    title: 'Corvo Athletic | Gym tees, hoodies and shorts from New Zealand',
    description,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#0c0c0d',
  width: 'device-width',
  initialScale: 1,
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brand.name,
  url: brand.siteUrl,
  email: brand.email,
  areaServed: 'NZ',
  sameAs: [brand.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NZ" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CartProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
