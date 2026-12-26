export function supabaseUrl() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
}

export function supabaseAnonKey() {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
}

export function supabaseServiceKey() {
  return process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";
}

export function hasSupabasePublicConfig() {
  return Boolean(supabaseUrl() && supabaseAnonKey());
}

export function hasSupabaseAdminConfig() {
  return hasSupabasePublicConfig() && Boolean(supabaseServiceKey());
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://kookree.vercel.app").replace(/\/$/, "");
}
