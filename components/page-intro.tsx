import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { RibbonCanvas } from "./ribbon-canvas";

export function PageIntro({
  badge,
  title,
  accent,
  children,
}: {
  badge: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate -mt-[76px] overflow-hidden border-b border-line md:-mt-20">
      <div className="absolute inset-x-0 top-[55%] bottom-0 -z-10 opacity-80">
        <RibbonCanvas offset={0.02} intensity={0.9} />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-2/3 bg-linear-to-r from-bg/80 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pt-44 pb-40 md:px-8 md:pt-52 md:pb-56">
        <Reveal>
          <p className="flex items-center gap-3 text-sm text-muted">
            <span className="h-px w-10 bg-brand-strong" aria-hidden />
            {badge}
          </p>
          <h1 className="mt-6 max-w-5xl pb-2 text-5xl leading-[0.98] font-semibold tracking-[-0.05em] text-ink md:text-8xl">
            {title}
            {accent && (
              <>
                {" "}
                {accent}
              </>
            )}
          </h1>
          {children && <div className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
