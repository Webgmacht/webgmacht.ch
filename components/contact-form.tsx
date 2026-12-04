"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import { buttonClass } from "./button";
import { packages, site } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string; mailto?: string };
type Errors = Partial<Record<"name" | "email" | "nachricht", string>>;

const field =
  "w-full rounded-xl border border-line bg-tint px-4 py-3 text-base text-ink placeholder:text-muted transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/25 aria-[invalid=true]:border-red-400 [&>option]:bg-surface";

// RFC 5322 simplified email regex - excludes HTML/Script special characters
const EMAIL_REGEX = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function ContactForm({ defaultPackage }: { defaultPackage?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Bitte geben Sie Ihren Namen an.";
    if (!EMAIL_REGEX.test(data.email ?? "")) next.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    if ((data.nachricht ?? "").trim().length < 10) next.nachricht = "Bitte beschreiben Sie Ihr Vorhaben in ein paar Worten.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (res.ok) {
        setStatus({ kind: "sent" });
        return;
      }

      // Handle rate limiting
      if (res.status === 429) {
        const retryAfter = res.headers.get("Retry-After");
        setStatus({
          kind: "error",
          message: `Zu viele Anfragen. Bitte versuchen Sie es in ${retryAfter || "ein paar Minuten"} erneut.`,
        });
        return;
      }

      const json = await res.json().catch(() => ({}));
      const paket = packages.find((p) => p.id === data.paket)?.name;
      const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
        `Offertanfrage${paket ? ` ${paket}` : ""}`,
      )}&body=${encodeURIComponent(`${data.nachricht}\n\n${data.name}\n${data.firma ?? ""}\n${data.email}`)}`;
      setStatus({
        kind: "error",
        message: json.error ?? "Die Nachricht konnte nicht gesendet werden.",
        mailto: json.fallback ? mailto : undefined,
      });
    } catch {
      setStatus({ kind: "error", message: "Keine Verbindung. Bitte versuchen Sie es erneut." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="glass rounded-3xl p-8 md:p-10">
        <CheckCircle size={40} weight="duotone" className="text-brand-strong" aria-hidden />
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">Vielen Dank für Ihre Anfrage.</h2>
        <p className="mt-2 max-w-[50ch] text-muted">Wir melden uns so schnell wie möglich mit einer Offerte bei Ihnen.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 md:p-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Name *
          </label>
          <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-error" />
          {errors.name && <p id="name-error" className="text-sm text-red-300 light:text-red-700">{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="firma" className="text-sm font-medium text-ink">
            Firma
          </label>
          <input id="firma" name="firma" autoComplete="organization" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-ink">
            E-Mail *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            aria-invalid={!!errors.email}
            aria-describedby="email-error"
          />
          {errors.email && <p id="email-error" className="text-sm text-red-300 light:text-red-700">{errors.email}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="paket" className="text-sm font-medium text-ink">
            Paket
          </label>
          <select id="paket" name="paket" defaultValue={defaultPackage ?? ""} className={field}>
            <option value="">Noch unsicher</option>
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} (CHF {p.price})
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="nachricht" className="text-sm font-medium text-ink">
            Ihr Vorhaben *
          </label>
          <textarea
            id="nachricht"
            name="nachricht"
            rows={5}
            className={`${field} resize-y`}
            aria-invalid={!!errors.nachricht}
            aria-describedby="nachricht-hint nachricht-error"
          />
          <p id="nachricht-hint" className="text-sm text-muted">
            Zum Beispiel Branche, gewünschte Seiten und ob es bereits eine Website gibt.
          </p>
          {errors.nachricht && (
            <p id="nachricht-error" className="text-sm text-red-300 light:text-red-700">{errors.nachricht}</p>
          )}
        </div>
        <div aria-hidden className="hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status.kind === "error" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200 light:text-red-800">
          <WarningCircle size={20} weight="bold" className="shrink-0" aria-hidden />
          <p>
            {status.message}{" "}
            {status.mailto && (
              <a href={status.mailto} className="font-semibold underline underline-offset-4">
                Anfrage stattdessen per E-Mail senden
              </a>
            )}
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">Unverbindlich und kostenlos. * Pflichtfelder</p>
        <button type="submit" disabled={status.kind === "sending"} className={buttonClass("primary", "px-7 py-3.5 disabled:opacity-60")}>
          {status.kind === "sending" ? "Wird gesendet..." : "Anfrage senden"}
          <PaperPlaneTilt size={16} weight="bold" aria-hidden />
        </button>
      </div>
    </form>
  );
}
