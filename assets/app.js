import { categories, sites, LAST_VERIFIED, LAST_VERIFIED_LABEL } from "./data.js";
import { getUi } from "./i18n.js";
import { resolveLanguage, normalizeQuery, filterSites, getCategoryCounts } from "./core.js";

const STORAGE_KEY = "hunau-nav-lang";
const SVG_NS = "http://www.w3.org/2000/svg";
const $ = (id) => document.getElementById(id);

const state = { lang: "zh", category: "all", query: "" };
let ui = getUi("zh");

const els = {
  langZh: $("lang-zh"),
  langEn: $("lang-en"),
  langSwitch: document.querySelector(".lang-switch"),
  heroPanel: $("hero-panel"),
  statSites: $("stat-sites"),
  statCats: $("stat-cats"),
  statUpdated: $("stat-updated"),
  footerChecked: $("footer-checked"),
  searchForm: $("search-form"),
  searchInput: $("search-input"),
  searchClear: $("search-clear"),
  filters: $("filters"),
  directoryTitle: $("directory-title"),
  resultCount: $("result-count"),
  results: $("results"),
};

function readStoredLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function persistLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* 隐私模式或禁用存储时忽略 */
  }
}

function makeIcon(href) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", href);
  svg.append(use);
  return svg;
}

function makeCard(site, category) {
  const link = document.createElement("a");
  link.className = "card";
  link.href = site.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const iconWrap = document.createElement("span");
  iconWrap.className = "card__icon";
  iconWrap.setAttribute("aria-hidden", "true");
  iconWrap.append(makeIcon(`#${category.icon}`));

  const body = document.createElement("span");
  body.className = "card__body";
  const title = document.createElement("span");
  title.className = "card__title";
  title.textContent = site.name[state.lang];
  const desc = document.createElement("span");
  desc.className = "card__desc";
  desc.textContent = site.desc[state.lang];
  body.append(title, desc);

  const arrow = document.createElement("span");
  arrow.className = "card__arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.append(makeIcon("#icon-arrow"));

  const sr = document.createElement("span");
  sr.className = "sr-only";
  sr.textContent = state.lang === "en" ? ` ${ui.opensInNewTab}` : ui.opensInNewTab;

  link.append(iconWrap, body, arrow, sr);
  return link;
}

function makeGroup(category, index, items) {
  const section = document.createElement("section");
  section.className = "group";
  section.setAttribute("aria-labelledby", `group-${category.id}`);

  const head = document.createElement("div");
  head.className = "group__head";

  const indexEl = document.createElement("span");
  indexEl.className = "group__index";
  indexEl.setAttribute("aria-hidden", "true");
  indexEl.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.id = `group-${category.id}`;
  title.textContent = category.name[state.lang];

  const blurb = document.createElement("p");
  blurb.className = "group__blurb";
  blurb.textContent = category.blurb[state.lang];

  const count = document.createElement("span");
  count.className = "group__count";
  count.textContent = ui.groupCount.replace("{n}", items.length);

  head.append(indexEl, title, blurb, count);

  const cards = document.createElement("div");
  cards.className = "cards";
  if (category.id === "schools") cards.classList.add("cards--compact");
  items.forEach((site) => cards.append(makeCard(site, category)));

  section.append(head, cards);
  return section;
}

function renderGroups(matchingSites) {
  const fragment = document.createDocumentFragment();
  categories.forEach((category, index) => {
    const items = matchingSites.filter((site) => site.category === category.id);
    if (items.length > 0) fragment.append(makeGroup(category, index, items));
  });
  els.results.replaceChildren(fragment);
}

function renderFilters() {
  const counts = getCategoryCounts(sites, categories);
  const hadFocus = els.filters.contains(document.activeElement);
  const focusedCategory = hadFocus && document.activeElement instanceof HTMLElement
    ? document.activeElement.dataset.category
    : undefined;

  const items = [
    { id: "all", label: ui.filterAll, count: counts.all },
    ...categories.map((category) => ({
      id: category.id,
      label: category.name[state.lang],
      count: counts[category.id],
    })),
  ];

  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter";
    button.dataset.category = item.id;
    const active = item.id === state.category;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("is-active", active);

    const label = document.createElement("span");
    label.className = "filter__label";
    label.textContent = item.label;
    const count = document.createElement("span");
    count.className = "filter__count";
    count.textContent = String(item.count);
    button.append(label, count);
    fragment.append(button);
  }

  els.filters.replaceChildren(fragment);
  if (focusedCategory) {
    els.filters.querySelector(`button[data-category="${focusedCategory}"]`)?.focus();
  }
}

