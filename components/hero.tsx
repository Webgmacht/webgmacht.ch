"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { ButtonLink } from "./button";
import { RibbonCanvas } from "./ribbon-canvas";
import { contactCta } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;


export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30, filter: "blur(10px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1.1, delay, ease },
        };

  return (
    <section className="relative -mt-[76px] flex min-h-[100dvh] flex-col overflow-hidden md:-mt-20">
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease }}
        className="absolute inset-x-0 top-[48%] bottom-0"
      >
        <RibbonCanvas offset={0.02} intensity={1.15} />
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-linear-to-r from-bg/85 via-bg/40 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-36 pb-40 md:px-8 md:pt-40">
        <motion.p {...rise(0)} className="flex items-center gap-3 text-sm text-muted">
          <span className="h-px w-10 bg-brand-strong" aria-hidden />
          Webdesign aus der Schweiz
        </motion.p>

        <motion.h1
          {...rise(0.1)}
          className="mt-6 max-w-5xl pb-3 text-[3.4rem] leading-[0.95] font-semibold tracking-[-0.05em] text-ink sm:text-8xl lg:text-[8.5rem]"
        >
          Websites{" "}
          <br />
          made <span className="accent text-brand-strong">easy.</span>
        </motion.h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p {...rise(0.2)} className="max-w-md text-lg leading-relaxed text-ink/80">
            Professionelle Websites für KMU und Selbstständige. Fixpreis, persönlich betreut und in 48 Stunden online.
          </motion.p>
          <motion.div {...rise(0.3)} className="flex flex-wrap items-center gap-3">
            <ButtonLink href={contactCta.href} variant="brand" className="px-7 py-4">
              {contactCta.label}
              <ArrowRight size={15} weight="bold" className="transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/pakete" variant="ghost" className="px-7 py-4">
              Pakete ansehen
            </ButtonLink>
          </motion.div>
        </div>
      </div>


    </section>
  );
}
