"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { steps } from "@/lib/site";

// Full-bleed brand-blue band. Always blue in both themes, so text stays white.
export function StepsPanel({ title = "In vier Schritten", accent = "online." }: { title?: string; accent?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#0a2fd6_0%,#1d5cff_45%,#0a1f8f_100%)] text-white"
    >
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-96 w-[70rem] -translate-x-1/2 rounded-full bg-[#7fd0ff]/30 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="max-w-2xl pb-2 text-5xl leading-[1] font-semibold tracking-[-0.045em] md:text-7xl">
            {title} {accent}
          </h2>
          <p className="max-w-xs text-white/75">Sie liefern Texte und Bilder. Design, Umsetzung und Aufschaltung übernehmen wir.</p>
        </div>

        <div className="relative mt-20">
          <div aria-hidden className="absolute top-0 right-0 left-0 hidden h-px bg-white/20 md:block">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-white shadow-[0_0_16px_white]" />
          </div>
          <ol className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative border-l border-white/20 pl-6 md:border-l-0 md:pt-10 md:pl-0"
              >
                <span aria-hidden className="absolute top-0 -left-[5px] size-2.5 rounded-full bg-white md:-top-[5px] md:left-0" />
                <span className="block text-7xl leading-none font-semibold tracking-tighter text-white/15 tabular-nums md:text-8xl">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
