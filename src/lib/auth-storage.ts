const SUPABASE_AUTH_TOKEN_KEY_PATTERN = /^sb-.*-auth-token/i;

/**
 * Checks whether Supabase has persisted an auth token in browser storage
 * without importing the Supabase client SDK.
 */
export function hasStoredSupabaseAuthToken(
  storage?: Pick<Storage, "length" | "key"> | null
): boolean {
  try {
    const targetStorage =
      storage === undefined
        ? typeof window !== "undefined"
          ? window.localStorage
          : null
        : storage;

    if (!targetStorage) return false;

    for (let i = 0; i < targetStorage.length; i += 1) {
      const key = targetStorage.key(i);
      if (key && SUPABASE_AUTH_TOKEN_KEY_PATTERN.test(key)) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}
