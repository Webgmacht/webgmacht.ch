import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "brand" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:opacity-85",
  brand: "bg-brand text-white hover:bg-brand-strong",
  ghost: "border border-line-strong bg-tint text-ink hover:border-ink/30 hover:bg-tint-strong",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}
