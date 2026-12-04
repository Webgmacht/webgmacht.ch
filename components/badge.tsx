import type { ReactNode } from "react";

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span aria-hidden className="flex items-center">
        <span className="h-px w-8 bg-linear-to-r from-transparent to-brand-strong/50 sm:w-16" />
        <span className="size-1 rounded-full bg-brand-strong" />
      </span>
      <span className="glass rounded-full px-3.5 py-1 text-xs font-medium text-ink/90">{children}</span>
      <span aria-hidden className="flex items-center">
        <span className="size-1 rounded-full bg-brand-strong" />
        <span className="h-px w-8 bg-linear-to-l from-transparent to-brand-strong/50 sm:w-16" />
      </span>
    </div>
  );
}
