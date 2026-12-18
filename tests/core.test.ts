import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, demoInput, chartData } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo feijoada for 10 hearty guests", () => {
  const r = compute(demoInput());
  assert.equal(r.beans_dry_kg, 1.17);
  assert.equal(r.pot_l, 11.7);
  const meats = Object.values(r.meats_kg).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(meats - 3.38) < 0.02, String(meats));
  assert.equal(r.sides.oranges_units, 7);
  assert.equal(r.timeline.length, 5);
});
test("appetite scales quantities", () => {
  const light = compute({ guests: 10, appetite: "light", include_offal: false });
  const hearty = compute({ guests: 10, appetite: "hearty", include_offal: false });
  assert.ok(light.beans_dry_kg < hearty.beans_dry_kg);
  assert.ok(light.pot_l < hearty.pot_l);
});
test("offal is optional and warned", () => {
  const r = compute({ guests: 8, appetite: "regular", include_offal: true });
  assert.ok(r.meats_kg.pe_e_orelha > 0);
  assert.ok(r.warnings.includes("offal_optional"));
  assert.ok(r.warnings.includes("soak_beans"));
  assert.ok(r.warnings.includes("desalt_meats"));
});
test("validation and big gathering", () => {
  assert.throws(() => compute({ guests: 1, appetite: "regular", include_offal: false }));
  assert.throws(() => compute({ guests: 10, appetite: "huge", include_offal: false }));
  const r = compute({ guests: 50, appetite: "regular", include_offal: false });
  assert.ok(r.warnings.includes("big_gathering"));
});
test("chart deterministic with labels", () => {
  const a = graficoSvg();
  assert.equal(a, graficoSvg());
  assert.ok(a.includes("meats"));
  assert.ok(chartData().length >= 6);
});
