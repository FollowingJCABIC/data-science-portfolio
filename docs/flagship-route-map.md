# Flagship project route map

This is the internal route inventory for the three guided data-science project
networks on the public portfolio. The site uses clean React Router routes; old
`#/...` bookmarks are migrated to clean paths in `src/main.jsx`.

## Deployment and routing

- Central site: `https://website-react-fbd.vercel.app`
- Local source: `Website-React-FBD`
- Framework: Vite and React
- Router: React Router `BrowserRouter`
- Direct route support: `vercel.json` rewrites `/data-science` and
  `/data-science/:path*` to `/index.html`.
- Full-analysis support: existing dashboard URLs remain preserved through
  redirects or rewrites.

## Shared visitor journey

1. Landing page: `/data-science`
2. Project overview: one standalone page with the question, finding, evidence,
   implication, limitation, visual guide, and supporting-page guide.
3. Supporting pages: one substantial question per page.
4. Technical review: complete analysis, methods documentation, and repository.

## Learning analytics

| Route or surface | Purpose |
| --- | --- |
| `/data-science/learning-analytics` | Overview of disengagement, the limited assessment-warning signal, and responsible human review. |
| `/data-science/learning-analytics/disengagement` | Descriptive participation, missing work, course context, and recorded withdrawal. |
| `/data-science/learning-analytics/assessment-risk` | Weekly next-assessment warning, threshold behavior, precision, recall, workload, and lead time. |
| `/data-science/learning-analytics/withdrawal-forecast` | Rejected 28-day withdrawal forecast and false-alert burden. |
| `/data-science/learning-analytics/data-methods` | OULAD SQL architecture, weekly snapshots, temporal split, Python modeling, and reproducibility. |
| `/data-science/learning-analytics/limits` | Responsible-use limits, prohibited automated uses, and validation boundaries. |
| `https://website-react-fbd.vercel.app/dashboards/learning-analytics/full-analysis` | Complete analytical report copied into the central site. |
| `https://github.com/FollowingJCABIC/learning-analytics-oulad` | Source repository, SQL, Python, reports, and documentation. |
| `https://github.com/FollowingJCABIC/learning-analytics-oulad/blob/main/docs/methodology.md` | Technical methods. |

Legacy `/dashboards/learning-analytics`, `/dashboards/learning-analytics/`,
and `/dashboards/learning-analytics/index.html` redirect to the complete
analysis route.

## Product analytics

| Route or surface | Purpose |
| --- | --- |
| `/data-science/product-analytics` | Overview of the ecommerce journey, upstream discovery priority, and checkout-test feasibility. |
| `/data-science/product-analytics/funnel` | Strict ordered funnel, denominators, and where sessions left the path. |
| `/data-science/product-analytics/retention` | Week-one return behavior and first-, second-, and third-observed session purchase rates. |
| `/data-science/product-analytics/revenue` | Transaction grain, revenue reconciliation, multi-transaction sessions, and average order value. |
| `/data-science/product-analytics/experiment` | Desktop checkout sample-size and duration check under stated assumptions. |
| `/data-science/product-analytics/data-methods` | GA4 event modeling, BigQuery SQL, session reconstruction, marts, validation, and Python checks. |
| `/data-science/product-analytics/limits` | Public-sample, causality, acquisition, margin, lifetime-value, and current-store limits. |
| `https://product-analytics-ga4.vercel.app/full-analysis` | Complete analytical report from the standalone project. |
| `https://github.com/FollowingJCABIC/product-analytics-ga4` | Source repository, BigQuery SQL, Python, reports, and documentation. |
| `https://github.com/FollowingJCABIC/product-analytics-ga4/blob/main/docs/methodology.md` | Technical methods. |

Legacy central dashboard routes under `/dashboards/product-analytics` redirect
to the standalone complete analysis.

## Mental health treatment analytics

| Route or surface | Purpose |
| --- | --- |
| `/data-science/mental-health-treatment-analytics` | Overview of repeated K6 distress, persistence, recorded care, functioning, and observational limits. |
| `/data-science/mental-health-treatment-analytics/distress-over-time` | Longitudinal K6 movement, project threshold, persistence, and why the mean is incomplete. |
| `/data-science/mental-health-treatment-analytics/recorded-care` | Psychiatric fills, condition-linked visits, continuation, delayed care, and record boundaries. |
| `/data-science/mental-health-treatment-analytics/functioning-access` | Persistent distress, later activity limitation, access context, and noncausal interpretation. |
| `/data-science/mental-health-treatment-analytics/persistence-model` | Exploratory persistence prediction and why it is not a clinical tool. |
| `/data-science/mental-health-treatment-analytics/survey-methods` | MEPS Panel 27 files, person-level aggregation, survey weights, design variables, and eligible populations. |
| `/data-science/mental-health-treatment-analytics/limits` | Diagnosis, adherence, treatment-effect, insurance, risk-display, and external-validation boundaries. |
| `https://mental-health-treatment-analytics.vercel.app/full-analysis` | Complete analytical report from the standalone project. |
| `https://github.com/FollowingJCABIC/mental-health-treatment-analytics` | Source repository, SQL, Python, survey reports, model outputs, and documentation. |
| `https://github.com/FollowingJCABIC/mental-health-treatment-analytics/blob/main/docs/methodology.md` | Technical methods. |

Legacy central dashboard routes under
`/dashboards/mental-health-treatment-analytics` redirect to the standalone
complete analysis.

## Content ownership

- Each project repository owns `reports/public-summary.json`.
- The central portfolio consumes `src/content/flagshipPublicSummaries.json`, a
  build-time snapshot of those three files.
- `npm run sync:flagship-summaries` refreshes the central snapshot.
- `npm run validate:flagship-summaries` compares the central snapshot with the
  source project summaries and validates key facts against committed outputs.
- `npm run validate:flagship-snapshot` validates the deployable snapshot when
  sibling repositories are unavailable.
- `npm run validate:project-networks` checks the required route map, project
  fact references, clean-route rewrites, hash compatibility, and analytics event
  vocabulary.
