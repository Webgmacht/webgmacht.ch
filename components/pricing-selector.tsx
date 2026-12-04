"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Lightning } from "@phosphor-icons/react";
import { packages, type PackageId } from "@/lib/site";
import { buttonClass } from "./button";
import { OfferteModal } from "./offerte-modal";

export function PricingSelector({
  defaultPackage,
  autoOpen = false,
}: {
  defaultPackage?: PackageId;
  autoOpen?: boolean;
}) {
  const [active, setActive] = useState<PackageId>(defaultPackage ?? "professional");
  const [open, setOpen] = useState(autoOpen && Boolean(defaultPackage));
  const reduce = useReducedMotion();
  const pkg = packages.find((p) => p.id === active)!;

  return (
    <>
      <div className="glass grid overflow-hidden rounded-[2rem] lg:grid-cols-[0.85fr_1.15fr]">
        <div role="tablist" aria-label="Paket auswählen" className="flex flex-col border-b border-line p-3 lg:border-r lg:border-b-0 lg:p-4">
          {packages.map((p) => {
            const on = p.id === active;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={on}
                aria-controls="paket-detail"
                onClick={() => setActive(p.id)}
                className="relative flex items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left md:px-6 md:py-6"
              >
                {on && (
                  <motion.span
                    layoutId="pkg-active"
                    transition={{ type: "spring", stiffness: 300, damping: 32 }}
                    className="absolute inset-0 rounded-2xl border border-brand/40 bg-brand-soft"
                  />
                )}
                <span className="relative">
                  <span className="flex items-center gap-2.5">
                    <span className={`text-xl font-semibold tracking-tight md:text-2xl ${on ? "text-ink" : "text-ink/60"}`}>
                      {p.name}
                    </span>
                    {p.featured && (
                      <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">Beliebt</span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {p.delivery}, bis {p.pages} Seiten
                  </span>
                </span>
                <span className={`relative text-lg font-semibold tabular-nums ${on ? "text-ink" : "text-muted"}`}>
                  CHF {p.price}
                </span>
              </button>
            );
          })}
        </div>

        <div id="paket-detail" role="tabpanel" className="relative overflow-hidden p-7 md:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-brand/25 blur-[100px]"
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pkg.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <p className="text-sm text-muted">{pkg.audience}</p>
              <p className="mt-4 flex items-baseline gap-3">
                <span className="text-xl font-medium text-muted">CHF</span>
                <span className="text-7xl font-semibold tracking-[-0.05em] text-ink tabular-nums md:text-8xl">
                  {pkg.price}
                </span>
              </p>
              <p className="mt-2 text-sm text-muted">einmalig, Fixpreis inklusive Umsetzung</p>
              <p className="mt-5 max-w-md leading-relaxed text-muted">{pkg.description}</p>

              <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-ink">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check size={11} weight="bold" aria-hidden />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button type="button" onClick={() => setOpen(true)} className={buttonClass("brand", "px-7 py-4")}>
                  {pkg.name} anfragen
                  <ArrowRight size={15} weight="bold" className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
                </button>
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <Lightning size={15} weight="fill" className="text-brand-strong" aria-hidden />
                  Online in {pkg.delivery}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <OfferteModal isOpen={open} onClose={() => setOpen(false)} defaultPackage={active} />
    </>
  );
}
