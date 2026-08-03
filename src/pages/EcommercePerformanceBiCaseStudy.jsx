import { useEffect, useRef, useState } from "react";
import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import TechnicalTerm from "../components/TechnicalTerm.jsx";

const TABLEAU_VIEW_URL =
  "https://public.tableau.com/views/Ecommerce_Performance_BI/ExecutiveKPIOverview";
const TABLEAU_EMBED_URL = `${TABLEAU_VIEW_URL}?:showVizHome=no&:embed=yes`;
const TABLEAU_DASHBOARD_WIDTH = 1366;
const TABLEAU_DASHBOARD_HEIGHT = 820;

const supportingViews = [
  {
    title: "Funnel performance",
    description:
      "Shows that 78.6% of eligible sessions had no recorded product view, the largest observed gap in the ordered journey.",
    image: "/images/data-science/ecommerce-performance-bi/funnel-performance.png",
  },
  {
    title: "Acquisition and device performance",
    description:
      "Compares traffic, revenue, and conversion while marking small groups that need cautious interpretation.",
    image:
      "/images/data-science/ecommerce-performance-bi/acquisition-device-performance.png",
  },
  {
    title: "Product performance",
    description:
      "Compares product attention, cart progression, and item revenue without presenting revenue as product profit.",
    image: "/images/data-science/ecommerce-performance-bi/product-performance.png",
  },
];

function TableauPublicEmbed() {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const fitDashboard = () => {
      setScale(Math.min(container.clientWidth / TABLEAU_DASHBOARD_WIDTH, 1));
    };
    const observer = new ResizeObserver(fitDashboard);

    fitDashboard();
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bi-tableau-embed" ref={containerRef}>
      <iframe
        title="Ecommerce Performance BI Tableau dashboard"
        src={TABLEAU_EMBED_URL}
        width={TABLEAU_DASHBOARD_WIDTH}
        height={TABLEAU_DASHBOARD_HEIGHT}
        style={{ transform: `scale(${scale})` }}
        loading="lazy"
        allowFullScreen
      />
    </div>
  );
}

