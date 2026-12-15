import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPORTS = path.join(ROOT, "reports");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function findEdge() {
  const candidates = [
    process.env.EDGE_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/microsoft-edge",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ].filter(Boolean);
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) {
    throw new Error("Microsoft Edge was not found. Set EDGE_PATH to an installed Chromium-based browser.");
  }
  return found;
}

let server;
let browser;
let page;
let baseUrl;
const errors = [];

function observe(page) {
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
}

function parseRgbColor(value) {
  const match = /rgba?\(([^)]+)\)/.exec(value);
  if (!match) return null;
  const parts = match[1].split(",").slice(0, 3).map((part) => Number.parseFloat(part));
  return parts.length === 3 && parts.every(Number.isFinite) ? parts : null;
}

function linearChannel(value) {
  const normalized = value / 255;
  return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance([red, green, blue]) {
  return 0.2126 * linearChannel(red) + 0.7152 * linearChannel(green) + 0.0722 * linearChannel(blue);
}

function contrastRatio(foreground, background) {
  const light = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const dark = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (light + 0.05) / (dark + 0.05);
}

async function startServer() {
  server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      let pathname = decodeURIComponent(url.pathname);
      if (pathname.endsWith("/")) pathname += "index.html";
      const filePath = path.resolve(ROOT, `.${pathname}`);
      if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Forbidden");
        return;
      }
      let data;
      try {
        data = await readFile(filePath);
      } catch {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": MIME[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
      });
      res.end(data);
    } catch (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(String(error));
    }
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}/`;
}

before(async () => {
  mkdirSync(REPORTS, { recursive: true });
  await startServer();
  browser = await chromium.launch({ executablePath: findEdge(), headless: true });
  const context = await browser.newContext({
    locale: "zh-CN",
    viewport: { width: 1440, height: 1000 },
  });
  page = await context.newPage();
  observe(page);
});

after(async () => {
  await browser?.close();
  await new Promise((resolve) => (server ? server.close(resolve) : resolve()));
});

async function visibleCardTitles(targetPage) {
  return targetPage.locator("#results .card__title").allInnerTexts();
}

test("bilingual directory: search, filters, empty state, mobile and links", async () => {
  // 1. Chinese initial state
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(await page.title(), "湘农导航｜湖南农业大学常用网站导航");
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-CN");
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.locator("#stat-sites").innerText(), "56");
  assert.equal(await page.locator("#stat-cats").innerText(), "6");
  assert.equal(await page.locator("#stat-updated").innerText(), "2026.12");
  assert.equal(await page.locator("#result-count").innerText(), "共 56 个网站");
  assert.equal(await page.locator("#directory-title").innerText(), "全部网站");
  assert.equal(await page.locator("#filters button").count(), 7);
  assert.equal(await page.locator('#filters button[data-category="all"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#search-clear").isVisible(), false);
  assert.equal(await page.locator("#search-input").getAttribute("aria-label"), "搜索网站");
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), null);
  await page.screenshot({ path: path.join(REPORTS, "e2e-desktop.png") });

  // Keyboard focus must show an outline with at least 3:1 contrast against the paper background.
  let focusedFilter = null;
  for (let index = 0; index < 12; index += 1) {
    await page.keyboard.press("Tab");
    focusedFilter = await page.evaluate(() => {
      const element = document.activeElement;
      if (!(element instanceof HTMLElement)) return null;
      const style = getComputedStyle(element);
      return {
        category: element.dataset.category ?? null,
        outlineColor: style.outlineColor,
        outlineWidth: Number.parseFloat(style.outlineWidth) || 0,
      };
    });
    if (focusedFilter?.category === "all") break;
  }
  assert.equal(focusedFilter?.category, "all");
  assert.ok(focusedFilter.outlineWidth >= 2, "filter focus outline must be at least 2px");
  const outlineRgb = parseRgbColor(focusedFilter.outlineColor);
  assert.ok(outlineRgb, `unexpected outline color: ${focusedFilter.outlineColor}`);
  const focusContrast = contrastRatio(outlineRgb, [244, 240, 230]);
  assert.ok(focusContrast >= 3, `focus outline contrast ${focusContrast.toFixed(2)}:1 must be >= 3:1`);

  // 2. English switch, focus, persistence and labels
  await page.locator("#lang-en").click();
  await page.waitForFunction(() => document.documentElement.lang === "en");
  assert.equal(await page.title(), "HUNAU Links | Hunan Agricultural University Website Directory");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator(".brand__name").first().innerText(), "HUNAU Links");
  assert.equal(await page.locator("#directory-title").innerText(), "All websites");
  assert.equal(await page.locator("#result-count").innerText(), "Websites: 56");
  assert.equal(await page.locator("#search-input").getAttribute("placeholder"), "Search sites, e.g. Library, Admissions");
  assert.equal(await page.locator("#search-input").getAttribute("aria-label"), "Search websites");
  assert.equal(await page.locator("#search-clear").getAttribute("aria-label"), "Clear search");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "lang-en");
  assert.equal(await page.locator("#lang-en").getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#lang-zh").getAttribute("aria-pressed"), "false");
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), "en");
  assert.equal(await page.locator("#filters button").count(), 7);
  assert.equal(await page.locator("#filters .filter__label").first().innerText(), "All");
  assert.deepEqual(
    await page.locator("#filters .filter__label").allInnerTexts(),
    ["All", "Quick Access", "About HUNAU", "Academics & Research", "Admissions & Careers", "Campus Services", "Schools"],
  );
  assert.deepEqual(
    (await page.locator("#filters .filter__count").allInnerTexts()).map(Number),
    [56, 6, 6, 6, 5, 9, 24],
  );
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.ok((await visibleCardTitles(page)).includes("Library"));

  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), "en");

  // 3. Search in English, clear button and Escape
  await page.fill("#search-input", "library");
  assert.equal(await page.locator("#results .card").count(), 1);
  assert.deepEqual(await visibleCardTitles(page), ["Library"]);
  assert.equal(await page.locator("#result-count").innerText(), "Results: 1");
  assert.equal(await page.locator("#search-clear").isVisible(), true);
  await page.locator("#search-clear").click();
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.locator("#search-input").inputValue(), "");
  assert.equal(await page.locator("#result-count").innerText(), "Websites: 56");
  assert.equal(await page.locator("#search-clear").isVisible(), false);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "search-input");

  await page.fill("#search-input", "library");
  assert.equal(await page.locator("#results .card").count(), 1);
  await page.locator("#search-input").press("Escape");
  assert.equal(await page.locator("#search-input").inputValue(), "");
  assert.equal(await page.locator("#results .card").count(), 56);

  // 4. Chinese query, language switch keeps the query and results
  await page.locator("#lang-zh").click();
  await page.waitForFunction(() => document.documentElement.lang === "zh-CN");
  await page.fill("#search-input", "招生");
  assert.equal(await page.locator("#results .card").count(), 3);
  assert.deepEqual(await visibleCardTitles(page), ["本科招生网", "研究生招生", "国际学生招生"]);
  assert.equal(await page.locator("#result-count").innerText(), "找到 3 个结果");
  assert.equal(await page.locator("#directory-title").innerText(), "搜索结果");
  await page.locator("#lang-en").click();
  await page.waitForFunction(() => document.documentElement.lang === "en");
  assert.equal(await page.locator("#search-input").inputValue(), "招生");
  assert.equal(await page.locator("#results .card").count(), 3);
  assert.deepEqual(await visibleCardTitles(page), ["Undergraduate Admissions", "Graduate Admissions", "International Admissions"]);
  assert.equal(await page.locator("#result-count").innerText(), "Results: 3");
  assert.equal(await page.locator("#directory-title").innerText(), "Search results");
  await page.locator("#search-clear").click();
  assert.equal(await page.locator("#results .card").count(), 56);

  // 5. Empty state: clear search keeps the category, view-all resets both
  await page.fill("#search-input", "zzzz-no-result");
  assert.equal(await page.locator("#results .card").count(), 0);
  assert.equal(await page.locator("#results .empty").isVisible(), true);
  assert.equal(await page.locator("#results .empty h3").innerText(), "No matching websites");
  assert.equal(await page.locator("#empty-clear").isVisible(), true);
  assert.equal(await page.locator("#empty-all").isVisible(), true);
  assert.equal(await page.locator("#result-count").innerText(), "Results: 0");
  await page.locator("#empty-clear").click();
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.locator("#search-input").inputValue(), "");
  assert.equal(await page.locator("#result-count").innerText(), "Websites: 56");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "search-input");

  await page.fill("#search-input", "zzzz-no-result");
  await page.locator('#filters button[data-category="admissions"]').click();
  assert.equal(await page.locator("#directory-title").innerText(), "Admissions & Careers");
  assert.equal(await page.locator("#results .empty").isVisible(), true);

  // Clearing the search from the empty state must keep the active category.
  await page.locator("#empty-clear").click();
  assert.equal(await page.locator("#results .card").count(), 5);
  assert.equal(await page.locator("#directory-title").innerText(), "Admissions & Careers");
  assert.equal(await page.locator("#result-count").innerText(), "Websites: 5");
  assert.equal(await page.locator('#filters button[data-category="admissions"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator('#filters button[data-category="all"]').getAttribute("aria-pressed"), "false");
  assert.equal(await page.locator("#search-input").inputValue(), "");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "search-input");

  // Viewing all from the empty state resets both the category and the search.
  await page.fill("#search-input", "zzzz-no-result");
  await page.locator("#empty-all").click();
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.locator('#filters button[data-category="all"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#directory-title").innerText(), "All websites");
  assert.equal(await page.locator("#search-input").inputValue(), "");
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.category), "all");

  // 6. Category filter, focus retention, reload resets only the filter
  await page.locator('#filters button[data-category="schools"]').click();
  assert.equal(await page.locator("#results .card").count(), 24);
  assert.equal(await page.locator("#directory-title").innerText(), "Schools");
  assert.equal(await page.locator("#result-count").innerText(), "Websites: 24");
  assert.equal(await page.locator('#filters button[data-category="schools"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator('#filters button[data-category="all"]').getAttribute("aria-pressed"), "false");
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.category), "schools");

  await page.locator("#lang-zh").click();
  await page.waitForFunction(() => document.documentElement.lang === "zh-CN");
  assert.equal(await page.locator("#results .card").count(), 24);
  assert.equal(await page.locator("#directory-title").innerText(), "院系导航");
  assert.equal(await page.locator("#result-count").innerText(), "共 24 个网站");
  assert.equal(await page.locator('#filters button[data-category="schools"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "lang-zh");
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), "zh");

  await page.locator("#lang-en").click();
  await page.waitForFunction(() => document.documentElement.lang === "en");
  assert.equal(await page.locator("#results .card").count(), 24);
  assert.equal(await page.locator("#directory-title").innerText(), "Schools");
  assert.equal(await page.locator('#filters button[data-category="schools"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "lang-en");

  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.locator('#filters button[data-category="all"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator('#filters button[data-category="schools"]').getAttribute("aria-pressed"), "false");
  assert.equal(await page.locator("#directory-title").innerText(), "All websites");

  // 7. Mobile viewport: no horizontal overflow, search and card reachable, screenshots
  const mobileContext = await browser.newContext({
    locale: "en-US",
    viewport: { width: 390, height: 844 },
  });
  const mobilePage = await mobileContext.newPage();
  observe(mobilePage);
  await mobilePage.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(await mobilePage.locator("html").getAttribute("lang"), "en");
  assert.equal(await mobilePage.locator("#results .card").count(), 56);
  for (const viewport of [
    { width: 320, height: 844 },
    { width: 390, height: 844 },
    { width: 720, height: 500 },
  ]) {
    await mobilePage.setViewportSize(viewport);
    assert.equal(
      await mobilePage.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
      true,
      `horizontal overflow at ${viewport.width}x${viewport.height}`,
    );
  }
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
  assert.equal(await mobilePage.locator("#search-input").isVisible(), true);
  assert.equal(await mobilePage.locator("#results .card").first().isVisible(), true);
  const mobileInputFontSize = await mobilePage.evaluate(() =>
    Number.parseFloat(getComputedStyle(document.querySelector("#search-input")).fontSize),
  );
  assert.ok(mobileInputFontSize >= 16, `mobile search font-size ${mobileInputFontSize}px must be >= 16px to prevent iOS focus zoom`);
  const filterPaddingTop = await mobilePage.evaluate(() =>
    Number.parseFloat(getComputedStyle(document.querySelector("#filters")).paddingTop),
  );
  assert.ok(filterPaddingTop >= 4, `filter scroller top padding ${filterPaddingTop}px must reserve room for focus outlines`);
  await mobilePage.screenshot({ path: path.join(REPORTS, "e2e-mobile.png") });

  await mobilePage.evaluate(() => {
    const card = document.querySelector("#results .card");
    const firstCardTop = card.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, firstCardTop - 700), left: 0, behavior: "instant" });
  });
  const mobileLayout = await mobilePage.evaluate(() => {
    const card = document.querySelector("#results .card").getBoundingClientRect();
    return { cardTop: card.top, cardBottom: card.bottom, viewportHeight: window.innerHeight };
  });
  assert.ok(mobileLayout.cardTop >= 0 && mobileLayout.cardTop < mobileLayout.viewportHeight);
  await mobilePage.screenshot({ path: path.join(REPORTS, "e2e-mobile-cards.png") });
  await mobileContext.close();

  // 8. Back to Chinese, all results: links carry safe external attributes and are unique
  await page.locator("#lang-zh").click();
  await page.waitForFunction(() => document.documentElement.lang === "zh-CN");
  assert.equal(await page.locator("#results .card").count(), 56);
  const cards = await page.$$eval("#results .card", (links) =>
    links.map((link) => ({
      href: link.getAttribute("href"),
      target: link.getAttribute("target"),
      rel: link.getAttribute("rel"),
    })),
  );
  assert.equal(cards.length, 56);
  assert.equal(new Set(cards.map((card) => card.href)).size, 56);
  for (const card of cards) {
    assert.match(card.href, /^https?:\/\//);
    assert.equal(card.target, "_blank");
    assert.match(card.rel, /(^|\s)noopener(\s|$)/);
    assert.match(card.rel, /(^|\s)noreferrer(\s|$)/);
  }

  assert.deepEqual(errors, []);
});
