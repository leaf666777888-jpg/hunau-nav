import test from "node:test";
import assert from "node:assert/strict";
import { resolveLanguage, normalizeQuery, filterSites, getCategoryCounts } from "../assets/core.js";
import { sites, categories } from "../assets/data.js";

test("stored language wins when valid", () => {
  assert.equal(resolveLanguage("en", "zh-CN"), "en");
  assert.equal(resolveLanguage("zh", "en-US"), "zh");
});

test("Chinese browser languages resolve to zh", () => {
  assert.equal(resolveLanguage(null, "zh-CN"), "zh");
  assert.equal(resolveLanguage(undefined, "zh"), "zh");
  assert.equal(resolveLanguage(null, "ZH-tw"), "zh");
});

test("other browser languages resolve to en", () => {
  assert.equal(resolveLanguage("", "en-US"), "en");
  assert.equal(resolveLanguage("fr", "en-US"), "en");
  assert.equal(resolveLanguage(null, "ja-JP"), "en");
});

test("empty or missing browser language defaults to zh", () => {
  assert.equal(resolveLanguage(null, ""), "zh");
  assert.equal(resolveLanguage(undefined, undefined), "zh");
});

test("stored values are case-sensitive and limited to zh/en", () => {
  assert.equal(resolveLanguage("ZH", "en-US"), "en");
  assert.equal(resolveLanguage("english", "zh-CN"), "zh");
});

const fixture = [
  { id: "a", category: "quick", name: { zh: "图书馆", en: "Library" }, desc: { zh: "借阅服务", en: "Borrowing services" }, url: "https://a.example/" },
  { id: "b", category: "quick", name: { zh: "教务系统", en: "Academic System" }, desc: { zh: "选课与成绩", en: "Courses and grades" }, url: "https://b.example/" },
  { id: "c", category: "schools", name: { zh: "农学院", en: "School of Agronomy" }, desc: { zh: "学院官网", en: "Official school website" }, url: "https://c.example/" },
];

test("normalizeQuery trims, lowercases, NFKC-normalizes and guards nullish", () => {
  assert.equal(normalizeQuery("  ＬＩＢＲＡＲＹ  "), "library");
  assert.equal(normalizeQuery(" 招生 "), "招生");
  assert.equal(normalizeQuery(null), "");
  assert.equal(normalizeQuery(undefined), "");
  assert.equal(normalizeQuery(123), "123");
});

test("filterSites filters by category, query and both combined", () => {
  assert.deepEqual(filterSites(fixture, { category: "all" }).map((s) => s.id), ["a", "b", "c"]);
  assert.deepEqual(filterSites(fixture, { category: "quick" }).map((s) => s.id), ["a", "b"]);
  assert.deepEqual(filterSites(fixture, { query: "library" }).map((s) => s.id), ["a"]);
  assert.deepEqual(filterSites(fixture, { query: " 图书 " }).map((s) => s.id), ["a"]);
  assert.deepEqual(filterSites(fixture, { category: "quick", query: "academic" }).map((s) => s.id), ["b"]);
  assert.deepEqual(filterSites(fixture, { category: "schools", query: "library" }), []);
  assert.deepEqual(filterSites(fixture, { category: "unknown" }), []);
  assert.deepEqual(filterSites(fixture, { query: "zzzz-no-result" }), []);
});

test("filterSites searches both languages and matches real data", () => {
  assert.deepEqual(filterSites(sites, { query: "招生" }).map((s) => s.id).sort(), ["intl-admissions", "yjszs", "zs"]);
  assert.deepEqual(filterSites(sites, { query: "library" }).map((s) => s.id), ["library"]);
  assert.deepEqual(filterSites(sites, { query: "图书馆" }).map((s) => s.id), ["library"]);
});

test("filterSites does not mutate its inputs", () => {
  const beforeSites = JSON.stringify(sites);
  const beforeFixture = JSON.stringify(fixture);
  filterSites(sites, { category: "schools", query: "学院" });
  filterSites(fixture, { query: "x" });
  assert.equal(JSON.stringify(sites), beforeSites);
  assert.equal(JSON.stringify(fixture), beforeFixture);
});

test("getCategoryCounts returns all and every category id", () => {
  assert.deepEqual(getCategoryCounts(fixture, categories), {
    all: 3,
    quick: 2,
    about: 0,
    academics: 0,
    admissions: 0,
    services: 0,
    schools: 1,
  });
  const real = getCategoryCounts(sites, categories);
  assert.equal(real.all, 56);
  assert.equal(real.quick, 6);
  assert.equal(real.about, 6);
  assert.equal(real.academics, 6);
  assert.equal(real.admissions, 5);
  assert.equal(real.services, 9);
  assert.equal(real.schools, 24);
});
