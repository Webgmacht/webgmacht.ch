import { Plus } from "@phosphor-icons/react/dist/ssr";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <div className="space-y-2">
      {faqs.map((item) => (
        <details key={item.q} className="group glass rounded-2xl px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-300 group-open:rotate-45">
              <Plus size={14} weight="bold" aria-hidden />
            </span>
          </summary>
          <p className="max-w-[65ch] pb-6 text-sm leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
