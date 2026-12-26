import { createBrowserClient } from "@supabase/ssr";
import { hasSupabasePublicConfig, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

export function createBrowserSupabase() {
  if (!hasSupabasePublicConfig()) return null;
  return createBrowserClient(supabaseUrl(), supabaseAnonKey());
}
