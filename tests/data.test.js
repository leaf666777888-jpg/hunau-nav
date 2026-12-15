import test from "node:test";
import assert from "node:assert/strict";
import { categories, sites, LAST_VERIFIED, LAST_VERIFIED_LABEL } from "../assets/data.js";

const EXPECTED_COUNTS = { quick: 6, about: 6, academics: 6, admissions: 5, services: 9, schools: 24 };

test("six categories in fixed order", () => {
  assert.deepEqual(categories.map((c) => c.id), Object.keys(EXPECTED_COUNTS));
});

test("56 sites with expected per-category counts", () => {
  assert.equal(sites.length, 56);
  for (const [id, expected] of Object.entries(EXPECTED_COUNTS)) {
    assert.equal(sites.filter((s) => s.category === id).length, expected, id);
  }
});

test("category content is bilingual and icons exist", () => {
  for (const c of categories) {
    assert.match(c.icon, /^icon-[a-z-]+$/);
    for (const lang of ["zh", "en"]) {
      assert.ok(c.name[lang].trim(), `${c.id}.name.${lang}`);
      assert.ok(c.blurb[lang].trim(), `${c.id}.blurb.${lang}`);
    }
  }
});

test("site ids and urls are unique and valid", () => {
  const ids = new Set(sites.map((s) => s.id));
  const urls = new Set(sites.map((s) => s.url));
  assert.equal(ids.size, 56);
  assert.equal(urls.size, 56);
  const categoryIds = new Set(categories.map((c) => c.id));
  for (const s of sites) {
    assert.match(s.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(categoryIds.has(s.category), s.id);
    const url = new URL(s.url);
    assert.ok(url.protocol === "http:" || url.protocol === "https:", s.id);
  }
});

test("every site has bilingual names and descriptions", () => {
  for (const s of sites) {
    for (const lang of ["zh", "en"]) {
      assert.ok(s.name[lang].trim(), `${s.id}.name.${lang}`);
      assert.ok(s.desc[lang].trim(), `${s.id}.desc.${lang}`);
    }
  }
});

test("verification metadata is well formed", () => {
  assert.match(LAST_VERIFIED, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(LAST_VERIFIED_LABEL, /^\d{4}\.\d{2}$/);
});
