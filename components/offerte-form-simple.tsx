"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import { buttonClass } from "./button";
import { packages, site } from "@/lib/site";
import type { PackageId } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string; mailto?: string };
type Errors = Partial<Record<"name" | "email" | "nachricht" | "paket", string>>;

const EMAIL_REGEX = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

interface FormData {
  paket: PackageId | "";
  name: string;
  email: string;
  nachricht: string;
}

export function OfferteFormSimple({ defaultPackage, onSuccess }: { defaultPackage?: string; onSuccess?: () => void }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const [formData, setFormData] = useState<FormData>({
    paket: (defaultPackage as PackageId) || "",
    name: "",
    email: "",
    nachricht: "",
  });

  const selectedPackage = packages.find((p) => p.id === formData.paket);

  function updateField(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const newErrors: Errors = {};

    if (!formData.paket) newErrors.paket = "Bitte wählen Sie ein Paket.";
    if (!formData.name?.trim()) newErrors.name = "Bitte geben Sie Ihren Namen an.";
    if (!EMAIL_REGEX.test(formData.email ?? "")) newErrors.email = "Gültige E-Mail erforderlich.";
    if ((formData.nachricht ?? "").trim().length < 10) newErrors.nachricht = "Min. 10 Zeichen.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validate()) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          firma: "",
          paket: formData.paket,
          nachricht: formData.nachricht,
          website: "",
        }),
      });

      if (res.ok) {
        setStatus({ kind: "sent" });
        setTimeout(() => onSuccess?.(), 2000);
        return;
      }

      if (res.status === 429) {
        const retryAfter = res.headers.get("Retry-After");
        setStatus({
          kind: "error",
          message: `Zu viele Anfragen. Bitte in ${retryAfter || "1-2"} Minuten erneut versuchen.`,
        });
        return;
      }

      const json = await res.json().catch(() => ({}));
      const paketName = packages.find((p) => p.id === formData.paket)?.name;
      const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
        `Offertanfrage${paketName ? ` ${paketName}` : ""}`,
      )}&body=${encodeURIComponent(
        `Paket: ${paketName}\n\n${formData.nachricht}\n\n${formData.name}\n${formData.email}`,
      )}`;
      setStatus({
        kind: "error",
        message: json.error ?? "Anfrage konnte nicht gesendet werden.",
        mailto: json.fallback ? mailto : undefined,
      });
    } catch {
      setStatus({ kind: "error", message: "Verbindungsfehler. Bitte erneut versuchen." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-3xl border border-brand/30 bg-brand-soft p-8 text-center md:p-12 animate-pop">
        <div className="mb-6 flex justify-center animate-slide-up">
          <CheckCircle size={56} weight="duotone" className="text-brand-strong" />
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink animate-slide-up" style={{ animationDelay: "100ms" }}>
          Vielen Dank!
        </h2>
        <p className="mt-3 max-w-[50ch] mx-auto text-muted animate-slide-up" style={{ animationDelay: "200ms" }}>
          Wir haben Ihre Anfrage für das <strong>{selectedPackage?.name}-Paket</strong> erhalten und melden uns innert 1-2 Werktagen.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Package Selection */}
      <div className="animate-slide-up" style={{ animationDelay: "50ms" }}>
        <label className="text-sm font-medium text-ink block mb-3">Paket wählen *</label>
        <div className="grid grid-cols-1 gap-3">
          {packages.map((pkg, idx) => (
            <button
              key={pkg.id}
              type="button"
              onClick={() => updateField("paket", pkg.id)}
              style={{ animationDelay: `${100 + idx * 50}ms` }}
              aria-pressed={formData.paket === pkg.id}
              className={`animate-slide-up rounded-xl border p-4 text-left transition ${
                formData.paket === pkg.id
                  ? "border-brand bg-brand-soft shadow-[0_0_0_3px_rgb(47_107_255/0.15)]"
                  : "border-line bg-tint hover:border-brand-strong/50"
              }`}
            >
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-ink">{pkg.name}</h3>
                <p className="text-brand-strong font-bold">CHF {pkg.price}</p>
              </div>
              <p className="text-xs text-muted mt-1">{pkg.delivery}, bis zu {pkg.pages} Seiten</p>
            </button>
          ))}
        </div>
        {errors.paket && <p className="text-sm text-red-300 light:text-red-700 mt-2">{errors.paket}</p>}
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink block mb-2">
            Name *
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Ihr Name"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-ink placeholder:text-muted transition ${
              errors.name
                ? "border-red-400 bg-red-500/5"
                : "border-line-strong bg-tint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/20"
            }`}
          />
          {errors.name && <p className="text-xs text-red-300 light:text-red-700 mt-1">{errors.name}</p>}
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
            placeholder="ihre@email.com"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-ink placeholder:text-muted transition ${
              errors.email
                ? "border-red-400 bg-red-500/5"
                : "border-line-strong bg-tint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/20"
            }`}
          />
          {errors.email && <p className="text-xs text-red-300 light:text-red-700 mt-1">{errors.email}</p>}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="nachricht" className="text-sm font-medium text-ink block mb-2">
          Kurze Beschreibung *
        </label>
        <textarea
          id="nachricht"
          value={formData.nachricht}
          onChange={(e) => updateField("nachricht", e.target.value)}
          placeholder="Was möchten Sie mit der Website erreichen?"
          rows={3}
          className={`w-full rounded-xl border px-4 py-3 text-sm text-ink placeholder:text-muted resize-y transition ${
            errors.nachricht
              ? "border-red-400 bg-red-500/5"
              : "border-line-strong bg-tint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/20"
          }`}
        />
        {errors.nachricht && <p className="text-xs text-red-300 light:text-red-700 mt-1">{errors.nachricht}</p>}
      </div>

      {/* Error */}
      {status.kind === "error" && (
        <div className="flex gap-2 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-xs text-red-200 light:text-red-800">
          <WarningCircle size={16} weight="bold" className="shrink-0 mt-0.5" />
          <div>
            {status.message}
            {status.mailto && (
              <a href={status.mailto} className="block font-semibold underline mt-1">
                Per E-Mail senden
              </a>
            )}
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className={buttonClass("brand", "w-full py-3.5 disabled:opacity-60")}
      >
        {status.kind === "sending" ? "Wird gesendet..." : "Anfrage absenden"}
        <PaperPlaneTilt size={16} weight="bold" />
      </button>

      <p className="text-xs text-muted text-center">
        Mit dem Absenden akzeptieren Sie unsere <a href="/datenschutz" className="text-brand-strong hover:underline">Datenschutzbestimmungen</a>.
      </p>
    </form>
  );
}
