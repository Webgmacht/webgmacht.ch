"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, DeviceMobile, Globe, Lightning, Tag } from "@phosphor-icons/react";
import { ButtonLink } from "./button";
import { Badge } from "./badge";
import { contactCta, site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number, y = 24) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section className="relative px-3 pt-14 md:px-4 md:pt-20">
      <div className="mx-auto max-w-4xl px-2 text-center">
        <motion.div {...rise(0)}>
          <Badge>Webdesign aus der Schweiz</Badge>
        </motion.div>
        <motion.h1
          {...rise(0.08)}
          className="mt-7 text-5xl font-semibold leading-[1.02] tracking-tighter text-ink sm:text-7xl lg:text-8xl"
        >
          {site.slogan}
        </motion.h1>
        <motion.p {...rise(0.16)} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Professionelle Websites zum Fixpreis. Ab CHF 990 und in 48 Stunden online.
        </motion.p>
        <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={contactCta.href} className="px-7 py-3.5">
            {contactCta.label}
            <ArrowRight size={16} weight="bold" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/pakete" variant="ghost" className="px-7 py-3.5">
            Pakete ansehen
          </ButtonLink>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
        className="stage-glow relative mx-auto mt-14 max-w-[1400px] overflow-hidden rounded-[2rem] px-4 pt-14 pb-16 md:mt-16 md:pt-20 md:pb-24"
      >
        <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center md:grid-cols-[1fr_1.35fr_1fr]">
          <motion.div
            {...rise(0.5, 40)}
            className="glass relative z-0 hidden translate-x-6 rounded-3xl py-5 pr-11 pl-5 md:block"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white">
                <DeviceMobile size={18} weight="fill" aria-hidden />
              </span>
              <span className="text-sm font-medium text-ink">Mobiloptimiert</span>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              {["Smartphone", "Tablet", "Desktop"].map((d) => (
                <li key={d} className="flex items-center justify-between rounded-xl border border-line bg-tint px-3 py-2.5">
                  <span className="text-muted">{d}</span>
                  <Check size={14} weight="bold" className="text-brand-strong" aria-label="Optimiert" />
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...rise(0.35, 48)} className="glass-strong relative z-10 rounded-3xl p-4 md:p-5">
            <div className="flex items-center gap-3 px-1">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white">
                <Globe size={18} weight="fill" aria-hidden />
              </span>
              <span className="text-sm font-medium text-ink">ihre-firma.ch</span>
              <span className="ml-auto rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 light:text-emerald-700">
                Live
              </span>
            </div>
            <Image
              src="/images/desk.webp"
              alt="Arbeitsplatz mit blau beleuchtetem Monitor"
              width={1800}
              height={1240}
              priority
              sizes="(min-width: 768px) 460px, 90vw"
              className="mt-4 aspect-[16/10] w-full rounded-2xl object-cover"
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-2xl border border-line bg-tint p-3">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <Lightning size={14} weight="fill" className="text-brand-strong" aria-hidden />
                  Online in
                </div>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-ink">48 h</p>
              </div>
              <div className="rounded-2xl border border-line bg-tint p-3">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <Tag size={14} weight="fill" className="text-brand-strong" aria-hidden />
                  Fixpreis ab
                </div>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-ink tabular-nums">CHF 990</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...rise(0.6, 40)}
            className="glass relative z-0 hidden -translate-x-6 rounded-3xl py-5 pr-5 pl-11 md:block"
          >
            <p className="text-sm font-medium text-ink">Inklusive</p>
            <ul className="mt-4 space-y-2 text-sm">
              {["Modernes Design", "Kontaktmöglichkeiten", "SEO-Grundoptimierung"].map((d) => (
                <li key={d} className="flex items-center gap-2.5 rounded-xl border border-line bg-tint px-3 py-2.5 text-muted">
                  <Check size={14} weight="bold" className="shrink-0 text-brand-strong" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
