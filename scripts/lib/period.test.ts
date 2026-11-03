import assert from "node:assert/strict";
import { test } from "node:test";
import { parsePeriod, periodLabel } from "./period.ts";

test("a work period reads as one month, a range in one year, or a range across years", () => {
  assert.equal(periodLabel(parsePeriod("2026-07")!), "2026년 7월");
  assert.equal(periodLabel(parsePeriod("2026-07~2026-09")!), "2026년 7~9월");
  assert.equal(periodLabel(parsePeriod("2025-12 ~ 2026-02")!), "2025년 12월~2026년 2월");
  assert.equal(parsePeriod(undefined), undefined);
});

test("a malformed or backwards period is refused", () => {
  assert.throws(() => parsePeriod("2026-7"));
  assert.throws(() => parsePeriod("2026-09~2026-07"));
});
