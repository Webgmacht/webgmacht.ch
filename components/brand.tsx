import Image from "next/image";
import Link from "next/link";

export function Brand({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="webgmacht.ch Startseite" className={`flex min-w-0 items-center gap-2 sm:gap-2.5 ${className}`}>
      <Image src="/logo.png" alt="" width={689} height={370} priority={priority} sizes="48px" className="h-6 w-auto" />
      <span className="truncate text-base font-semibold sm:text-[1.15rem] tracking-tight text-ink">
        webgmacht<span className="text-brand">.</span>ch
      </span>
    </Link>
  );
}
