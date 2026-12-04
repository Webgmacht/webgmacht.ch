import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "brand" | "ghost" | "link";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink text-bg shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_10px_30px_-10px_rgb(80_140_255/0.6)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2),0_16px_40px_-10px_rgb(80_140_255/0.8)]",
  brand:
    "bg-brand text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_30px_-10px_rgb(47_107_255/0.9)] hover:-translate-y-0.5 hover:bg-brand-strong",
  ghost: "glass text-ink hover:-translate-y-0.5 hover:border-brand-strong/50",
  link: "px-2 text-ink hover:text-brand-strong",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}
