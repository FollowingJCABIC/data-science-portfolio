import assert from "node:assert/strict";

const baseUrl = (process.argv[2] || process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:4173").replace(/\/$/, "");

const routes = [
  "/",
  "/data-science",
  "/data-science/glossary",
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
  "/personal-projects",
  "/personal-projects/from-search-to-hire",
  "/personal-projects/faith-family-civic-life",
  "/teaching",
  "/mathematics",
  "/tutoring",
  "/about",
  "/contact",
  "/data",
  "/math",
  "/articles",
];

for (const route of routes) {
  const response = await fetch(`${baseUrl}${route}`, { redirect: "follow" });
  assert.equal(response.status, 200, `${route} returned ${response.status}`);
  const text = await response.text();
  assert.ok(text.includes('id="root"'), `${route} did not return the SPA shell.`);
}

const dashboardResponse = await fetch(`${baseUrl}/dashboards/learning-analytics/full-analysis`);
assert.equal(dashboardResponse.status, 200, "learning analytics full-analysis dashboard did not load");

console.log(`Checked ${routes.length} SPA routes plus the local learning dashboard at ${baseUrl}.`);
