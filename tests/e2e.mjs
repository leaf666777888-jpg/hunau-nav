import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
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
  await startServer();
  browser = await chromium.launch({ executablePath: findEdge(), headless: true });
  const context = await browser.newContext({
    locale: "zh-CN",
    viewport: { width: 1440, height: 1000 },
  });
  page = await context.newPage();
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
});

after(async () => {
  await browser?.close();
  await new Promise((resolve) => (server ? server.close(resolve) : resolve()));
});

test("Chinese baseline and English switching", async () => {
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(await page.title(), "湘农导航｜湖南农业大学常用网站导航");
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-CN");
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.locator("#stat-sites").innerText(), "56");
  assert.equal(await page.locator("#stat-cats").innerText(), "6");
  assert.equal(await page.locator("#stat-updated").innerText(), "2026.12");
  assert.equal(await page.locator("#lang-zh").getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#lang-en").getAttribute("aria-pressed"), "false");
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), null);

  await page.locator("#lang-en").click();
  await page.waitForFunction(() => document.documentElement.lang === "en");
  assert.equal(await page.title(), "HUNAU Links | Hunan Agricultural University Website Directory");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator(".brand__name").first().innerText(), "HUNAU Links");
  assert.equal(await page.locator("#results .card").count(), 56);
  await page.waitForFunction(() =>
    [...document.querySelectorAll("#results .card__title")].some((el) => el.textContent === "Library"),
  );
  assert.equal(await page.locator("#directory-title").innerText(), "All websites");
  assert.equal(await page.locator(".hero__panel dt").first().innerText(), "Official sites");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "lang-en");
  assert.equal(await page.locator("#lang-en").getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#lang-zh").getAttribute("aria-pressed"), "false");
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), "en");

  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.title(), "HUNAU Links | Hunan Agricultural University Website Directory");
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), "en");

  await page.locator("#lang-zh").click();
  await page.waitForFunction(() => document.documentElement.lang === "zh-CN");
  assert.equal(await page.title(), "湘农导航｜湖南农业大学常用网站导航");
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-CN");
  assert.equal(await page.locator("#results .card").count(), 56);
  assert.equal(await page.evaluate(() => localStorage.getItem("hunau-nav-lang")), "zh");

  assert.deepEqual(errors, []);
});
