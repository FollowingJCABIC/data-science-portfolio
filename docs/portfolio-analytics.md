# Portfolio analytics

The portfolio has a small client-side analytics abstraction in
`src/lib/portfolioAnalytics.js`. It is intentionally provider-light and
privacy-conscious.

## Current provider status

No dedicated analytics provider script is committed in this repository. The
abstraction will send events if one of these globals exists at runtime:

- `window.va` for Vercel Web Analytics custom events
- `window.gtag` for Google Analytics
- `window.plausible` for Plausible

If none is present, events no-op in production. In local development,
`VITE_PORTFOLIO_ANALYTICS_DEBUG=true` prints the event name and cleaned
properties to the console.

## Event vocabulary

- `page_view`
- `project_card_opened`
- `project_subpage_opened`
- `project_nav_clicked`
- `project_overview_returned`
- `previous_page_clicked`
- `next_page_clicked`
- `full_analysis_opened`
- `repository_opened`
- `technical_methods_opened`
- `resume_opened`
- `contact_opened`
- `outbound_project_link`
- `scroll_depth_reached`

## Allowed properties

- `project`
- `page`
- `destination`
- `source`
- `depth`
- `path`
- `pageType`
- `linkType`
- `device`
- `referrerCategory`

Undefined and null values are removed. String values are truncated to 120
characters. Arbitrary URL parameters, page text, form contents, email
addresses, search terms, and health-related visitor information are not sent.

## SPA route handling

`src/components/portfolio/PageAnalyticsTracker.jsx` runs inside the React
Router tree. It emits a `page_view` event on client-side route changes, direct
loads, browser back, and browser forward. It also records scroll-depth
milestones at 25, 50, 75, and 100 percent.

## Privacy decisions

- Do Not Track is respected where the browser exposes it.
- The portfolio does not implement fingerprinting, session replay, hidden form
  capture, precise geolocation, or client-side identity enrichment.
- The code does not create its own cookies or persistent identifiers.
- If a production provider adds cookies or persistent identifiers, consent and
  disclosure requirements should be reviewed for that provider before launch.

## How to view data

Enable a provider in the hosting layer or page shell, then use that provider's
dashboard. For Vercel, enable Web Analytics for the `website-react-fbd` project
and confirm that the analytics script exposes `window.va` on the live page. The
application code is already prepared to emit custom portfolio events when that
global is available.
