import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/site";
import { Faq } from "./faq";

export function FaqSection() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-28 md:px-8 md:py-40 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="pb-2 text-5xl leading-[1] font-semibold tracking-[-0.045em] text-ink md:text-7xl">
          Häufige Fragen.
        </h2>
        <a
          href={`mailto:${site.email}`}
          className="glass group mt-10 flex items-center gap-4 rounded-2xl p-5 transition hover:border-brand-strong/50"
        >
          <span className="grid size-12 place-items-center rounded-xl bg-brand text-white">
            <EnvelopeSimple size={20} weight="bold" aria-hidden />
          </span>
          <span>
            <span className="block font-medium text-ink">Noch eine Frage offen?</span>
            <span className="text-sm text-muted group-hover:text-brand-strong">{site.email}</span>
          </span>
        </a>
      </div>
      <Faq />
    </section>
  );
}
