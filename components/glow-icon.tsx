import type { Icon } from "@phosphor-icons/react";

// Glossy blue tile with a soft halo, used as feature icon.
export function GlowIcon({ icon: IconCmp, className = "" }: { icon: Icon; className?: string }) {
  return (
    <span className={`relative inline-grid size-14 place-items-center ${className}`}>
      <span aria-hidden className="absolute inset-0 rounded-2xl bg-brand/60 blur-xl" />
      <span className="relative grid size-14 place-items-center rounded-2xl bg-linear-to-br from-[#5aa0ff] via-[#2f6bff] to-[#0a2fb8] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.45),inset_0_-8px_16px_rgb(0_20_120/0.4)]">
        <IconCmp size={26} weight="duotone" aria-hidden />
      </span>
    </span>
  );
}
