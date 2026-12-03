import type { ReactNode } from "react";
import { Badge } from "./badge";
import { Reveal } from "./reveal";

export function PageIntro({ badge, title, children }: { badge: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-5 pt-16 pb-14 text-center md:px-8 md:pt-24 md:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[48rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-3xl"
      />
      <Reveal className="relative mx-auto max-w-3xl">
        <Badge>{badge}</Badge>
        <h1 className="mt-7 text-4xl font-semibold leading-[1.05] tracking-tighter text-ink md:text-6xl">{title}</h1>
        {children && <div className="mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">{children}</div>}
      </Reveal>
    </section>
  );
}
