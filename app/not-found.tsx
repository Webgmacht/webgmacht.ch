import { ButtonLink } from "@/components/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-start px-5 py-28 md:px-8 md:py-40">
      <p className="font-mono text-sm text-brand">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-ink md:text-6xl">Seite nicht gefunden.</h1>
      <p className="mt-4 max-w-[50ch] text-lg text-muted">Die gesuchte Seite existiert nicht oder wurde verschoben.</p>
      <ButtonLink href="/" className="mt-8">
        Zur Startseite
      </ButtonLink>
    </section>
  );
}
