import assert from "node:assert/strict";
import { test } from "node:test";
import { newNames, readJson, toBulletList, toParagraph } from "../lib/ai-text.mjs";

test("reads JSON with text around it", () => {
  assert.deepEqual(readJson('```json\n{"bullets": ["a"]}\n```'), { bullets: ["a"] });
  assert.deepEqual(readJson('[{"name": "x"}]'), [{ name: "x" }]);
  assert.throws(() => readJson("Sorry, I cannot do that."));
});

test("escapes HTML from the AI", () => {
  assert.equal(toBulletList(["<b>x</b>", "a & b"]), "<ul><li>&lt;b&gt;x&lt;/b&gt;</li><li>a &amp; b</li></ul>");
  assert.equal(toParagraph(" hi "), "<p>hi</p>");
});

test("skips names that are already listed", () => {
  assert.deepEqual(newNames(["React"], ["react", "Node", " node ", ""]), ["Node"]);
});
