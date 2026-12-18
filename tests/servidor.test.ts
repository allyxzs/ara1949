import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { demoInput } from "../src/core.ts";

const server = criarServidor(0);
let base = "";
before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = "http://127.0.0.1:" + (typeof addr === "object" && addr ? addr.port : 0);
});
after(() => server.close());

test("health, demo, page", async () => {
  const health = await (await fetch(base + "/api/health")).json();
  assert.equal(health.ok, true);
  assert.equal(health.agente, "ara1949");
  const demo = await (await fetch(base + "/api/demo")).json();
  assert.ok(demo.warnings !== undefined);
  const page = await (await fetch(base + "/")).text();
  assert.ok(page.includes('data-lang="pt"'));
});
test("POST main endpoint and errors", async () => {
  const ok = await fetch(base + "/api/plan", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(demoInput()),
  });
  assert.equal(ok.status, 200);
  const bad = await fetch(base + "/api/plan", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
  });
  assert.equal(bad.status, 400);
  const missing = await fetch(base + "/nope");
  assert.equal(missing.status, 404);
});
