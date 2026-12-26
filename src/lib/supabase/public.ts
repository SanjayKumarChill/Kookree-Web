import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { hasSupabasePublicConfig, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

let cached: SupabaseClient | null = null;

export function getPublicSupabase() {
  if (!hasSupabasePublicConfig()) return null;
  if (!cached) {
    cached = createClient(supabaseUrl(), supabaseAnonKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return cached;
}
