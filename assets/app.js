import { categories, sites, LAST_VERIFIED, LAST_VERIFIED_LABEL } from "./data.js";
import { getUi } from "./i18n.js";
import { resolveLanguage } from "./core.js";

const STORAGE_KEY = "hunau-nav-lang";
const SVG_NS = "http://www.w3.org/2000/svg";
const $ = (id) => document.getElementById(id);

const state = { lang: "zh" };
let ui = getUi("zh");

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

function renderGroups() {
  const fragment = document.createDocumentFragment();
  categories.forEach((category, index) => {
    const items = sites.filter((site) => site.category === category.id);
    if (items.length > 0) fragment.append(makeGroup(category, index, items));
  });
  $("results").replaceChildren(fragment);
}

function renderStats() {
  $("stat-sites").textContent = String(sites.length);
  $("stat-cats").textContent = String(categories.length);
  $("stat-updated").textContent = LAST_VERIFIED_LABEL;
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

  $("lang-zh").setAttribute("aria-pressed", String(lang === "zh"));
  $("lang-en").setAttribute("aria-pressed", String(lang === "en"));

  const langSwitch = document.querySelector(".lang-switch");
  if (langSwitch) langSwitch.setAttribute("aria-label", ui.langGroup);

  const panel = $("hero-panel");
  if (panel) panel.setAttribute("aria-label", ui.panelLabel);

  const checked = $("footer-checked");
  if (checked) checked.textContent = ui.footerChecked.replace("{date}", LAST_VERIFIED);

  renderGroups();
}

function switchLanguage(lang) {
  if (state.lang === lang) return;
  persistLanguage(lang);
  applyLanguage(lang);
}

function init() {
  renderStats();
  const initialLang = resolveLanguage(readStoredLanguage(), navigator.language);
  applyLanguage(initialLang);
  $("lang-zh").addEventListener("click", () => switchLanguage("zh"));
  $("lang-en").addEventListener("click", () => switchLanguage("en"));
}

init();
