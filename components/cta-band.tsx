import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { contactCta } from "@/lib/site";
import { ButtonLink } from "./button";
import { RibbonCanvas } from "./ribbon-canvas";

export function CtaBand({
  title = "Bereit für Ihre neue",
  accent = "Website?",
  text = "Erzählen Sie uns kurz von Ihrem Vorhaben. Sie erhalten eine unverbindliche Offerte zum Fixpreis.",
}: {
  title?: string;
  accent?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <div className="absolute inset-x-0 top-[48%] bottom-0 -z-10">
        <RibbonCanvas intensity={1.2} offset={0.02} />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-bg to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pt-32 pb-72 text-center md:px-8 md:pt-44 md:pb-96">
        <h2 className="mx-auto max-w-5xl pb-3 text-5xl leading-[0.98] font-semibold tracking-[-0.05em] text-ink md:text-8xl">
          {title} <span className="accent text-brand-strong">{accent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted">{text}</p>
        <ButtonLink href={contactCta.href} className="mt-10 px-8 py-4 text-base">
          {contactCta.label}
          <ArrowRight size={16} weight="bold" className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
        </ButtonLink>
      </div>
    </section>
  );
}
