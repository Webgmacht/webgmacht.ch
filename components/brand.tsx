import Image from "next/image";
import Link from "next/link";

export function Brand({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="webgmacht.ch Startseite" className={`flex items-center gap-2.5 ${className}`}>
      <Image src="/logo.png" alt="" width={689} height={370} priority={priority} sizes="48px" className="h-6 w-auto" />
      <span className="text-[1.15rem] font-semibold tracking-tight text-ink">
        webgmacht<span className="text-brand">.</span>ch
      </span>
    </Link>
  );
}
