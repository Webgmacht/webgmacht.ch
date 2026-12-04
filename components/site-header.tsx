"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { ButtonLink } from "./button";
import { contactCta, nav } from "@/lib/site";

const links = [{ href: "/", label: "Home" }, ...nav];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:pt-4">
      <div className="glass-nav mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full pr-2 pl-4 sm:pl-5 md:h-16 md:pl-6">
        <Brand priority />
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-0.5 md:flex">
          {links.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active ? "bg-tint-strong text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <ButtonLink href={contactCta.href} variant="brand" className="hidden px-5 py-2.5 md:inline-flex">
            {contactCta.label}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            className="grid size-10 place-items-center rounded-full border border-line-strong bg-tint text-ink md:hidden"
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="glass animate-fade-in fixed inset-x-3 top-20 bottom-3 rounded-3xl p-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {links.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 50}ms` }}
                className="animate-slide-up flex items-center justify-between border-b border-line py-4 text-2xl font-semibold tracking-tight text-ink"
              >
                {item.label}
                <ArrowRight size={18} className="text-muted" aria-hidden />
              </Link>
            ))}
          </nav>
          <ButtonLink href={contactCta.href} variant="brand" onClick={() => setOpen(false)} className="mt-8 w-full py-4 text-base">
            {contactCta.label}
          </ButtonLink>
        </div>
      )}
    </header>
  );
}
