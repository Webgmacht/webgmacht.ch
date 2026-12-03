"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { THEME_KEY } from "@/lib/theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  // Both icons are rendered and swapped via CSS so server and client markup match.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Hell- oder Dunkelmodus umschalten"
      title="Hell- oder Dunkelmodus"
      className={`grid size-10 place-items-center rounded-full border border-line-strong bg-tint text-ink transition hover:bg-tint-strong active:scale-95 ${className}`}
    >
      <Sun size={18} weight="bold" aria-hidden className="hidden light:block" />
      <Moon size={18} weight="bold" aria-hidden className="block light:hidden" />
    </button>
  );
}
