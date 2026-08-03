import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const portfolioRoot = resolve(scriptDirectory, "..");
const projectRoot = process.env.FROM_SEARCH_TO_HIRE_ROOT
  ? resolve(process.env.FROM_SEARCH_TO_HIRE_ROOT)
  : resolve(portfolioRoot, "../from-search-to-hire");
const sourcePath = resolve(projectRoot, "reports/public-summary.json");
const snapshotPath = resolve(
  portfolioRoot,
  "src/content/fromSearchToHirePublicSummary.json",
);
const snapshotOnly = process.argv.includes("--snapshot-only");
const validateOnly = process.argv.includes("--validate-only");

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function validateSummary(summary, label) {
  const errors = [];
  if (summary.projectSlug !== "from-search-to-hire") {
    errors.push("projectSlug must be from-search-to-hire");
  }
  if (summary.developmentStatus !== "release_1_complete_continuing_research") {
    errors.push(
      "developmentStatus must be release_1_complete_continuing_research",
    );
  }
  if (!summary.answer || !summary.conclusion) {
    errors.push("validated answer and conclusion are required");
  }
  if (summary.predictiveModel?.used !== false) {
    errors.push("predictiveModel.used must be false for this milestone");
  }
  if (!Array.isArray(summary.verifiedKeyFacts) || summary.verifiedKeyFacts.length === 0) {
    errors.push("verifiedKeyFacts must contain generated source or pipeline facts");
  }
  if (!Array.isArray(summary.findings) || summary.findings.length < 4) {
    errors.push("findings must contain the validated descriptive results");
  }
  if (!summary.publicUrls?.fullAnalysis) {
    errors.push("the public full-analysis URL is required");
  }
  if (errors.length) {
    throw new Error(`${label} is invalid:\n- ${errors.join("\n- ")}`);
  }
}

if (snapshotOnly) {
  if (!existsSync(snapshotPath)) {
    throw new Error(`Portfolio snapshot is missing: ${snapshotPath}`);
  }
  const snapshot = readJson(snapshotPath);
  validateSummary(snapshot, "Portfolio snapshot");
  console.log("From Search to Hire portfolio snapshot contains validated findings.");
  process.exit(0);
}

if (!existsSync(sourcePath)) {
  throw new Error(
    `Standalone public summary is missing: ${sourcePath}\n` +
      "Connect the external project drive or set FROM_SEARCH_TO_HIRE_ROOT.",
  );
}

const source = readJson(sourcePath);
validateSummary(source, "Standalone public summary");

if (validateOnly) {
  if (!existsSync(snapshotPath)) {
    throw new Error(`Portfolio snapshot is missing: ${snapshotPath}`);
  }
  const snapshot = readJson(snapshotPath);
  validateSummary(snapshot, "Portfolio snapshot");
  const sourceJson = JSON.stringify(source);
  const snapshotJson = JSON.stringify(snapshot);
  if (sourceJson !== snapshotJson) {
    throw new Error(
      "Portfolio snapshot differs from the standalone public summary. " +
        "Run `npm run sync:from-search-to-hire`.",
    );
  }
  console.log("From Search to Hire portfolio snapshot matches the standalone project.");
  process.exit(0);
}

writeFileSync(snapshotPath, `${JSON.stringify(source, null, 2)}\n`);
const digest = createHash("sha256").update(JSON.stringify(source)).digest("hex");
console.log(`Synced From Search to Hire public summary (${digest.slice(0, 12)}).`);
