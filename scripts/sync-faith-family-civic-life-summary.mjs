import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const portfolioRoot = resolve(scriptDirectory, "..");
const projectRoot = process.env.FAITH_FAMILY_CIVIC_LIFE_ROOT
  ? resolve(process.env.FAITH_FAMILY_CIVIC_LIFE_ROOT)
  : resolve(portfolioRoot, "../faith-family-civic-life");
const sourcePath = resolve(projectRoot, "reports/public-summary.json");
const releaseSourcePath = resolve(
  projectRoot,
  "artifacts/public-data/gss-release-1.json",
);
const tableSourcePath = resolve(
  projectRoot,
  "artifacts/tables/gss-release-1-estimates.csv",
);
const snapshotPath = resolve(
  portfolioRoot,
  "src/content/faithFamilyCivicLifePublicSummary.json",
);
const releaseSnapshotPath = resolve(
  portfolioRoot,
  "src/content/faithFamilyCivicLifeRelease.json",
);
const publicDownloadDirectory = resolve(
  portfolioRoot,
  "public/downloads/data-science/faith-family-civic-life",
);
const snapshotOnly = process.argv.includes("--snapshot-only");
const validateOnly = process.argv.includes("--validate-only");

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function validateSummary(summary, label) {
  const errors = [];
  if (summary.projectSlug !== "faith-family-civic-life") {
    errors.push("projectSlug must be faith-family-civic-life");
  }
  if (summary.statusStage !== "initial_findings") {
    errors.push("the current statusStage must be initial_findings");
  }
  if (summary.statusLabel !== "Initial empirical study completed") {
    errors.push("the findings status label is incorrect");
  }
  if (summary.publicClaimsBlocked) {
    errors.push("validated initial findings must be public");
  }
  if (!Array.isArray(summary.findings) || summary.findings.length < 4) {
    errors.push("the initial release requires at least four findings");
  }
  if (!Array.isArray(summary.dataSources) || summary.dataSources.length !== 5) {
    errors.push("all five source modules must remain in the public summary");
  }
  if (summary.predictiveModel?.used !== false) {
    errors.push("the descriptive release must not claim a predictive model");
  }
  if (summary.analysisRelease?.questionsEvaluated < 6) {
    errors.push("the initial release requires at least six evaluated questions");
  }
  if (errors.length) {
    throw new Error(`${label} is invalid:\n- ${errors.join("\n- ")}`);
  }
}

function validateRelease(release, label) {
  const errors = [];
  if (release.status !== "Initial empirical study completed") {
    errors.push("the release status is incorrect");
  }
  if (!Array.isArray(release.questions) || release.questions.length < 6) {
    errors.push("at least six questions are required");
  }
  if (!Array.isArray(release.headlineFindings) || release.headlineFindings.length < 4) {
    errors.push("at least four headline findings are required");
  }
  for (const question of release.questions || []) {
    if (!question.answer || !question.population || !question.period) {
      errors.push(`question ${question.id || "unknown"} is missing public context`);
    }
    if (!Array.isArray(question.measures) || question.measures.length === 0) {
      errors.push(`question ${question.id || "unknown"} has no estimates`);
    }
  }
  if (errors.length) {
    throw new Error(`${label} is invalid:\n- ${errors.join("\n- ")}`);
  }
}

if (snapshotOnly) {
  if (!existsSync(snapshotPath) || !existsSync(releaseSnapshotPath)) {
    throw new Error("Faith project portfolio snapshots are missing.");
  }
  validateSummary(readJson(snapshotPath), "Portfolio snapshot");
  validateRelease(readJson(releaseSnapshotPath), "Portfolio release snapshot");
  console.log("Faith, Family, Civic Life empirical snapshots contain validated findings.");
  process.exit(0);
}

if (!existsSync(sourcePath) || !existsSync(releaseSourcePath)) {
  throw new Error(
    `Standalone evidence artifacts are missing from ${projectRoot}\n` +
      "Connect the external project drive or set FAITH_FAMILY_CIVIC_LIFE_ROOT.",
  );
}

const source = readJson(sourcePath);
const releaseSource = readJson(releaseSourcePath);
validateSummary(source, "Standalone public summary");
validateRelease(releaseSource, "Standalone empirical release");

if (validateOnly) {
  if (!existsSync(snapshotPath) || !existsSync(releaseSnapshotPath)) {
    throw new Error("Faith project portfolio snapshots are missing.");
  }
  const snapshot = readJson(snapshotPath);
  const releaseSnapshot = readJson(releaseSnapshotPath);
  validateSummary(snapshot, "Portfolio snapshot");
  validateRelease(releaseSnapshot, "Portfolio release snapshot");
  if (JSON.stringify(source) !== JSON.stringify(snapshot)) {
    throw new Error(
      "Portfolio snapshot differs from the standalone public summary. " +
      "Run `npm run sync:faith-family-civic-life`.",
    );
  }
  if (JSON.stringify(releaseSource) !== JSON.stringify(releaseSnapshot)) {
    throw new Error(
      "Portfolio empirical release differs from the standalone artifact. " +
        "Run `npm run sync:faith-family-civic-life`.",
    );
  }
  console.log("Faith, Family, Civic Life snapshot matches the standalone project.");
  process.exit(0);
}

writeFileSync(snapshotPath, `${JSON.stringify(source, null, 2)}\n`);
writeFileSync(
  releaseSnapshotPath,
  `${JSON.stringify(releaseSource, null, 2)}\n`,
);
mkdirSync(publicDownloadDirectory, { recursive: true });
copyFileSync(
  releaseSourcePath,
  resolve(publicDownloadDirectory, "gss-release-1.json"),
);
copyFileSync(
  tableSourcePath,
  resolve(publicDownloadDirectory, "gss-release-1-estimates.csv"),
);
const digest = createHash("sha256").update(JSON.stringify(source)).digest("hex");
console.log(
  `Synced Faith, Family, Civic Life empirical release (${digest.slice(0, 12)}).`,
);
