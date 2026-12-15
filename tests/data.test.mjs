import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import katex from "katex";
import { parse } from "../src/data/parse.ts";
import { chapters } from "../src/data/course.ts";
const lessons = parse(readFileSync("src/data/lessons.txt", "utf8"));
test("complete outline in order", () => {
  const sections = [
    [1, 4, 5],
    [1, 2, 3, 5, 6],
    [1, 2, 3, 4],
    [1, 2, 3, 4, 5],
    [1, 2, 3, 4, 5, 6, 7, 8],
    [1],
    [2, 3, 4, 5, 6, 7, 8],
    [1, 2, 3, 4, 5],
    [1, 2, 3, 4],
    [1, 2, 3, 4, 5, 6, 7, 8],
  ];
  assert.equal(chapters.length, sections.length);
  for (const [i, set] of sections.entries()) {
    const unit = lessons.filter((l) => l.unit === i + 1);
    assert.deepEqual(
      unit.flatMap((l) => {
        const [a, b = a] = l.sections
          .split("–")
          .map((x) => Number(x.split(".")[1]));
        return Array.from({ length: b - a + 1 }, (_, i) => a + i);
      }),
      set,
    );
  }
  const bank = lessons.flatMap((l) => l.questions);
  assert.equal(bank.length, new Set(bank.map((q) => q.prompt)).size);
  console.log(lessons.length, bank.length);
});
for (const l of lessons)
  test(l.id, () => {
    assert.ok(l.questions.length >= 5);
    const check = (s) => {
      if (typeof s === "object") return Object.values(s).forEach(check);
      assert.ok(s !== undefined && s !== "");
      if (typeof s === "string") {
        assert.equal(s.split("$").length % 2, 1);
        for (const f of s.split("$").filter((_, i) => i % 2))
          katex.renderToString(f, { throwOnError: true });
      }
    };
    check(l);
    for (const q of l.questions) assert.equal(new Set(q.choices).size, 3);
    for (const item of [l, ...l.examples])
      katex.renderToString(item.formula, { throwOnError: true });
  });
