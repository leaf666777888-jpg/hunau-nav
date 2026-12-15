import test from "node:test";
import assert from "node:assert/strict";
import { UI, getUi } from "../assets/i18n.js";

const KEYS = [
  "pageTitle", "pageDescription", "skipLink", "brand", "brandSub", "langGroup",
  "eyebrow", "heroLine1", "heroLine2", "lead", "searchLabel", "searchPlaceholder",
  "clearSearch", "panelLabel", "statSites", "statCats", "statUpdated",
  "directoryEyebrow", "allSites", "searchResults", "filterGroup", "filterAll",
  "resultTotal", "resultFound", "groupCount", "opensInNewTab", "emptyTitle",
  "emptyBody", "emptyClear", "emptyAll", "footerTagline", "footerNote",
  "footerSourcePrefix", "footerSourceLink", "footerChecked", "footerRights",
];

test("UI has exactly 36 keys in both languages", () => {
  assert.equal(KEYS.length, 36);
  assert.deepEqual(Object.keys(UI.zh).sort(), [...KEYS].sort());
  assert.deepEqual(Object.keys(UI.en).sort(), [...KEYS].sort());
});

test("all UI values are non-empty strings", () => {
  for (const lang of ["zh", "en"]) {
    for (const key of KEYS) {
      assert.equal(typeof UI[lang][key], "string", `${lang}.${key}`);
      assert.ok(UI[lang][key].trim(), `${lang}.${key}`);
    }
  }
});

test("getUi supports zh/en and falls back to zh", () => {
  assert.deepEqual(getUi("zh"), UI.zh);
  assert.deepEqual(getUi("en"), UI.en);
  assert.deepEqual(getUi("fr"), UI.zh);
  assert.deepEqual(getUi(undefined), UI.zh);
});

test("placeholders appear only in their agreed keys", () => {
  for (const lang of ["zh", "en"]) {
    assert.deepEqual(
      Object.entries(UI[lang]).filter(([, v]) => v.includes("{")).map(([k]) => k).sort(),
      ["footerChecked", "groupCount", "resultFound", "resultTotal"],
    );
  }
});
