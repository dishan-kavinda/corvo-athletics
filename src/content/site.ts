/**
 * Single source of truth for brand facts and policies.
 * Everything a customer might read as a promise lives here, once.
 *
 * `confirmed: false` means the owner has not yet signed the value off.
 * While STORE_OPEN is false the site shows a preview notice and flags
 * unconfirmed policy lines.
 */

export const STORE_OPEN = false;

export const brand = {
  name: 'Corvo Athletic',
  short: 'Corvo',
  origin: 'New Zealand',
  email: 'support@corvoathletic.com',
  instagram: 'corvoathletic',
  instagramUrl: 'https://instagram.com/corvoathletic',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.corvoathletic.com',
} as const;

export const policy = {
  freeShippingOver: { value: 100, confirmed: false },
  returnsDays: { value: 30, confirmed: false },
  // Print-on-demand: the owner has not confirmed a dispatch promise.
  dispatch: { value: 'To be confirmed with our print partner before launch', confirmed: false },
  nzDelivery: { value: '2–5 business days after dispatch', confirmed: false },
  currency: 'NZD',
  gstNote: 'Prices include GST.',
} as const;

export const nav = [
  { label: 'Shop', href: '/shop' },
  { label: 'Size guide', href: '/size-guide' },
  { label: 'About', href: '/about' },
] as const;

export const footerNav = {
  Shop: [
    { label: 'All products', href: '/shop' },
    { label: 'Tees', href: '/shop?type=tee' },
    { label: 'Hoodies', href: '/shop?type=hoodie' },
    { label: 'Shorts', href: '/shop?type=shorts' },
  ],
  Help: [
    { label: 'Size guide', href: '/size-guide' },
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Contact', href: '/contact' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Account', href: '/account' },
  ],
} as const;

export function money(n: number) {
  return new Intl.NumberFormat('en-NZ', {
    style: 'currency',
    currency: 'NZD',
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n);
}
