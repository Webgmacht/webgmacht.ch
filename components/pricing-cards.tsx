"use client";

import { Check, Lightning } from "@phosphor-icons/react";
import { useState } from "react";
import { packages } from "@/lib/site";
import { buttonClass } from "./button";
import { Reveal } from "./reveal";
import { OfferteModal } from "./offerte-modal";
import type { PackageId } from "@/lib/site";

export function PricingCards() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageId | undefined>();

  const handlePackageClick = (packageId: PackageId) => {
    setSelectedPackage(packageId);
    setIsOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
        {packages.map((pkg, i) => {
          const featured = pkg.featured;
          return (
            <Reveal key={pkg.id} delay={i * 0.08}>
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-7 md:p-8 ${
                  featured ? "glass-strong" : "glass"
                }`}
              >
                {featured && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(70%_100%_at_50%_0%,rgb(47_123_255/0.35),transparent_70%)]"
                  />
                )}
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{pkg.name}</h3>
                    <p className="mt-1 text-sm text-muted">{pkg.audience}</p>
                  </div>
                  {featured && (
                    <span className="shrink-0 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                      Beliebt
                    </span>
                  )}
                </div>
                <p className="relative mt-8 flex items-baseline gap-2">
                  <span className="text-sm font-medium text-muted">CHF</span>
                  <span className="text-5xl font-semibold tabular-nums tracking-tighter text-ink">{pkg.price}</span>
                </p>
                <p className="relative mt-1 text-xs text-muted">einmalig, Fixpreis</p>
                <p className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand/40 bg-brand-soft px-3 py-1.5 text-xs font-medium text-ink">
                  <Lightning size={14} weight="fill" className="text-brand-strong" aria-hidden />
                  Online in {pkg.delivery}
                </p>
                <ul className="relative mt-7 space-y-3 border-t border-line pt-7 text-sm text-muted">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-brand-strong" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto pt-8">
                  <button
                    onClick={() => handlePackageClick(pkg.id)}
                    className={`w-full ${buttonClass(featured ? "primary" : "ghost")}`}
                  >
                    Paket wählen
                  </button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Modal */}
      <OfferteModal isOpen={isOpen} onClose={() => setIsOpen(false)} defaultPackage={selectedPackage} />
    </>
  );
}
