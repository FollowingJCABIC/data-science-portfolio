import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const portfolioRoot = path.resolve(here, "..");
const workspaceRoot = path.resolve(portfolioRoot, "..");
const snapshotPath = path.join(portfolioRoot, "src", "content", "flagshipPublicSummaries.json");
const snapshotOnly = process.argv.includes("--snapshot-only");

async function readJson(...parts) {
  return JSON.parse(await readFile(path.join(...parts), "utf8"));
}

function fact(summary, id) {
  const match = summary.keyFacts.find((item) => item.id === id);
  assert.ok(match, `${summary.slug} is missing key fact ${id}.`);
  return match.value;
}

function assertClose(actual, expected, label, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: ${actual} !== ${expected}`);
}

function assertOpeningFinding(summary) {
  const finding = summary.openingFinding;
  assert.ok(finding, `${summary.slug} is missing openingFinding.`);
  for (const field of [
    "heading",
    "finding",
    "interpretation",
    "decision",
    "limitation",
    "cardFinding",
  ]) {
    assert.ok(finding[field], `${summary.slug} is missing openingFinding.${field}.`);
  }
  assert.ok(Array.isArray(finding.evidenceGroups), `${summary.slug} openingFinding.evidenceGroups must be an array.`);
  assert.ok(finding.evidenceGroups.length >= 2, `${summary.slug} openingFinding needs at least two evidence groups.`);
  for (const group of finding.evidenceGroups) {
    assert.ok(group.label, `${summary.slug} openingFinding evidence group is missing a label.`);
    assert.ok(Array.isArray(group.items), `${summary.slug} openingFinding evidence group must contain items.`);
    assert.ok(group.items.length >= 2, `${summary.slug} openingFinding evidence groups need supporting figures.`);
    for (const item of group.items) {
      assert.ok(item.label, `${summary.slug} openingFinding evidence item is missing a label.`);
      assert.ok(item.value, `${summary.slug} openingFinding evidence item is missing a value.`);
      assert.ok(item.detail, `${summary.slug} openingFinding evidence item is missing denominator/context detail.`);
    }
  }
}

function parseCsv(text) {
  const [headerLine, ...lines] = text.trim().split(/\r?\n/);
  const headers = headerLine.split(",");
  return lines.map((line) => {
    const values = line.split(",");
    return Object.fromEntries(headers.map((header, index) => [header, values[index]]));
  });
}

const snapshot = await readJson(snapshotPath);
const projectDirectories = {
  "learning-analytics": "learning-analytics",
  "product-analytics": "product-analytics-ga4",
  "mental-health-treatment-analytics": "mental-health-treatment-analytics",
};

for (const [slug, directory] of Object.entries(projectDirectories)) {
  const source = snapshot[slug];
  assert.ok(source, `Central snapshot is missing ${slug}.`);
  assert.equal(source.schemaVersion, 1, `${slug} summary schema is not supported.`);
  assert.equal(source.slug, slug);
  assert.ok(source.title);
  assert.ok(source.question);
  assert.ok(source.answer);
  assert.ok(source.conclusion);
  assertOpeningFinding(source);
  assert.ok(source.data.source);
  assert.ok(source.data.period);
  assert.ok(source.data.population);
  assert.ok(source.data.analyticalUnit);
  assert.ok(source.keyFacts.length >= 5);
  assert.ok(source.modelExplanation);
  assert.match(source.modelExplanation.kind, /^(predictive|non-predictive)$/);
  assert.ok(source.limitation);
  assert.match(source.urls.overview, /#\/data-science\//);
  assert.match(source.urls.fullAnalysis, /\/full-analysis$/);
  assert.match(source.urls.repository, /^https:\/\/github\.com\/FollowingJCABIC\//);

  if (source.modelExplanation.kind === "predictive") {
    for (const field of [
      "outcome",
      "predictionTime",
      "observation",
      "featureTypes",
      "strongestRanking",
      "bestProbabilities",
      "thresholdExample",
      "retainedReference",
      "selectionCriterion",
      "practicalUse",
      "prohibitedUses",
    ]) {
      assert.ok(source.modelExplanation[field], `${slug} is missing modelExplanation.${field}.`);
    }
    assert.ok(source.modelExplanation.families.length >= 4);
    for (const family of source.modelExplanation.families) {
      assert.ok(family.name);
      assert.ok(family.plainLanguage);
      assert.ok(family.reason);
    }
  } else {
    for (const field of ["reason", "dataLanguage", "practicalUse", "prohibitedUses"]) {
      assert.ok(source.modelExplanation[field], `${slug} is missing modelExplanation.${field}.`);
    }
  }

  if (!snapshotOnly) {
    const projectSource = await readJson(
      workspaceRoot,
      directory,
      "reports",
      "public-summary.json",
    );
    assert.deepEqual(
      source,
      projectSource,
      `${slug} central snapshot has drifted from its project source.`,
    );
  }
}

if (snapshotOnly) {
  console.log("Validated the deployable snapshot structure for 3 flagship projects.");
  process.exit(0);
}

const learning = snapshot["learning-analytics"];
const learningRoot = path.join(workspaceRoot, "learning-analytics");
const learningAudit = await readJson(learningRoot, "reports", "source-audit.json");
const learningRun = await readJson(learningRoot, "reports", "model-run.json");
const learningReadme = await readFile(path.join(learningRoot, "README.md"), "utf8");
const learningFindings = await readFile(path.join(learningRoot, "reports", "findings.md"), "utf8");
const learningOutcomes = parseCsv(await readFile(path.join(learningRoot, "reports", "tables", "outcome_distribution.csv"), "utf8"));
const learningMetrics = parseCsv(await readFile(path.join(learningRoot, "reports", "tables", "model_metrics.csv"), "utf8"));
const assessmentPatterns = parseCsv(await readFile(path.join(learningRoot, "reports", "tables", "assessment_patterns.csv"), "utf8"));
const thresholdRows = parseCsv(await readFile(path.join(learningRoot, "reports", "tables", "threshold_analysis.csv"), "utf8"));
const withdrawalRows = parseCsv(await readFile(path.join(learningRoot, "reports", "tables", "withdrawal_model_metrics.csv"), "utf8"));
const selectedLearning = learningMetrics.find(
  (row) => row.model === "calibrated_logistic_regression" && row.split === "test",
);
const boostedLearning = learningMetrics.find(
  (row) => row.model === "gradient_boosted_tree" && row.split === "test",
);
const selectedThreshold = thresholdRows.find((row) => Number(row.threshold) === 0.5);
const withdrawalTest = withdrawalRows.find(
  (row) => row.model === "withdrawal_logistic_regression" && row.split === "test",
);
const withdrawnOutcome = learningOutcomes.find((row) => row.final_result === "Withdrawn");
const missingRates = assessmentPatterns.map((row) => Number(row.missing_rate));
assert.equal(fact(learning, "course_attempts"), learningAudit.calculated_scale.student_module_attempts);
assert.equal(fact(learning, "withdrawal_attempts"), Number(withdrawnOutcome.attempts));
assertClose(fact(learning, "withdrawal_rate"), Number(withdrawnOutcome.attempts) / fact(learning, "course_attempts"), "learning withdrawal rate");
assert.equal(fact(learning, "weekly_clicks_week_2"), 70);
assert.equal(fact(learning, "weekly_clicks_week_12"), 18.5);
assert.equal(fact(learning, "withdrawal_clicks_12_weeks_before"), 26);
assert.equal(fact(learning, "withdrawal_clicks_1_week_before"), 10);
assertClose(fact(learning, "missing_submission_rate_min"), Math.min(...missingRates), "learning missing-submission minimum");
assertClose(fact(learning, "missing_submission_rate_max"), Math.max(...missingRates), "learning missing-submission maximum");
assert.equal(learning.target.definition, learningRun.target);
assert.equal(fact(learning, "test_snapshots"), Number(selectedLearning.n));
assertClose(fact(learning, "test_prevalence"), Number(selectedLearning.prevalence), "learning prevalence");
assertClose(fact(learning, "selected_precision"), Number(selectedThreshold.precision), "learning precision");
assertClose(fact(learning, "selected_recall"), Number(selectedThreshold.recall), "learning recall");
assertClose(fact(learning, "selected_flag_rate"), Number(selectedThreshold.flag_rate), "learning flag rate");
assert.equal(fact(learning, "median_lead_days"), Number(selectedThreshold.median_true_alert_lead_days));
assertClose(fact(learning, "withdrawal_model_pr_auc"), Number(withdrawalTest.pr_auc), "withdrawal PR AUC");
assertClose(fact(learning, "withdrawal_28d_prevalence"), Number(withdrawalTest.prevalence), "withdrawal 28-day prevalence");
assertClose(fact(learning, "withdrawal_28d_flag_rate"), Number(withdrawalTest.flag_rate), "withdrawal 28-day flag rate");
assertClose(fact(learning, "withdrawal_28d_precision"), Number(withdrawalTest.precision), "withdrawal 28-day precision");
assertClose(fact(learning, "withdrawal_28d_recall"), Number(withdrawalTest.recall), "withdrawal 28-day recall");
assert.ok(
  learning.modelExplanation.strongestRanking.includes(Number(boostedLearning.pr_auc).toFixed(3)),
  "Learning strongest-ranking explanation has drifted from the executed boosted-tree PR AUC.",
);
assert.ok(
  learning.modelExplanation.bestProbabilities.includes(Number(boostedLearning.brier).toFixed(3)),
  "Learning probability explanation has drifted from the executed boosted-tree Brier score.",
);
assert.ok(
  learning.modelExplanation.thresholdExample.includes(Number(selectedThreshold.precision).toLocaleString("en-US", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 })),
  "Learning threshold explanation has drifted from executed precision.",
);
for (const fragment of [
  "10,156 of 32,593",
  "Typical weekly clicks fell from 70 in week 2 to 18.5 in week 12",
  "from 26 twelve weeks before the",
  "10 one week before it",
  "14.7% to 56.5%",
]) {
  assert.ok(
    learningReadme.includes(fragment) || learningFindings.includes(fragment),
    `Learning report is missing verified fragment: ${fragment}`,
  );
}
assert.ok(
  learning.openingFinding.decision.includes("never automatically grade, rank, discipline, surveil, or deny an opportunity"),
  "Learning opening finding must preserve the automated-decision boundary.",
);

const product = snapshot["product-analytics"];
const productRoot = path.join(workspaceRoot, "product-analytics-ga4");
const productStatus = await readJson(productRoot, "reports", "execution-status.json");
const productFindings = await readFile(path.join(productRoot, "reports", "findings-report.md"), "utf8");
assert.equal(product.modelExplanation.kind, "non-predictive");
assert.equal(product.data.period, `${productStatus.verified_external_metadata.documented_start_date} through ${productStatus.verified_external_metadata.documented_end_date}`);
assert.equal(fact(product, "product_view_sessions"), 77020);
assert.equal(fact(product, "cart_sessions"), 15167);
assert.equal(fact(product, "checkout_sessions"), 5416);
assertClose(fact(product, "product_view_rate"), 77020 / 360129, "product view rate", 1e-6);
assertClose(fact(product, "cart_rate"), 15167 / 77020, "product cart rate");
assertClose(fact(product, "checkout_rate"), 5416 / 15167, "product checkout rate");
for (const fragment of [
  "**360,129** eligible reconstructed sessions",
  "**77,020 of 360,129 eligible sessions (21.4%)**",
  "**15,167 of 77,020 sessions (19.7%)**",
  "**5,416 of 15,167 sessions (35.7%)**",
  "**2,834 of 5,416 sessions (52.3%)**",
  "**10,746 of 250,712 observable pseudonymous IDs (4.29%)**",
  "**4,452** transactions",
  "**$307,707**",
  "**$69.12**",
  "across **4,034 sessions**",
  "**235 sessions** contained multiple transactions",
  "**1,632 transactions** appeared outside the complete strict path",
  "**0.68%** on a first session",
  "**1.90%** on a second",
  "**3.23%** on a third",
  "**51.5%**",
  "**56.6%**",
  "**2,938** eligible checkout sessions",
  "about **87 days**",
]) {
  assert.ok(productFindings.includes(fragment), `Product report is missing verified fragment: ${fragment}`);
}
assert.equal(fact(product, "transaction_sessions"), 4034);
assert.equal(fact(product, "multi_transaction_sessions"), 235);
assert.equal(fact(product, "transactions_outside_strict_path"), 1632);
assert.equal(fact(product, "observed_average_order_value"), 69.12);
assert.equal(fact(product, "checkout_experiment_required_sessions"), 2938);
assert.equal(fact(product, "checkout_experiment_days_15pct_lift"), 39);
assert.ok(
  product.openingFinding.decision.includes("do not launch the checkout experiment as scoped"),
  "Product opening finding must preserve the experiment-feasibility decision.",
);

const mental = snapshot["mental-health-treatment-analytics"];
const mentalRoot = path.join(workspaceRoot, "mental-health-treatment-analytics");
const mentalAnalysis = await readJson(mentalRoot, "reports", "analysis-results.json");
const mentalModel = await readJson(mentalRoot, "reports", "model-results.json");
const mentalAudit = await readJson(mentalRoot, "reports", "source-audit.json");
const mentalFinding = (key) => {
  const match = mentalAnalysis.findings.find((item) => item.key === key);
  assert.ok(match, `Mental-health output is missing ${key}.`);
  return match;
};
assert.equal(fact(mental, "panel_participants"), mentalAudit.counts.longitudinal_people);
assert.equal(fact(mental, "repeated_k6_adults"), mentalFinding("baseline_elevated_k6").unweighted_n);
assertClose(fact(mental, "baseline_elevated_k6"), mentalFinding("baseline_elevated_k6").estimate, "baseline K6");
assertClose(fact(mental, "persistent_elevated_k6"), mentalFinding("persistent_elevated_k6").estimate, "persistent K6");
assertClose(fact(mental, "treatment_among_elevated_k6"), mentalFinding("treatment_among_elevated_k6").estimate, "recorded treatment");
assertClose(fact(mental, "activity_limit_persistent"), mentalFinding("activity_limit_persistent_k6").estimate, "persistent limitation");
assertClose(fact(mental, "activity_limit_nonpersistent"), mentalFinding("activity_limit_nonpersistent_k6").estimate, "nonpersistent limitation");
assertClose(fact(mental, "mean_k6_change"), mentalFinding("mean_k6_change").estimate, "mean K6 change");
assertClose(fact(mental, "observed_fill_continuation"), mentalFinding("observed_fill_continuation").estimate, "observed fill continuation");
assertClose(fact(mental, "delayed_care_elevated_k6"), mentalFinding("delayed_care_elevated_k6").estimate, "delayed care elevated K6");
assert.equal(mental.target.definition, mentalModel.target);
assert.equal(mental.selectedModel.name, "two-level baseline K6 rule");
assertClose(mental.selectedModel.testPrAuc, mentalModel.metrics.k6_rule_baseline.pr_auc, "mental model PR AUC");
assertClose(mental.selectedModel.testBrier, mentalModel.metrics.k6_rule_baseline.brier, "mental model Brier");
assertClose(fact(mental, "persistence_logistic_pr_auc"), mentalModel.metrics.regularized_logistic.pr_auc, "mental logistic PR AUC");
assertClose(fact(mental, "persistence_k6_rule_brier"), mentalModel.metrics.k6_rule_baseline.brier, "mental K6 rule Brier");
assert.ok(
  mental.modelExplanation.strongestRanking.includes(
    mentalModel.metrics.regularized_logistic.pr_auc.toFixed(3),
  ),
  "Mental-health strongest-ranking explanation has drifted from logistic PR AUC.",
);
assert.ok(
  mental.modelExplanation.bestProbabilities.includes(
    mentalModel.metrics.k6_rule_baseline.brier.toFixed(3),
  ),
  "Mental-health probability explanation has drifted from the K6-rule Brier score.",
);
assert.ok(
  mental.modelExplanation.thresholdExample.includes(mentalModel.decision_threshold.toFixed(3)),
  "Mental-health threshold explanation has drifted from the executed cutoff.",
);
assert.ok(
  mental.openingFinding.limitation.includes("screening measure rather than a diagnosis"),
  "Mental-health opening finding must preserve the screening-measure boundary.",
);
assert.ok(
  mental.openingFinding.limitation.includes("does not establish that distress or treatment caused"),
  "Mental-health opening finding must preserve the no-causal-effect boundary.",
);

console.log("Validated 3 public summaries against project sources and committed analytical outputs.");
