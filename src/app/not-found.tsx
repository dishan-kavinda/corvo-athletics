import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="shell py-24 md:py-32">
      <h1 className="display text-[clamp(3.4rem,10vw,7rem)]">That page is not here.</h1>
      <p className="prose-plain mt-5 text-lg text-[var(--steel)]">The link may be old, or the product may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-plate">Shop the range</Link>
        <Link href="/" className="btn btn-line">Back to home</Link>
      </div>
    </div>
  );
}
