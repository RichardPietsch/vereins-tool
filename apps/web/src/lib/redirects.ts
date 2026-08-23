export function safeInternalRedirect(
  value: FormDataEntryValue | null,
  fallback: string,
) {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;

  try {
    const base = new URL("https://vereins-tool.invalid");
    const target = new URL(value, base);
    if (target.origin !== base.origin) return fallback;

    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return fallback;
  }
}
