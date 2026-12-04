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
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm md:items-center md:justify-center"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative w-full max-h-[90vh] overflow-y-auto rounded-t-2xl bg-surface md:rounded-2xl md:max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-line bg-surface px-5 py-6 md:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-ink md:text-3xl">Offerte anfragen</h2>
              <p className="mt-2 text-sm text-muted">Füllen Sie das Formular aus und wir melden uns schnell.</p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 text-muted hover:text-ink transition rounded-lg hover:bg-tint"
              aria-label="Modal schließen"
            >
              <X size={24} weight="bold" />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="px-5 py-6 md:px-8 md:py-8">
          <OfferteFormSimple defaultPackage={defaultPackage} onSuccess={onClose} />
        </div>
      </div>
    </div>
  );
}
