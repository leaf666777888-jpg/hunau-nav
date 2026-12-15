export function resolveLanguage(stored, browserLanguage) {
  if (stored === "zh" || stored === "en") return stored;
  const nav = String(browserLanguage ?? "").trim().toLowerCase();
  if (!nav) return "zh";
  return nav.startsWith("zh") ? "zh" : "en";
}

export function normalizeQuery(value) {
  if (value == null) return "";
  return String(value).normalize("NFKC").trim().toLowerCase();
}

function matchesQuery(site, query) {
  return [site.name.zh, site.name.en, site.desc.zh, site.desc.en].some((field) =>
    normalizeQuery(field).includes(query),
  );
}

export function filterSites(sites, { category = "all", query = "" } = {}) {
  const categoryFiltered = category === "all" ? sites : sites.filter((site) => site.category === category);
  const q = normalizeQuery(query);
  return q ? categoryFiltered.filter((site) => matchesQuery(site, q)) : [...categoryFiltered];
}

export function getCategoryCounts(sites, categories) {
  const counts = { all: sites.length };
  for (const category of categories) {
    counts[category.id] = sites.filter((site) => site.category === category.id).length;
  }
  return counts;
}
