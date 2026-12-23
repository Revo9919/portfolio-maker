import assert from "node:assert/strict";
import test from "node:test";
import { htmlToLines } from "../lib/html-text.mjs";

test("keeps paragraphs and list items apart", () => {
  assert.deepEqual(htmlToLines("<p>First</p><p>Second<br>Third</p>"), ["First", "Second", "Third"]);
  assert.deepEqual(htmlToLines('<ul><li class="a">Led <b>ten</b> people</li><li>Ran events</li></ul>'), ["Led ten people", "Ran events"]);
});

test("decodes entities once", () => {
  assert.deepEqual(htmlToLines("<p>R&amp;D&nbsp;team, a &lt; b, &amp;lt;</p>"), ["R&D team, a < b, &lt;"]);
});

test("keeps the user's own words and removes only bullet characters", () => {
  assert.deepEqual(htmlToLines("<p>• Generating weekly reports...</p><p>- CI/CD</p><p>-5% costs</p>"), ["Generating weekly reports...", "CI/CD", "-5% costs"]);
  assert.deepEqual(htmlToLines(undefined), []);
});
