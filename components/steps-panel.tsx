import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { contactCta, steps } from "@/lib/site";
import { ButtonLink } from "./button";
import { Reveal } from "./reveal";

export function StepsPanel() {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl panel-gradient border border-line p-6 md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-3xl"
        />
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
              In vier Schritten online.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted md:text-lg">
              Sie liefern die Inhalte, wir erledigen den Rest. Ohne Fachchinesisch und ohne lange Wartezeiten.
            </p>
            <ButtonLink href={contactCta.href} className="mt-8">
              {contactCta.label}
              <ArrowRight size={16} weight="bold" aria-hidden />
            </ButtonLink>
          </div>
          <ol className="glass space-y-2 rounded-3xl p-3 md:p-4">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-2xl border border-line bg-tint p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand text-sm font-semibold text-white tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-ink">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}
