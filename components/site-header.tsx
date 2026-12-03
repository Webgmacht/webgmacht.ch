"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { ButtonLink } from "./button";
import { contactCta, nav } from "@/lib/site";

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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center px-5 md:h-[72px] md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Brand priority />
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 md:flex">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center justify-end gap-2 md:flex">
          <ThemeToggle />
          <ButtonLink href={contactCta.href} className="px-5 py-2.5">
            {contactCta.label}
          </ButtonLink>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            className="grid size-10 place-items-center rounded-full border border-line-strong bg-tint text-ink"
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 bg-bg px-5 pt-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {[{ href: "/", label: "Home" }, ...nav].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-2xl font-semibold tracking-tight text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink href={contactCta.href} onClick={() => setOpen(false)} className="mt-8 w-full py-4 text-base">
            {contactCta.label}
          </ButtonLink>
        </div>
      )}
    </header>
  );
}
