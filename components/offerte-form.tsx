"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle, ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { buttonClass } from "./button";
import { packages, site } from "@/lib/site";
import type { PackageId } from "@/lib/site";

type Step = 1 | 2 | 3;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string; mailto?: string };
type Errors = Partial<Record<"name" | "email" | "firma" | "nachricht" | "paket", string>>;

const EMAIL_REGEX = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

interface FormData {
  paket: PackageId | "";
  name: string;
  email: string;
  firma: string;
  nachricht: string;
}

export function OfferteForm({ defaultPackage, onSuccess }: { defaultPackage?: string; onSuccess?: () => void }) {
  const [step, setStep] = useState<Step>(1);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const [formData, setFormData] = useState<FormData>({
    paket: (defaultPackage as PackageId) || "",
    name: "",
    email: "",
    firma: "",
    nachricht: "",
  });

  const selectedPackage = packages.find((p) => p.id === formData.paket);

  function updateField(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validateStep(currentStep: Step): boolean {
    const newErrors: Errors = {};

    if (currentStep === 1) {
      if (!formData.paket) {
        newErrors.paket = "Bitte wählen Sie ein Paket.";
      }
    }

    if (currentStep === 2) {
      if (!formData.name?.trim()) newErrors.name = "Bitte geben Sie Ihren Namen an.";
      if (!EMAIL_REGEX.test(formData.email ?? "")) newErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
      if ((formData.nachricht ?? "").trim().length < 10)
        newErrors.nachricht = "Bitte beschreiben Sie Ihr Vorhaben in ein paar Worten.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNext() {
    if (validateStep(step)) {
      if (step === 1) setStep(2);
      else if (step === 2) setStep(3);
    }
  }

  function handleBack() {
    if (step > 1) setStep((step - 1) as Step);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validateStep(3)) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          firma: formData.firma,
          paket: formData.paket,
          nachricht: formData.nachricht,
          website: "",
        }),
      });

      if (res.ok) {
        setStatus({ kind: "sent" });
        // Close modal after 2 seconds
        setTimeout(() => onSuccess?.(), 2000);
        return;
      }

      if (res.status === 429) {
        const retryAfter = res.headers.get("Retry-After");
        setStatus({
          kind: "error",
          message: `Zu viele Anfragen. Bitte versuchen Sie es in ${retryAfter || "ein paar Minuten"} erneut.`,
        });
        return;
      }

      const json = await res.json().catch(() => ({}));
      const paketName = packages.find((p) => p.id === formData.paket)?.name;
      const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
        `Offertanfrage${paketName ? ` ${paketName}` : ""}`,
      )}&body=${encodeURIComponent(
        `Paket: ${paketName}\n\n${formData.nachricht}\n\n${formData.name}\n${formData.firma}\n${formData.email}`,
      )}`;
      setStatus({
        kind: "error",
        message: json.error ?? "Die Anfrage konnte nicht gesendet werden.",
        mailto: json.fallback ? mailto : undefined,
      });
    } catch {
      setStatus({ kind: "error", message: "Keine Verbindung. Bitte versuchen Sie es erneut." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-3xl bg-gradient-to-br from-brand/10 via-transparent to-brand-soft/10 p-8 md:p-12 text-center">
        <div className="mb-6 flex justify-center">
          <CheckCircle size={56} weight="duotone" className="text-brand-strong" />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">Vielen Dank!</h2>
        <p className="mt-3 max-w-[50ch] mx-auto text-muted">
          Wir haben Ihre Anfrage für das <strong>{selectedPackage?.name}-Paket</strong> erhalten. Wir melden uns so schnell wie möglich mit einer Offerte bei Ihnen.
        </p>
        <p className="mt-6 text-sm text-muted">
          Falls Sie nicht innerhalb von 2 Werktagen von uns hören, schreiben Sie uns an{" "}
          <a href={`mailto:${site.email}`} className="text-brand-strong hover:underline font-medium">
            {site.email}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Step Indicator */}
      <div className="flex gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                s === step
                  ? "bg-brand text-white"
                  : s < step
                    ? "bg-brand-strong text-white"
                    : "bg-line text-muted"
              }`}
            >
              {s < step ? "✓" : s}
            </div>
            {s < 3 && (
              <div
                className={`flex-1 h-1 rounded-full transition-all ${
                  s < step ? "bg-brand-strong" : "bg-line"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Package Selection */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in duration-300 w-full">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-ink mb-2">Welches Paket passt zu Ihnen?</h2>
            <p className="text-muted">Wählen Sie das Paket, das Ihren Anforderungen entspricht.</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => updateField("paket", pkg.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  formData.paket === pkg.id
                    ? "border-brand bg-brand/10 ring-2 ring-brand/50"
                    : "border-line hover:border-brand/50 bg-transparent hover:bg-brand/5"
                }`}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-ink">{pkg.name}</h3>
                  <p className="text-2xl font-bold text-brand-strong mt-1">CHF {pkg.price}</p>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted">Lieferzeit</p>
                    <p className="font-medium text-ink">{pkg.delivery}</p>
                  </div>
                  <div>
                    <p className="text-muted">Seiten</p>
                    <p className="font-medium text-ink">Bis zu {pkg.pages} Inhaltsseiten</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 pt-4 border-t border-line/50">
                  {pkg.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="text-xs text-muted flex items-start gap-2">
                      <span className="text-brand-strong mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                  {pkg.features.length > 3 && (
                    <li className="text-xs text-muted italic pt-1">+{pkg.features.length - 3} weitere Features</li>
                  )}
                </ul>
              </button>
            ))}
          </div>

          {errors.paket && (
            <div className="flex gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
              <WarningCircle size={18} weight="bold" className="shrink-0 mt-0.5" />
              <p>{errors.paket}</p>
            </div>
          )}
        </div>
      )}

      {/* Step 2: Personal Information */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div>
            <h2 className="text-2xl font-semibold text-ink mb-2">Ihre Informationen</h2>
            <p className="text-muted">Damit wir Sie erreichen und die beste Lösung für Sie finden.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-ink block mb-2">
                Name *
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Ihr vollständiger Name"
                className={`w-full rounded-xl border px-4 py-3 text-base transition ${
                  errors.name
                    ? "border-red-400 bg-red-500/5"
                    : "border-line bg-tint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/25"
                }`}
              />
              {errors.name && <p className="text-sm text-red-300 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-ink block mb-2">
                E-Mail *
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="ihr@email.com"
                className={`w-full rounded-xl border px-4 py-3 text-base transition ${
                  errors.email
                    ? "border-red-400 bg-red-500/5"
                    : "border-line bg-tint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/25"
                }`}
              />
              {errors.email && <p className="text-sm text-red-300 mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="firma" className="text-sm font-medium text-ink block mb-2">
              Firma / Unternehmensname
            </label>
            <input
              id="firma"
              type="text"
              value={formData.firma}
              onChange={(e) => updateField("firma", e.target.value)}
              placeholder="Ihr Unternehmensname (optional)"
              className="w-full rounded-xl border border-line bg-tint px-4 py-3 text-base focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/25 transition"
            />
          </div>

          <div>
            <label htmlFor="nachricht" className="text-sm font-medium text-ink block mb-2">
              Ihr Vorhaben *
            </label>
            <textarea
              id="nachricht"
              value={formData.nachricht}
              onChange={(e) => updateField("nachricht", e.target.value)}
              placeholder="Beschreiben Sie kurz, was Sie mit der Website erreichen möchten, welche Branche, gewünschte Seiten, etc."
              rows={4}
              className={`w-full rounded-xl border px-4 py-3 text-base resize-y transition ${
                errors.nachricht
                  ? "border-red-400 bg-red-500/5"
                  : "border-line bg-tint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/25"
              }`}
            />
            {errors.nachricht && <p className="text-sm text-red-300 mt-1">{errors.nachricht}</p>}
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div>
            <h2 className="text-2xl font-semibold text-ink mb-2">Bestätigung</h2>
            <p className="text-muted">Überprüfen Sie Ihre Angaben, bevor wir sie absenden.</p>
          </div>

          <div className="glass rounded-2xl p-6 md:p-8 space-y-6">
            {/* Package Summary */}
            {selectedPackage && (
              <div className="pb-6 border-b border-line">
                <p className="text-sm font-medium text-muted mb-3">Ausgewähltes Paket</p>
                <div className="bg-brand/5 rounded-xl p-4 border border-brand/20">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-semibold text-ink">{selectedPackage.name}</h3>
                    <p className="text-2xl font-bold text-brand-strong">CHF {selectedPackage.price}</p>
                  </div>
                  <p className="text-sm text-muted mt-1">{selectedPackage.audience}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted">Lieferzeit</p>
                      <p className="font-semibold text-ink">{selectedPackage.delivery}</p>
                    </div>
                    <div>
                      <p className="text-muted">Seiten</p>
                      <p className="font-semibold text-ink">Bis zu {selectedPackage.pages}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Info */}
            <div className="pb-6 border-b border-line">
              <p className="text-sm font-medium text-muted mb-3">Ihre Angaben</p>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">Name</span>
                  <span className="font-medium text-ink">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">E-Mail</span>
                  <span className="font-medium text-ink">{formData.email}</span>
                </div>
                {formData.firma && (
                  <div className="flex justify-between">
                    <span className="text-muted">Firma</span>
                    <span className="font-medium text-ink">{formData.firma}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <p className="text-sm font-medium text-muted mb-3">Vorhaben</p>
              <p className="text-ink leading-relaxed bg-tint rounded-lg p-4">{formData.nachricht}</p>
            </div>
          </div>

          {status.kind === "error" && (
            <div className="flex gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
              <WarningCircle size={18} weight="bold" className="shrink-0 mt-0.5" />
              <p>
                {status.message}{" "}
                {status.mailto && (
                  <a href={status.mailto} className="font-semibold underline underline-offset-2">
                    Anfrage stattdessen per E-Mail senden
                  </a>
                )}
              </p>
            </div>
          )}

          <p className="text-xs text-muted">
            Mit dem Absenden akzeptieren Sie unsere <a href="/datenschutz" className="text-brand-strong hover:underline">Datenschutzbestimmungen</a>.
          </p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between gap-4 pt-4">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 1 || status.kind === "sending"}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition ${
            step === 1 || status.kind === "sending"
              ? "text-muted cursor-not-allowed"
              : "text-ink hover:bg-tint border border-line"
          }`}
        >
          <ArrowLeft size={16} weight="bold" />
          Zurück
        </button>

        {step < 3 ? (
          <button
            type="button"
            onClick={handleNext}
            className={buttonClass("primary", "flex items-center gap-2 px-6 py-3")}
          >
            Weiter
            <ArrowRight size={16} weight="bold" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={status.kind === "sending"}
            className={buttonClass("primary", "flex items-center gap-2 px-7 py-3 disabled:opacity-60")}
          >
            {status.kind === "sending" ? "Wird gesendet..." : "Anfrage absenden"}
            <PaperPlaneTilt size={16} weight="bold" />
          </button>
        )}
      </div>
    </form>
  );
}
