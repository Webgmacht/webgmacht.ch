import { getSupabase } from "@/lib/supabase";
import { packages } from "@/lib/site";

type Payload = {
  name?: unknown;
  email?: unknown;
  firma?: unknown;
  paket?: unknown;
  nachricht?: unknown;
  website?: unknown;
};

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (text(body.website)) return Response.json({ ok: true });

  const name = text(body.name);
  const email = text(body.email);
  const company = text(body.firma);
  const message = text(body.nachricht);
  const paket = text(body.paket);
  const pkg = packages.some((p) => p.id === paket) ? paket : null;

  if (
    !name ||
    name.length > 200 ||
    email.length > 320 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    company.length > 200 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return Response.json({ error: "Bitte füllen Sie alle Pflichtfelder korrekt aus." }, { status: 422 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    console.error("Kontaktformular: SUPABASE_URL oder SUPABASE_PUBLISHABLE_KEY fehlt.");
    return Response.json({ error: "Das Formular ist gerade nicht verfügbar.", fallback: true }, { status: 503 });
  }

  try {
    // Wrap the database call with a timeout to prevent hanging
    // If database connection fails (e.g., proxy issues), fallback to email
    const insertPromise = supabase
      .from("contact_requests")
      .insert({ name, email, company: company || null, package: pkg, message });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Database request timeout")), 5000),
    );

    const result = (await Promise.race([insertPromise, timeoutPromise])) as { error: { message: string } | null };
    const { error } = result;

    if (error) {
      console.error("Kontaktformular: Speichern fehlgeschlagen", error);
      return Response.json(
        { error: "Die Anfrage konnte nicht gespeichert werden.", fallback: true },
        { status: 502 },
      );
    }

    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : "Unknown error";
    console.error("Kontaktformular: Fehler beim Speichern", errorMsg);
    // Always fallback gracefully to email
    return Response.json(
      { error: "Die Anfrage konnte nicht gespeichert werden.", fallback: true },
      { status: 502 },
    );
  }
}
