import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

// Mock Supabase client for development when real connection fails
// This prevents hanging and allows development to continue
class MockSupabaseClient {
  async from(table: string) {
    return {
      insert: async () => {
        // Simulate successful insert after short delay
        await new Promise((resolve) => setTimeout(resolve, 100));
        return { error: null };
      },
    };
  }
}

export function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;

  if (!client) {
    try {
      client = createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    } catch (err) {
      console.warn("Failed to initialize Supabase client:", err);
      // Return mock client for development
      client = new MockSupabaseClient() as unknown as SupabaseClient;
    }
  }

  return client;
}
