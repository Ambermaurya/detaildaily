const PLACEHOLDER_TOKENS = [
  "your-project.supabase.co",
  "your-anon-key",
  "your-service-role-key",
  "example.supabase.co",
];

export function isValidSupabaseUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (PLACEHOLDER_TOKENS.some((token) => trimmed.includes(token))) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidSupabaseKey(key: string | undefined): key is string {
  if (!key) return false;
  const trimmed = key.trim();
  if (trimmed.length < 20) return false;
  return !PLACEHOLDER_TOKENS.some((token) => trimmed.includes(token));
}
