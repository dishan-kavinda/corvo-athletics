import type { ReactNode } from 'react';

export function PageHead({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="border-b border-[var(--chalk-line)]">
      <div className="shell pb-10 pt-12 md:pb-14 md:pt-20">
        <h1 className="display text-[clamp(3rem,8vw,6rem)]">{title}</h1>
        {intro && <div className="prose-plain mt-5 text-lg text-[var(--steel)]">{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="shell py-12 md:py-16"><div className="prose-plain space-y-5 text-[1.0625rem] leading-relaxed">{children}</div></div>;
}
