const PLACEHOLDER_SUPABASE_HOSTS = new Set([
  "example.supabase.co",
  "your-project-id.supabase.co",
]);

const PLACEHOLDER_SUPABASE_KEYS = new Set([
  "dummy_key",
  "sb_publishable_your-key",
]);

export type SupabaseEnvLike = Record<string, string | undefined>;

/**
 * Returns true when Supabase env vars are missing or set to known CI/template
 * placeholder values (e.g. `https://example.supabase.co` with `dummy_key`).
 */
export function isPlaceholderSupabaseConfig(
  env: SupabaseEnvLike = process.env
): boolean {
  const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseKey = (
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (!supabaseUrl || !supabaseKey) {
    return true;
  }

  if (PLACEHOLDER_SUPABASE_KEYS.has(supabaseKey)) {
    return true;
  }

  try {
    const { hostname } = new URL(supabaseUrl);
    return PLACEHOLDER_SUPABASE_HOSTS.has(hostname.toLowerCase());
  } catch {
    return true;
  }
}
