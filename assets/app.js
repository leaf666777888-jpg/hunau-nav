import { categories, sites, LAST_VERIFIED, LAST_VERIFIED_LABEL } from "./data.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const $ = (id) => document.getElementById(id);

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
  title.textContent = site.name.zh;
  const desc = document.createElement("span");
  desc.className = "card__desc";
  desc.textContent = site.desc.zh;
  body.append(title, desc);

  const arrow = document.createElement("span");
  arrow.className = "card__arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.append(makeIcon("#icon-arrow"));

  const sr = document.createElement("span");
  sr.className = "sr-only";
  sr.textContent = "（在新窗口打开）";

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
  title.textContent = category.name.zh;

  const blurb = document.createElement("p");
  blurb.className = "group__blurb";
  blurb.textContent = category.blurb.zh;

  const count = document.createElement("span");
  count.className = "group__count";
  count.textContent = `${items.length} 个`;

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
  const checked = $("footer-checked");
  if (checked) checked.textContent = LAST_VERIFIED;
}

renderStats();
renderGroups();
