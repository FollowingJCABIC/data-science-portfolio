import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

async function readText(...parts) {
  return readFile(path.join(root, ...parts), "utf8");
}

async function readJson(...parts) {
  return JSON.parse(await readText(...parts));
}

const requiredRoutes = [
  "/data-science",
  "/data-science/learning-analytics",
  "/data-science/learning-analytics/disengagement",
  "/data-science/learning-analytics/assessment-risk",
  "/data-science/learning-analytics/withdrawal-forecast",
  "/data-science/learning-analytics/data-methods",
  "/data-science/learning-analytics/limits",
  "/data-science/product-analytics",
  "/data-science/product-analytics/funnel",
  "/data-science/product-analytics/retention",
  "/data-science/product-analytics/revenue",
  "/data-science/product-analytics/experiment",
  "/data-science/product-analytics/data-methods",
  "/data-science/product-analytics/limits",
  "/data-science/mental-health-treatment-analytics",
  "/data-science/mental-health-treatment-analytics/distress-over-time",
  "/data-science/mental-health-treatment-analytics/recorded-care",
  "/data-science/mental-health-treatment-analytics/functioning-access",
  "/data-science/mental-health-treatment-analytics/persistence-model",
  "/data-science/mental-health-treatment-analytics/survey-methods",
  "/data-science/mental-health-treatment-analytics/limits",
];

const requiredEvents = [
  "page_view",
  "project_card_opened",
  "project_subpage_opened",
  "project_nav_clicked",
  "project_overview_returned",
  "previous_page_clicked",
  "next_page_clicked",
  "full_analysis_opened",
  "repository_opened",
  "technical_methods_opened",
  "resume_opened",
  "contact_opened",
  "outbound_project_link",
  "scroll_depth_reached",
];

const projectRoutePatterns = [
  'PROJECT_NETWORK_SLUGS',
  '"learning-analytics"',
  '"product-analytics"',
  '"mental-health-treatment-analytics"',
  "projectNetworkElement(slug, pageSlug)",
  "<ProjectNetworkPage projectSlug={projectSlug} />",
];

const bannedPhrases = [
  "leveraged data",
  "unlocked actionable insights",
  "utilized advanced analytics",
  "drove business value",
  "end-to-end solution",
  "robust framework",
  "cutting-edge model",
  "seamlessly integrated",
  "data-driven decision-making",
];

const [
  networksSource,
  overviewSource,
  appSource,
  analyticsSource,
  trackerSource,
  mainSource,
  vercelConfig,
  summaries,
] = await Promise.all([
  readText("src", "content", "projectNetworks.js"),
  readText("src", "pages", "DataScienceOverview.jsx"),
  readText("src", "App.jsx"),
  readText("src", "lib", "portfolioAnalytics.js"),
  readText("src", "components", "portfolio", "PageAnalyticsTracker.jsx"),
  readText("src", "main.jsx"),
  readJson("vercel.json"),
  readJson("src", "content", "flagshipPublicSummaries.json"),
]);

for (const route of requiredRoutes) {
  if (route === "/data-science") {
    assert.ok(
      appSource.includes('segments[0] === "data-science"') && appSource.includes("<DataScienceOverview />"),
      "App.jsx is missing the data-science landing route.",
    );
    continue;
  }
  assert.ok(networksSource.includes(`route: "${route}"`), `Project networks content is missing ${route}.`);
}

for (const pattern of projectRoutePatterns) {
  assert.ok(appSource.includes(pattern), `App.jsx is missing route pattern ${pattern}.`);
}

assert.ok(
  vercelConfig.rewrites?.some((rewrite) => rewrite.source === "/data-science/:path*" && rewrite.destination === "/index.html"),
  "vercel.json must rewrite direct data-science subpage loads to the SPA entrypoint.",
);

assert.ok(
  mainSource.includes('window.location.hash.startsWith("#/")'),
  "Hash-route compatibility migration is missing from src/main.jsx.",
);

assert.ok(
  appSource.includes("<PageAnalyticsTracker />"),
  "App.jsx must render PageAnalyticsTracker inside BrowserRouter.",
);
assert.ok(
  trackerSource.includes('trackPortfolioEvent("page_view"'),
  "PageAnalyticsTracker must send SPA page-view events.",
);

for (const eventName of requiredEvents) {
  assert.ok(analyticsSource.includes(`"${eventName}"`), `Analytics allowlist is missing ${eventName}.`);
}

const factsByProject = Object.fromEntries(
  Object.entries(summaries).map(([slug, summary]) => [
    slug,
    new Set(summary.keyFacts.map((fact) => fact.id)),
  ]),
);

for (const match of networksSource.matchAll(/\bmetric\(\s*"([^"]+)"\s*,\s*"([^"]+)"/g)) {
  const [, projectSlug, factId] = match;
  assert.ok(factsByProject[projectSlug]?.has(factId), `${projectSlug} is missing referenced fact ${factId}.`);
}

for (const match of networksSource.matchAll(/\b(?:rangeMetric|combinedMetric)\(\s*"([^"]+)"\s*,\s*\[([^\]]+)\]/g)) {
  const [, projectSlug, factList] = match;
  for (const factIdMatch of factList.matchAll(/"([^"]+)"/g)) {
    const factId = factIdMatch[1];
    assert.ok(factsByProject[projectSlug]?.has(factId), `${projectSlug} is missing referenced fact ${factId}.`);
  }
}

const prose = `${networksSource}\n${overviewSource}`.toLowerCase();
for (const phrase of bannedPhrases) {
  assert.ok(!prose.includes(phrase), `Portfolio prose contains banned phrase: ${phrase}`);
}

console.log(`Validated ${requiredRoutes.length} data-science project routes and ${requiredEvents.length} analytics events.`);
