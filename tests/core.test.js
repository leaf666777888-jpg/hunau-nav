import test from "node:test";
import assert from "node:assert/strict";
import { resolveLanguage } from "../assets/core.js";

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
