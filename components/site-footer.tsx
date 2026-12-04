import Link from "next/link";
import { Brand } from "./brand";
import { contactCta, nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-10 md:grid-cols-[1.6fr_1fr_1fr] md:px-8">
        <div className="max-w-sm">
          <Brand />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {site.slogan} Professionelle Websites für KMU und Selbstständige in der Schweiz.
          </p>
          <address className="mt-5 text-sm leading-relaxed text-muted not-italic">
            {site.company}
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </address>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Seiten</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/webdesign-zuerich" className="transition-colors hover:text-ink">
                Webdesign Zürich
              </Link>
            </li>
            <li>
              <Link href={contactCta.href} className="transition-colors hover:text-ink">
                Kontakt
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Kontakt</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <Link href="/impressum" className="transition-colors hover:text-ink">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="transition-colors hover:text-ink">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none mx-auto max-w-6xl px-5 pb-8 text-center text-[15vw] leading-[0.8] font-semibold tracking-tighter text-transparent select-none md:px-8 md:text-[10.5rem]"
        style={{ WebkitTextStroke: "1px var(--line-strong)" }}
      >
        webgmacht
      </p>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted md:px-8">
          © {new Date().getFullYear()} {site.name}. Alle Preise in CHF.
        </p>
      </div>
    </footer>
  );
}
