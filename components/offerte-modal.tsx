"use client";

import { useEffect } from "react";
import { X } from "@phosphor-icons/react";
import { OfferteFormSimple } from "./offerte-form-simple";
import type { PackageId } from "@/lib/site";

interface OfferteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPackage?: PackageId;
}

export function OfferteModal({ isOpen, onClose, defaultPackage }: OfferteModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end bg-[#020410]/60 backdrop-blur-md md:items-center md:justify-center md:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="offerte-title"
        className="animate-modal-in relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-line-strong bg-surface shadow-[0_40px_120px_-30px_rgb(20_70_255/0.5)] md:max-w-2xl md:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(60%_100%_at_50%_0%,rgb(47_107_255/0.3),transparent_70%)]"
        />
        <div className="relative flex items-start justify-between gap-4 px-6 pt-7 md:px-8">
          <div>
            <h2 id="offerte-title" className="pb-1 text-2xl leading-[1.1] font-semibold tracking-tighter text-ink md:text-3xl">
              Offerte anfragen
            </h2>
            <p className="mt-2 text-sm text-muted">Füllen Sie das Formular aus, wir melden uns innert 1 bis 2 Werktagen.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong bg-tint text-muted transition hover:text-ink active:scale-95"
            aria-label="Fenster schliessen"
          >
            <X size={18} weight="bold" />
          </button>
        </div>
        <div className="relative px-6 py-7 md:px-8 md:pb-8">
          <OfferteFormSimple defaultPackage={defaultPackage} onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
}
