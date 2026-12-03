export function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span aria-hidden className="flex items-center">
        <span className="h-px w-10 bg-linear-to-r from-transparent to-ink/30 sm:w-20" />
        <span className="size-1.5 rounded-full bg-ink/50" />
      </span>
      <span className="rounded-full border border-line-strong bg-tint px-4 py-1.5 text-xs font-medium text-ink/90">
        {children}
      </span>
      <span aria-hidden className="flex items-center">
        <span className="size-1.5 rounded-full bg-ink/50" />
        <span className="h-px w-10 bg-linear-to-l from-transparent to-ink/30 sm:w-20" />
      </span>
    </div>
  );
}
