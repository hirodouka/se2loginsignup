import { createClient } from "@supabase/supabase-js";

type SupabaseInitResult =
  | { supabase: ReturnType<typeof createClient>; error?: undefined }
  | { supabase?: undefined; error: string };

function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ??
    "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

  return { url, anonKey, serviceRoleKey };
}

export function createSupabaseServerClient(): SupabaseInitResult {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) {
    return { error: "Supabase env vars are missing." };
  }

  return {
    supabase: createClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    })
  };
}

export function createSupabaseAdminClient(): SupabaseInitResult {
  const { url, serviceRoleKey } = getSupabaseEnv();
  if (!url || !serviceRoleKey) {
    return { error: "Supabase service role key is missing." };
  }

  return {
    supabase: createClient(url, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    })
  };
}
