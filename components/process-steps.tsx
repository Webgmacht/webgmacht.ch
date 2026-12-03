import { steps } from "@/lib/site";
import { Reveal } from "./reveal";

export function ProcessSteps() {
  return (
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 0.08} className="glass rounded-3xl p-6">
          <span className="grid size-10 place-items-center rounded-xl bg-brand text-sm font-semibold text-white tabular-nums">
            {i + 1}
          </span>
          <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
