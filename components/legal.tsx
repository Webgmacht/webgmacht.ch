import type { ReactNode } from "react";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-16 pb-24 md:px-8 md:pt-24">
      <h1 className="text-4xl font-semibold tracking-tighter text-ink md:text-5xl">{title}</h1>
      <div className="mt-10 space-y-8 text-base leading-relaxed text-muted [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_a]:text-brand-strong [&_a]:underline">
        {children}
      </div>
    </article>
  );
}
