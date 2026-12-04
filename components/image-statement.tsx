"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function ImageStatement({
  src,
  alt,
  title,
  accent,
  text,
  stats,
}: {
  src: string;
  alt: string;
  title: string;
  accent: string;
  text: string;
  stats?: { value: string; label: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [1.15, 1.02]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[90dvh] items-end overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-[#02040b] via-[#02040b]/55 to-[#02040b]/10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_80%_20%,rgb(30_90_255/0.35),transparent_70%)] mix-blend-screen" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-40 pb-14 md:px-8 md:pb-20">
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl pb-2 text-5xl leading-[1] font-semibold tracking-[-0.045em] text-white md:text-7xl lg:text-8xl"
        >
          {title} {accent}
        </motion.h2>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">{text}</p>
        {stats && (
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#02040b]/40 p-5 md:p-6">
                <dt className="text-sm text-white/60">{s.label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tighter text-white tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
