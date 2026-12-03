import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { contactCta } from "@/lib/site";
import { ButtonLink } from "./button";
import { Reveal } from "./reveal";

export function CtaBand({
  title = "Bereit für Ihre neue Website?",
  text = "Erzählen Sie uns kurz von Ihrem Vorhaben. Sie erhalten eine unverbindliche Offerte zum Fixpreis.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-3 py-20 md:px-4 md:py-28">
      <Reveal>
        <div className="stage-glow relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] px-6 pt-20 pb-28 text-center md:pt-24 md:pb-36">
          <Image
            src="/logo.png"
            alt=""
            width={689}
            height={370}
            sizes="96px"
            className="mx-auto h-12 w-auto"
          />
          <h2 className="mx-auto mt-8 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/75 md:text-lg">{text}</p>
          <ButtonLink href={contactCta.href} className="mt-9 px-7 py-3.5">
            {contactCta.label}
            <ArrowRight size={16} weight="bold" aria-hidden />
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
