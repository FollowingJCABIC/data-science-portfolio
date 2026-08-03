import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const portfolioRoot = path.resolve(here, "..");
const workspaceRoot = path.resolve(portfolioRoot, "..");
const projects = [
  ["learning-analytics", "learning-analytics"],
  ["product-analytics", "product-analytics-ga4"],
  ["mental-health-treatment-analytics", "mental-health-treatment-analytics"],
];

const snapshot = {};

for (const [slug, directory] of projects) {
  const sourcePath = path.join(workspaceRoot, directory, "reports", "public-summary.json");
  const summary = JSON.parse(await readFile(sourcePath, "utf8"));
  if (summary.slug !== slug) {
    throw new Error(`${sourcePath} declares slug ${summary.slug}; expected ${slug}.`);
  }
  snapshot[slug] = summary;
}

const outputPath = path.join(portfolioRoot, "src", "content", "flagshipPublicSummaries.json");
await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
console.log(`Updated ${path.relative(portfolioRoot, outputPath)} from ${projects.length} project summaries.`);
