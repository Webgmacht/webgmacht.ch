"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";

const features = [
  {
    title: "Design, das zu Ihnen passt",
    text: "Keine Baukasten-Optik. Wir gestalten jede Website passend zu Ihrem Unternehmen und Ihrer Kundschaft.",
    image: "/images/keyboard.webp",
  },
  {
    title: "In 48 Stunden online",
    text: "Starter und Professional liefern wir innerhalb von 48 Stunden, Premium innerhalb einer Woche.",
    image: "/images/laptop-glow.webp",
  },
  {
    title: "Auf jedem Gerät",
    text: "Mobiloptimiert und getestet auf Smartphone, Tablet und Desktop. Schnelle Ladezeiten inklusive.",
    image: "/images/phone.webp",
  },
  {
    title: "Bei Google gefunden",
    text: "Saubere Technik und SEO-Grundoptimierung, damit Ihre Kundschaft Sie auch findet.",
    image: "/images/desk.webp",
  },
  {
    title: "Persönlich aus der Schweiz",
    text: "Ein fester Ansprechpartner von der ersten Idee bis zum Livegang. Direkt und auf Augenhöhe.",
    image: "/images/building.webp",
  },
];

export function FeatureList() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-28 md:px-8 md:py-40 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="pb-2 text-5xl leading-[1] font-semibold tracking-[-0.045em] text-ink md:text-7xl">
          Alles, was Ihre Website braucht.
        </h2>
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
          Ein Paket, ein Fixpreis und ein fester Ansprechpartner für Ihr ganzes Projekt.
        </p>
        <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl border border-line lg:block">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image src={features[active].image} alt="" fill sizes="40vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-linear-to-tr from-[#02040b]/70 via-transparent to-brand/20" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ol className="border-t border-line">
        {features.map((f, i) => {
          const on = i === active;
          return (
            <li
              key={f.title}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              className="group relative cursor-default border-b border-line py-8 outline-none md:py-10"
            >
              <span
                aria-hidden
                className={`absolute -bottom-px left-0 h-px bg-brand-strong transition-all duration-700 ease-out ${
                  on ? "w-full" : "w-0"
                }`}
              />
              <div>
                <div>
                  <div className="flex items-start justify-between gap-6">
                    <h3
                      className={`text-2xl font-semibold tracking-tight transition-colors md:text-4xl ${
                        on ? "text-ink" : "text-ink/55"
                      }`}
                    >
                      {f.title}
                    </h3>
                    <ArrowUpRight
                      size={22}
                      className={`mt-2 shrink-0 transition duration-500 ${
                        on ? "rotate-45 text-brand-strong" : "text-muted"
                      }`}
                      aria-hidden
                    />
                  </div>
                  <p
                    className={`mt-3 max-w-lg text-base leading-relaxed text-muted transition-opacity duration-500 lg:mt-0 lg:max-h-0 lg:overflow-hidden lg:opacity-0 ${
                      on ? "lg:mt-3 lg:max-h-40 lg:opacity-100" : ""
                    }`}
                  >
                    {f.text}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
