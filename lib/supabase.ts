import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

// In-memory mock storage for development (logs to console in .logs/contact-requests.jsonl)
const mockRequests: Array<{ name: string; email: string; company: string | null; package: string | null; message: string; timestamp: string }> = [];

// Simulate Supabase client for local development without credentials
function createMockClient() {
  return {
    from: (table: string) => ({
      insert: async (data: unknown) => {
        if (table === "contact_requests") {
          const request = data as { name: string; email: string; company: string | null; package: string | null; message: string };
          const withTimestamp = { ...request, timestamp: new Date().toISOString() };
          mockRequests.push(withTimestamp);
          
          // Log to console in development
          console.log("📧 [MOCK] Contact request received:", {
            name: request.name,
            email: request.email,
            company: request.company,
            package: request.package,
            messagePreview: request.message.substring(0, 50) + "...",
          });
          
          // Also try to append to a log file if running in Node
          if (typeof window === "undefined") {
            try {
              const fs = await import("fs").then(m => m.promises);
              const path = await import("path");
              const logsDir = path.join(process.cwd(), ".logs");
              await fs.mkdir(logsDir, { recursive: true });
              await fs.appendFile(
                path.join(logsDir, "contact-requests.jsonl"),
                JSON.stringify(withTimestamp) + "\n"
              );
            } catch (err) {
              // Silently fail if we can't write to file
              console.debug("Could not write to log file:", err instanceof Error ? err.message : "Unknown error");
            }
          }
        }
        return { data: null, error: null };
      },
    }),
  };
}

export function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  
  // In development without credentials, use mock client
  if (!url || !key) {
    if (process.env.NODE_ENV === "development") {
      console.log("⚙️  Using mock Supabase client for local development. Contact requests will be logged to console and .logs/contact-requests.jsonl");
      return createMockClient() as unknown as SupabaseClient;
    }
    console.error("Supabase credentials missing. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in environment.");
    return null;
  }

  if (!client) {
    try {
      client = createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    } catch (err) {
      console.error("Failed to initialize Supabase client:", err);
      return null;
    }
  }

  return client;
}
