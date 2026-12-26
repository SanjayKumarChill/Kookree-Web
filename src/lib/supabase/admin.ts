import { createClient } from "@supabase/supabase-js";
import { hasSupabaseAdminConfig, supabaseServiceKey, supabaseUrl } from "@/lib/supabase/env";

export function getServiceSupabase() {
  if (!hasSupabaseAdminConfig()) return null;
  return createClient(supabaseUrl(), supabaseServiceKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