function updateFilterStates() {
  els.filters.querySelectorAll("button[data-category]").forEach((button) => {
    const active = button.dataset.category === state.category;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("is-active", active);
  });
}

function renderEmpty() {
  const wrapper = document.createElement("div");
  wrapper.className = "empty";

  const title = document.createElement("h3");
  title.textContent = ui.emptyTitle;
  const body = document.createElement("p");
  body.textContent = ui.emptyBody;

  const actions = document.createElement("div");
  actions.className = "empty__actions";

  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.id = "empty-clear";
  clearButton.className = "button button--primary";
  clearButton.textContent = ui.emptyClear;
  clearButton.addEventListener("click", clearSearch);

  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.id = "empty-all";
  allButton.className = "button button--ghost";
  allButton.textContent = ui.emptyAll;
  allButton.addEventListener("click", resetAll);

  actions.append(clearButton, allButton);
  wrapper.append(title, body, actions);
  els.results.replaceChildren(wrapper);
}

function renderDirectory() {
  const query = normalizeQuery(state.query);
  const filtered = filterSites(sites, { category: state.category, query: state.query });
  const activeCategory = categories.find((category) => category.id === state.category);

  els.directoryTitle.textContent = activeCategory
    ? activeCategory.name[state.lang]
    : query
      ? ui.searchResults
      : ui.allSites;

  const template = query ? ui.resultFound : ui.resultTotal;
  els.resultCount.textContent = template.replace("{n}", filtered.length);

  if (filtered.length === 0) {
    renderEmpty();
  } else {
    renderGroups(filtered);
  }
}

function updateClearButton() {
  els.searchClear.hidden = els.searchInput.value.length === 0;
  els.searchClear.setAttribute("aria-label", ui.clearSearch);
}

function clearSearch() {
  els.searchInput.value = "";
  state.query = "";
  updateClearButton();
  renderDirectory();
  els.searchInput.focus();
}

function resetAll() {
  state.category = "all";
  state.query = "";
  els.searchInput.value = "";
  updateFilterStates();
  updateClearButton();
  renderDirectory();
  els.filters.querySelector('button[data-category="all"]')?.focus();
}

function renderStats() {
  els.statSites.textContent = String(sites.length);
  els.statCats.textContent = String(categories.length);
  els.statUpdated.textContent = LAST_VERIFIED_LABEL;
}

function applyLanguage(lang) {
  state.lang = lang;
  ui = getUi(lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.documentElement.dataset.lang = lang;
  document.title = ui.pageTitle;

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", ui.pageDescription);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (Object.hasOwn(ui, key)) node.textContent = ui[key];
  });

  els.langZh.setAttribute("aria-pressed", String(lang === "zh"));
  els.langEn.setAttribute("aria-pressed", String(lang === "en"));
  els.langSwitch.setAttribute("aria-label", ui.langGroup);
  els.heroPanel.setAttribute("aria-label", ui.panelLabel);

  els.footerChecked.textContent = ui.footerChecked.replace("{date}", LAST_VERIFIED);
  els.searchInput.placeholder = ui.searchPlaceholder;
  els.searchInput.setAttribute("aria-label", ui.searchLabel);
  els.filters.setAttribute("aria-label", ui.filterGroup);

  renderFilters();
  updateClearButton();
  renderDirectory();
}

function switchLanguage(lang) {
  if (state.lang === lang) return;
  persistLanguage(lang);
  applyLanguage(lang);
}

els.searchInput.addEventListener("input", () => {
  state.query = els.searchInput.value;
  updateClearButton();
  renderDirectory();
});

els.searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    clearSearch();
  }
});

els.searchClear.addEventListener("click", clearSearch);
els.searchForm.addEventListener("submit", (event) => event.preventDefault());

els.filters.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target.closest("button[data-category]") : null;
  if (!target || !els.filters.contains(target)) return;
  state.category = target.dataset.category;
  updateFilterStates();
  renderDirectory();
});

els.langZh.addEventListener("click", () => switchLanguage("zh"));
els.langEn.addEventListener("click", () => switchLanguage("en"));

renderStats();
applyLanguage(resolveLanguage(readStoredLanguage(), navigator.language));
