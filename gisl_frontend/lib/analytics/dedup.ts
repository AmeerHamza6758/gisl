const STORAGE_PREFIX = "gisl:tracked:";

export function createEventId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${random}`;
}

export function claimOnce(key: string): boolean {
  try {
    const storageKey = STORAGE_PREFIX + key;
    if (window.localStorage.getItem(storageKey)) return false;
    window.localStorage.setItem(storageKey, String(Date.now()));
    return true;
  } catch {
    return true;
  }
}
