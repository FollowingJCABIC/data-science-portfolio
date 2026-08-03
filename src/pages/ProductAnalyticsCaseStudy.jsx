import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import TechnicalTerm from "../components/TechnicalTerm.jsx";
import OpeningFinding from "../components/portfolio/OpeningFinding.jsx";
import ProjectOverviewActions from "../components/portfolio/ProjectOverviewActions.jsx";
import summaries from "../content/flagshipPublicSummaries.json";

const summary = summaries["product-analytics"];

export default function ProductAnalyticsCaseStudy() {
  return (
    <article className="project-overview project-overview-product">
      <PageMeta
        title="Product Analytics Project | Jose Gabriel Chavez"
        description="A GA4 ecommerce investigation of the ordered purchase funnel, experiment feasibility, retention, and revenue reconciliation."
        canonical="https://website-react-fbd.vercel.app/data-science/product-analytics"
      />

      <header className="project-overview-hero product-story-hero">
        <Link className="portfolio-back-link" to="/data-science">
          Back to all data projects
        </Link>
        <div className="case-hero-grid product-hero-grid">
          <div className="case-hero-copy">
            <p className="portfolio-eyebrow">Product analytics · GA4 ecommerce</p>
            <h1>The measured funnel shifted the investigation upstream.</h1>
            <div className="project-overview-lead project-domain-introduction">
              <p>
                I began with a product question: where does the measured purchase
                journey lose the most <TechnicalTerm id="session">sessions</TechnicalTerm>?
                I defined an eligible session as a reconstructed visit with the
                required user and session identifiers, then counted product view, cart,
                checkout, and purchase only when each earlier stage appeared in order.
                The data can show where the recorded path thinned; it cannot tell
                whether the reason was visitor intent, navigation, or instrumentation.
              </p>
            </div>
            <p className="project-hero-data-line">
              4,295,584 public GA4 events across 92 days · BigQuery SQL, Python,
              revenue checks, and experiment sizing
            </p>
            <ProjectOverviewActions summary={summary} />
          </div>

          <OpeningFinding summary={summary} variant="product" />

          <figure className="product-hero-figure">
            <img
              src="/images/data-science/product-analytics/ordered-session-funnel.png"
              alt="Ordered funnel from 360,129 eligible sessions to 77,020 product views, 15,167 carts, 5,416 checkouts, and 2,834 purchasing sessions."
            />
            <figcaption>
              Each later stage includes only sessions that completed every required
              earlier stage in order.
            </figcaption>
          </figure>
        </div>
      </header>

      <section
        className="project-overview-band product-priority"
        aria-labelledby="product-priority-title"
      >
        <div>
          <p className="portfolio-eyebrow">Question investigated</p>
          <h2 id="product-priority-title">
            Where does the measured purchase journey lose the most sessions?
          </h2>
        </div>
        <div>
          <p>
            Product view appeared in 21.4% of eligible reconstructed sessions. Of the
            5,416 sessions that completed every earlier stage and reached checkout,
            52.3% went on to record a purchase. The ordered funnel therefore directed
            the first investigation toward landing context, navigation, and the
            measurement of product discovery.
          </p>
          <p>
            An absent product-view event does not prove abandonment or a failed page.
            Some sessions may have served another purpose, and missing or inconsistent
            instrumentation can also remove a stage from the observed path.
          </p>
          <div className="product-question-follow-up">
            <p className="portfolio-eyebrow">Question that became more important</p>
            <h3>Why did so few eligible sessions record a product view?</h3>
            <p>
              The next investigation should separate sessions by entry context and
              campaign, inspect the pages that precede product view, and confirm that
              discovery events are recorded consistently. That would help distinguish
              visitor intent, navigation problems, and measurement gaps before a
              product change is proposed.
            </p>
          </div>
        </div>
      </section>

      <section
        className="project-overview-section product-funnel-construction"
        aria-labelledby="product-funnel-title"
      >
        <div className="product-observation-layout">
          <header>
            <p className="portfolio-eyebrow">Reconstructing an ordered funnel</p>
            <h2 id="product-funnel-title">
              I defined the unit, identity rules, and event order before calculating{" "}
              <TechnicalTerm id="conversion">conversion</TechnicalTerm>.
            </h2>
            <p>
              One source row is one recorded event, such as a page view, product view,
              cart action, checkout, or purchase. Event parameters and product arrays
              are nested inside those rows. I grouped events into{" "}
              <TechnicalTerm id="session">sessions</TechnicalTerm> only when a
              pseudonymous user ID and recorded session ID were both present.
            </p>
            <p>
              A strict <TechnicalTerm id="funnel">funnel</TechnicalTerm> session then
              had to record product view, cart, checkout, and purchase in order. This
              prevents a later purchase event from being counted as though every
              earlier step had been observed.
            </p>
          </header>
          <ol className="product-funnel-steps" aria-label="Strict ordered funnel stages">
            <li><strong>77,020</strong><span>recorded a product view</span></li>
            <li><strong>15,167</strong><span>then added a product to cart</span></li>
            <li><strong>5,416</strong><span>then began checkout</span></li>
            <li><strong>2,834</strong><span>then recorded a purchase</span></li>
          </ol>
        </div>
      </section>

      <section
        className="project-overview-band product-experiment-decision"
        aria-labelledby="product-experiment-title"
      >
        <div className="product-experiment-number" aria-label="Estimated experiment duration">
          <strong>87</strong>
          <span>days</span>
          <p>at the observed desktop checkout traffic</p>
        </div>
        <div>
          <p className="portfolio-eyebrow">Why the obvious experiment was not immediately useful</p>
          <h2 id="product-experiment-title">
            The proposed checkout effect required nearly the full source window.
          </h2>
          <p>
            Desktop checkout had a 51.5% completion{" "}
            <TechnicalTerm id="baseline">baseline</TechnicalTerm>. A 10% relative lift
            would move that rate to about 56.6%. Under a two-sided test with 5%
            significance, 80% power, equal assignment, and full capture, the test
            would require 2,938 eligible checkout sessions.
          </p>
          <p>
            At 33.8 eligible desktop checkout sessions per day, that is roughly 87
            days. No intervention was designed and no lift was observed; this was a
            feasibility calculation. The duration made upstream investigation and a
            higher-volume product-controlled discovery change more useful next steps.
          </p>
        </div>
      </section>

      <section
        className="project-overview-section product-secondary-evidence"
        aria-labelledby="product-secondary-title"
      >
        <header>
          <p className="portfolio-eyebrow">Revenue and return behavior</p>
          <h2 id="product-secondary-title">
            Secondary views added context without changing the first priority.
          </h2>
        </header>
        <div className="product-secondary-columns">
          <div>
            <h3>Retention</h3>
            <p>
              Week-one retention was 4.29% among 250,712 pseudonymous IDs observed
              early enough for a complete follow-up week. Purchase events were more
              common in later sessions, but that association does not show that causing
              another visit would cause a purchase.
            </p>
          </div>
          <div>
            <h3>Revenue</h3>
            <p>
              The transaction table contained 4,452 unique transaction IDs across
              4,034 sessions and reconciled to $307,707. The 2,834 strict purchasing
              sessions answer a different question: they require every funnel stage to
              appear in order.
            </p>
          </div>
          <div>
            <h3>Method choice</h3>
            <p>
              There is no predictive machine learning in this project. SQL definitions,
              descriptive comparisons, revenue reconciliation, and a two-proportion
              sample-size calculation answered the decision more directly.
            </p>
          </div>
        </div>
      </section>

      <section
        className="project-overview-band product-recommendation"
        aria-labelledby="product-recommendation-title"
      >
        <div>
          <p className="portfolio-eyebrow">What I would investigate first</p>
          <h2 id="product-recommendation-title">
            Clarify landing intent and verify product-discovery measurement.
          </h2>
        </div>
        <div>
          <p>
            The next useful work would separate sessions by entry context, inspect the
            pages and campaigns that precede product view, and confirm that the
            discovery events are implemented consistently. That would turn the broad
            upstream finding into a specific, product-controlled hypothesis.
          </p>
          <p>
            The sample is historical and obfuscated. It lacks margin, campaign cost,
            inventory, full customer context, and evidence about current store
            performance. Any future recommendation must preserve the displayed
            denominators, event-order rules, complete-follow-up requirements, and
            experiment assumptions.
          </p>
        </div>
      </section>

      <section className="project-overview-skills" aria-labelledby="product-skills">
        <div>
          <p className="portfolio-eyebrow">Supporting work</p>
          <h2 id="product-skills">Queries, denominator checks, revenue logic, and test sizing</h2>
        </div>
        <ul>
          {summary.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <p>
          Review the{" "}
          <a href={summary.urls.fullAnalysis} target="_blank" rel="noreferrer">
            full analysis
          </a>{" "}
          or inspect the{" "}
          <a href={summary.urls.repository} target="_blank" rel="noreferrer">
            repository
          </a>.
        </p>
      </section>
    </article>
  );
}
