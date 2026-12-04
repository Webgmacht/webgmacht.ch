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

// RFC 5322 simplified email regex - excludes HTML/Script special characters
// Allows alphanumeric, dots, hyphens, underscores, plus in local part; prevents injection
const EMAIL_REGEX = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Rate limiting configuration
const RATE_LIMIT_WINDOW = 60 * 60; // 1 hour in seconds
const RATE_LIMIT_MAX = 5; // Max 5 requests per hour per IP

// In-memory fallback for rate limiting when Redis is not available
// In production with Vercel, use Vercel KV (Upstash Redis)
// Environment variable: KV_REST_API_URL and KV_REST_API_TOKEN (set via Vercel dashboard)
const rateLimitMapFallback = new Map<string, { count: number; resetTime: number }>();

function getClientIp(request: Request): string {
  // For Vercel: x-forwarded-for is set by Vercel edge network
  // Last IP is the original client IP, first IPs are proxies
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const ips = forwarded.split(",").map(ip => ip.trim());
    // Take last IP (original client), not first
    const clientIp = ips[ips.length - 1];
    if (/^(\d{1,3}\.){3}\d{1,3}$|^[a-f0-9:]+$/.test(clientIp)) {
      return clientIp;
    }
  }
  
  const realIp = request.headers.get("x-real-ip");
  if (realIp && /^(\d{1,3}\.){3}\d{1,3}$|^[a-f0-9:]+$/.test(realIp)) {
    return realIp;
  }
  
  return "unknown";
}

async function checkRateLimit(ip: string): Promise<{ allowed: boolean; retryAfter?: number }> {
  // Try Redis (Vercel KV) first if available
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    try {
      const { Ratelimit } = await import("@upstash/ratelimit");
      const { Redis } = await import("@upstash/redis");

      const redis = new Redis({
        url: process.env.KV_REST_API_URL,
        token: process.env.KV_REST_API_TOKEN,
      });

      const ratelimit = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(RATE_LIMIT_MAX, `${RATE_LIMIT_WINDOW}s`),
        prefix: "kontakt_form",
        analytics: true,
      });

      const { success, reset } = await ratelimit.limit(ip);
      
      if (!success) {
        const retryAfter = Math.ceil((reset - Date.now()) / 1000);
        return { allowed: false, retryAfter };
      }
      
      return { allowed: true };
    } catch (error) {
      // Log but don't fail - fall back to in-memory
      console.warn("Rate limit Redis connection failed, using fallback:", error instanceof Error ? error.message : "Unknown error");
    }
  }

  // Fallback to in-memory rate limiting (not suitable for production multi-instance)
  const now = Date.now();
  const record = rateLimitMapFallback.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMapFallback.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW * 1000 });
    return { allowed: true };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfter: Math.ceil((record.resetTime - now) / 1000) };
  }

  record.count++;
  return { allowed: true };
}

export async function POST(request: Request) {
  // Rate limiting check
  const clientIp = getClientIp(request);
  const rateLimitCheck = await checkRateLimit(clientIp);
  
  if (!rateLimitCheck.allowed) {
    return Response.json(
      { error: "Zu viele Anfragen. Bitte versuchen Sie es später erneut." },
      { 
        status: 429,
        headers: {
          "Retry-After": String(rateLimitCheck.retryAfter),
          "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
          "X-RateLimit-Window": String(RATE_LIMIT_WINDOW),
        }
      }
    );
  }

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
    !EMAIL_REGEX.test(email) ||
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
