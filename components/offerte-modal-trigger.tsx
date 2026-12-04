"use client";

import { useState } from "react";
import { OfferteModal } from "./offerte-modal";
import { packages } from "@/lib/site";
import type { PackageId } from "@/lib/site";

interface OfferteModalTriggerProps {
  defaultPackage?: PackageId;
}

export function OfferteModalTrigger({ defaultPackage }: OfferteModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageId | undefined>(defaultPackage);

  const handlePackageClick = (packageId: PackageId) => {
    setSelectedPackage(packageId);
    setIsOpen(true);
  };

  return (
    <>
      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map((pkg, idx) => (
          <button
            key={pkg.id}
            onClick={() => handlePackageClick(pkg.id)}
            style={{ animationDelay: `${idx * 50}ms` }}
            className="group w-full text-left rounded-2xl border border-line bg-tint p-6 md:p-8 transition hover:border-brand hover:bg-surface hover:shadow-lg active:scale-95 animate-slide-up"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-ink group-hover:text-brand transition">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-2xl md:text-3xl font-bold text-brand-strong">CHF {pkg.price.toLocaleString()}</p>
              </div>
            </div>

            {/* Meta Info */}
            <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-line">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted font-semibold">Lieferzeit</p>
                <p className="mt-1 text-sm font-medium text-ink">{pkg.delivery}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted font-semibold">Seiten</p>
                <p className="mt-1 text-sm font-medium text-ink">{pkg.pages}</p>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-6">
              {pkg.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <span className="text-brand-strong text-lg flex-shrink-0 mt-0.5">✓</span>
                  <span className="text-sm text-ink">{feature}</span>
                </li>
              ))}
              {pkg.features.length > 3 && (
                <li className="text-xs text-muted font-medium">+{pkg.features.length - 3} weitere Features</li>
              )}
            </ul>

            {/* CTA Button */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-brand group-hover:text-brand-strong transition">
                Jetzt anfragen
              </span>
              <span className="text-lg group-hover:translate-x-1 transition">→</span>
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      <OfferteModal isOpen={isOpen} onClose={() => setIsOpen(false)} defaultPackage={selectedPackage} />
    </>
  );
}
