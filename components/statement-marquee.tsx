import Image from "next/image";

const words = ["Websites made easy", "Fixpreis", "In 48 Stunden online", "Aus der Schweiz", "Mobiloptimiert"];

export function StatementMarquee() {
  const row = (hidden: boolean) =>
    words.map((w, i) => (
      <li key={`${hidden}-${w}`} aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
        <span
          className={
            i % 2 === 0
              ? "text-ink"
              : "text-transparent [-webkit-text-stroke:1.5px_var(--brand-strong)]"
          }
        >
          {w}
        </span>
        <Image src="/logo.png" alt="" width={689} height={370} sizes="64px" className="h-7 w-auto opacity-80 md:h-10" />
      </li>
    ));

  return (
    <section aria-label="Unsere Versprechen" className="relative overflow-hidden border-y border-line py-8 md:py-12">
      <ul className="animate-marquee flex w-max items-center text-5xl font-semibold tracking-[-0.04em] whitespace-nowrap md:text-8xl">
        {row(false)}
        {row(true)}
      </ul>
    </section>
  );
}
