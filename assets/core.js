export function resolveLanguage(stored, browserLanguage) {
  if (stored === "zh" || stored === "en") return stored;
  const nav = String(browserLanguage ?? "").trim().toLowerCase();
  if (!nav) return "zh";
  return nav.startsWith("zh") ? "zh" : "en";
}
