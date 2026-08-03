# Data Science Portfolio

This repository is the clean public portfolio for Jose Gabriel Chavez's data-science and quantitative work.

It was separated from a larger mixed website so the deployable project contains only public portfolio pages, public assets, validation scripts, and static dashboards. It intentionally excludes private authentication, school tools, protected app bundles, article-library code, local data stores, temporary output, and build artifacts.

## Public Routes

- `/`
- `/data-science`
- `/data-science/glossary`
- `/data-science/learning-analytics`
- `/data-science/learning-analytics/disengagement`
- `/data-science/learning-analytics/assessment-risk`
- `/data-science/learning-analytics/withdrawal-forecast`
- `/data-science/learning-analytics/data-methods`
- `/data-science/learning-analytics/limits`
- `/data-science/product-analytics`
- `/data-science/product-analytics/funnel`
- `/data-science/product-analytics/retention`
- `/data-science/product-analytics/revenue`
- `/data-science/product-analytics/experiment`
- `/data-science/product-analytics/data-methods`
- `/data-science/product-analytics/limits`
- `/data-science/mental-health-treatment-analytics`
- `/data-science/mental-health-treatment-analytics/distress-over-time`
- `/data-science/mental-health-treatment-analytics/recorded-care`
- `/data-science/mental-health-treatment-analytics/functioning-access`
- `/data-science/mental-health-treatment-analytics/persistence-model`
- `/data-science/mental-health-treatment-analytics/survey-methods`
- `/data-science/mental-health-treatment-analytics/limits`
- `/personal-projects`
- `/personal-projects/from-search-to-hire`
- `/personal-projects/faith-family-civic-life`
- `/teaching`
- `/mathematics`
- `/tutoring`
- `/about`
- `/contact`

## Validation

```bash
npm install
npm test
npm run build
```

The build checks the deployable public summaries, project-network route map, public/private boundary, and common secret patterns before producing the Vite build.
