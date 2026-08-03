import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const appSource = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
const summaries = JSON.parse(
  await readFile(new URL("../src/content/flagshipPublicSummaries.json", import.meta.url), "utf8"),
);

test("the public router preserves all project-network namespaces", () => {
  for (const pattern of [
    'PROJECT_NETWORK_SLUGS',
    '"learning-analytics"',
    '"product-analytics"',
    '"mental-health-treatment-analytics"',
    "projectNetworkElement(slug, pageSlug)",
    "<ProjectNetworkPage projectSlug={projectSlug} />",
  ]) {
    assert.ok(appSource.includes(pattern), `missing route pattern ${pattern}`);
  }
});

test("the clean router does not import private surfaces", () => {
  for (const forbidden of [
    "StudioLayout",
    "SchoolWhiteboard",
    "/api/auth",
    "/api/school",
    "supabase",
    "protected-apps",
    "SACRED_AUDIO",
  ]) {
    assert.ok(!appSource.includes(forbidden), `App.jsx still references ${forbidden}`);
  }
});

test("learning analytics finding keeps the human-review boundary", () => {
  const learning = summaries["learning-analytics"];
  assert.match(learning.openingFinding.finding, /Disengagement appeared before the course ended/);
  assert.match(learning.openingFinding.interpretation, /missed more than half/);
  assert.match(learning.openingFinding.decision, /never automatically grade, rank, discipline, surveil, or deny/);
});

test("product analytics finding prioritizes upstream discovery", () => {
  const product = summaries["product-analytics"];
  assert.match(product.openingFinding.finding, /largest observed loss.+before visitors reached a product view/);
  assert.match(product.openingFinding.decision, /Investigate discovery and landing context/);
  assert.equal(
    product.keyFacts.find((fact) => fact.id === "experiment_days")?.display,
    "about 87 days",
  );
});

test("mental-health analytics finding separates average change from individual movement", () => {
  const mental = summaries["mental-health-treatment-analytics"];
  assert.match(mental.openingFinding.finding, /Average psychological distress barely changed/);
  assert.equal(
    mental.keyFacts.find((fact) => fact.id === "persistent_elevated_k6")?.display,
    "65.4%",
  );
  assert.match(mental.openingFinding.decision, /does not support an individual clinical decision/);
});