export default function EcommercePerformanceBiCaseStudy() {
  return (
    <article className="project-overview project-overview-bi">
      <PageMeta
        title="Ecommerce Performance BI Dashboard | Jose Gabriel Chavez"
        description="A Tableau reporting project about purchase-count definitions, reconciliation, data quality, and recurring ecommerce performance review."
        canonical="https://website-react-fbd.vercel.app/data-science/ecommerce-performance-bi"
      />

      <header className="project-overview-hero bi-story-hero">
        <Link className="portfolio-back-link" to="/data-science">
          Back to all data projects
        </Link>
        <div className="case-hero-grid bi-hero-grid">
          <div className="case-hero-copy">
            <p className="portfolio-eyebrow">Business intelligence · Tableau</p>
            <h1>Ecommerce Performance BI Dashboard: Diagnosing a 54.8% Revenue Drop</h1>
            <p className="bi-hero-bridge">
              The size of that drop cannot be interpreted correctly without knowing
              which purchase count is being used.
            </p>
            <p className="bi-hero-thesis">
              Trustworthy reporting starts by defining what each purchase count
              measures.
            </p>
            <div className="project-overview-lead project-domain-introduction">
              <p>
                This ecommerce BI dashboard was built for a recurring performance
                review. I organized the review around four ordered questions, detailed
                below. The first comparison showed revenue down 54.8%, alongside fewer
                sessions, a lower{" "}
                <TechnicalTerm id="transaction-session-rate">
                  transaction-session rate
                </TechnicalTerm>, and a lower average order value. Revenue had fallen sharply, but that
                figure alone did not show where the problem was concentrated. I
                therefore examined the purchase <TechnicalTerm id="funnel">funnel</TechnicalTerm>{" "}
                and compared channels, devices, and products to identify where the
                decline appeared.
              </p>
              <p>
                I kept strict purchasing <TechnicalTerm id="session">sessions</TechnicalTerm>{" "}
                separate from transaction IDs because they answer different questions.
                The ordered funnel counted 2,834 sessions that completed every stage,
                while revenue reporting counted 4,452 transaction IDs. SQL built the
                reporting tables, and Python independently checked the released
                measures before I presented them in Tableau.
              </p>
            </div>
            <p className="project-hero-data-line">
              360,129 eligible sessions and 4,452 transaction IDs from a public,
              obfuscated historical Google ecommerce sample · BigQuery SQL, Python
              validation, and Tableau Public
            </p>
            <p className="bi-source-context">
              Source window: November 1, 2020 through January 31, 2021. The sample does
              not describe a current store.
            </p>
            <div className="bi-hero-actions">
              <a
                className="portfolio-button portfolio-button-primary"
                href={TABLEAU_VIEW_URL}
                target="_blank"
                rel="noreferrer"
              >
                Open dashboard
              </a>
              <a
                className="portfolio-button"
                href="https://github.com/FollowingJCABIC/product-analytics-ga4/tree/main/bi"
                target="_blank"
                rel="noreferrer"
              >
                Inspect code and methods
              </a>
            </div>
          </div>

          <figure className="bi-grain-figure">
            <figcaption>Two valid purchase measures</figcaption>
            <div>
              <strong>2,834</strong>
              <span>strict purchasing sessions</span>
              <p>One session counts once after completing every required stage in order.</p>
            </div>
            <div>
              <strong>4,452</strong>
              <span>recorded transaction IDs</span>
              <p>Each deduplicated transaction contributes to revenue and order value.</p>
            </div>
            <p>
              The dashboard keeps the session question and the transaction question
              separate.
            </p>
          </figure>
        </div>
      </header>

      <section
        className="project-overview-section bi-question-section"
        aria-labelledby="bi-question-title"
      >
        <header>
          <p className="portfolio-eyebrow">Questions investigated, in order</p>
          <h2 id="bi-question-title">
            Each answer determines the next question in the performance review.
          </h2>
          <p>
            The review begins with the final 46 complete source dates compared with
            the preceding 46, then moves from the executive result to increasingly
            specific follow-up questions.
          </p>
        </header>
        <ol className="bi-question-list">
          <li>
            <span aria-hidden="true">01</span>
            <div>
              <h3>What changed between the two equal periods?</h3>
              <p>
                Compare sessions,{" "}
                <TechnicalTerm id="transaction-session-rate">
                  transaction-session rate
                </TechnicalTerm>, revenue, and average order value. Revenue fell 54.8%, alongside
                10.5% fewer sessions, a transaction-session rate that fell from 1.39%
                to 0.81%, and average order value that fell from $72.54 to $62.58.
              </p>
            </div>
          </li>
          <li>
            <span aria-hidden="true">02</span>
            <div>
              <h3>Where did the measured journey lose the most sessions?</h3>
              <p>
                Product view appeared in 77,020 of 360,129 eligible sessions, or 21.4%.
                That means 78.6% had no recorded product-view event, the largest
                observed gap in the ordered journey. It identifies a place to
                investigate without claiming why the event was absent.
              </p>
            </div>
          </li>
          <li>
            <span aria-hidden="true">03</span>
            <div>
              <h3>Which channels, devices, and products deserve closer review?</h3>
              <p>
                Compare traffic, transactions, <TechnicalTerm id="conversion">conversion</TechnicalTerm>,
                and revenue while keeping the underlying group size visible. These
                views locate differences; they do not show that a channel, device, or
                product caused them.
              </p>
            </div>
          </li>
          <li>
            <span aria-hidden="true">04</span>
            <div>
              <h3>Do the reporting paths agree when they should?</h3>
              <p>
                Recalculate the SQL results independently in Python, investigate true
                mismatches, and preserve intentional differences such as session
                counts versus transaction counts.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section
        className="project-overview-band bi-grain-explanation"
        aria-labelledby="bi-grain-title"
      >
        <div>
          <p className="portfolio-eyebrow">Why the purchase counts differ</p>
          <h2 id="bi-grain-title">
            The dashboard counts a purchase two different ways on purpose.
          </h2>
        </div>
        <div>
          <p>
            Revenue and average order value are counted by transaction. If one visit
            records two purchases, it contributes two transactions. The{" "}
            <TechnicalTerm id="transaction-session-rate">
              transaction-session rate
            </TechnicalTerm>{" "}
            is counted by session, so that same visit contributes one successful
            session no matter how many purchases it records. Neither count is wrong. A
            report becomes misleading when it silently switches between them.
          </p>
          <p>
            Of the 360,129 eligible sessions, 4,034 contained at least one usable
            transaction ID. Those sessions produced 4,452 transaction IDs because 235
            sessions contained more than one.
          </p>
          <p>
            Separately, 2,834 sessions completed product view, cart, checkout, and
            purchase in order. Among those strict purchasing sessions, 282 completed
            the sequence with a purchase event but no usable transaction ID. Another
            151 strict sessions contained multiple transaction IDs, contributing 268
            transactions beyond their first. The two effects leave 2,820 transaction
            IDs inside the strict path. The remaining 1,632 transaction IDs occurred
            in sessions that did not show the complete ordered funnel:
            2,820 + 1,632 = 4,452.
          </p>
          <p>
            The practical rule is to compare revenue and order value with other
            transaction-based figures, and to compare the transaction-session rate
            with session-based figures using the same population and period. Mixing
            them can produce a precise-looking number that does not represent a
            coherent performance measure.
          </p>
        </div>
      </section>

      <figure className="project-overview-figure project-overview-figure-wide bi-primary-figure">
        <img
          src="/images/data-science/ecommerce-performance-bi/executive-kpi-overview.png"
          alt="Executive KPI dashboard showing current users, sessions, transactions, transaction-session rate, revenue, average order value, and weekly revenue."
        />
        <figcaption>
          The Transactions card shows 1,531 for the current 46-day period, a subset of
          the 4,452 full-sample transaction total.{" "}
          The executive view compares the final 46 complete source dates with the
          preceding 46. Current-period revenue was $95,816, down 54.8%, while sessions
          fell 10.5%, transaction-session rate fell from 1.39% to 0.81%, and average
          order value fell from $72.54 to $62.58.
        </figcaption>
      </figure>

      <section
        className="project-overview-section bi-reading-section"
        aria-labelledby="bi-reading-title"
      >
        <header className="project-overview-heading">
          <p className="portfolio-eyebrow">How the dashboard should be read</p>
          <h2 id="bi-reading-title">Start with the change, then move to the part of the business that can explain it.</h2>
          <p>
            The overview shows the size of the slowdown. The supporting views separate
            the journey, traffic mix, device behavior, and products so that a weekly
            review can move from a headline to a more specific follow-up question.
          </p>
        </header>
        <div className="bi-dashboard-gallery bi-dashboard-gallery-three">
          {supportingViews.map((view) => (
            <figure key={view.title}>
              <img src={view.image} alt={`${view.title} Tableau dashboard.`} loading="lazy" />
              <figcaption>
                <strong>{view.title}</strong>
                <span>{view.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section
        className="project-overview-band bi-reconciliation-section"
        aria-labelledby="bi-reconciliation-title"
      >
        <div>
          <p className="portfolio-eyebrow">Reconciliation before presentation</p>
          <h2 id="bi-reconciliation-title">The visible charts were released only after the reporting tables agreed.</h2>
          <p className="bi-section-literal">
            This section shows the SQL checks, Python comparisons, and Tableau review
            completed before publication.
          </p>
          <p>
            One of the 9 SQL checks confirmed that full-sample transaction revenue
            remained $307,707 after transaction records were summarized into session
            records. One of the 129 Python comparisons independently recalculated
            current-period revenue as $95,816, exactly matching the SQL result.
          </p>
        </div>
        <dl className="bi-validation-ledger">
          <div>
            <dt>129</dt>
            <dd>SQL-to-Python metric comparisons, with zero mismatches</dd>
          </div>
          <div>
            <dt>9</dt>
            <dd>SQL data-quality checks, with zero error-level failures</dd>
          </div>
          <div>
            <dt>4</dt>
            <dd>Tableau dashboards opened and visually inspected against released findings</dd>
          </div>
        </dl>
        <p className="bi-validation-note">
          The 129 comparisons are generated and reproducible. They validate SQL against
          Python; Tableau cards and views were inspected separately rather than being
          described as a 129-cell manual transcription.
        </p>
      </section>

      <section
        className="project-overview-section bi-interactive-section"
        aria-labelledby="bi-interactive-title"
      >
        <div className="project-overview-heading">
          <p className="portfolio-eyebrow">Published workbook</p>
          <h2 id="bi-interactive-title">Explore the reporting views in Tableau Public.</h2>
          <p>
            Period, funnel, channel, device, and product views use the same released
            reporting tables and definitions.
          </p>
        </div>
        <p className="bi-tableau-period-note">
          <strong>Transactions card: 1,531.</strong> Current 46-day period; a subset of
          the 4,452 transaction total above.
        </p>
        <TableauPublicEmbed />
      </section>

      <section
        className="project-overview-band bi-reporting-boundary"
        aria-labelledby="bi-boundary-title"
      >
        <div>
          <p className="portfolio-eyebrow">What remains unresolved</p>
          <h2 id="bi-boundary-title">
            The dashboard narrows the investigation; causal explanation still
            requires business context and new evidence.
          </h2>
          <p className="bi-section-literal">
            This section lists the business context and visitor information that the
            public sample does not contain.
          </p>
        </div>
        <div className="bi-boundary-columns">
          <div>
            <h3>Business context absent from the sample</h3>
            <p>
              Product margin, campaign cost, inventory, promotion calendars,
              seasonality controls, and complete customer histories are unavailable.
              Revenue therefore cannot be interpreted as profit.
            </p>
          </div>
          <div>
            <h3>Behavior the events do not explain</h3>
            <p>
              The records do not reveal why a visitor arrived, whether the visit had
              purchase intent, why someone stopped progressing, or whether a page
              caused the outcome. The public sample is historical and obfuscated, so
              it does not describe a current store.
            </p>
          </div>
        </div>
        <p className="bi-closing-reflection">
          The charts are the visible part of the dashboard. The less visible work was
          deciding which quantities could be compared, which needed separate
          definitions, and which totals had to reconcile before publication.
        </p>
      </section>

      <section className="project-overview-skills" aria-labelledby="bi-skills-title">
        <div>
          <p className="portfolio-eyebrow">Reporting stack</p>
          <h2 id="bi-skills-title">The workbook is one part of a reproducible BI release.</h2>
          <p className="bi-section-literal">
            This section lists the tools and release controls behind the published
            Tableau workbook.
          </p>
        </div>
        <ul>
          {[
            "BigQuery SQL",
            "Python",
            "Tableau Public",
            "star schema",
            "KPI governance",
            "metric reconciliation",
            "data-quality testing",
            "dashboard design",
          ].map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <p>
          Inspect the{" "}
          <a
            href="https://github.com/FollowingJCABIC/product-analytics-ga4/tree/main/bi"
            target="_blank"
            rel="noreferrer"
          >
            BI project files
          </a>{" "}
          or return to the{" "}
          <Link to="/data-science/product-analytics">full product diagnosis</Link>.
        </p>
      </section>
    </article>
  );
}
