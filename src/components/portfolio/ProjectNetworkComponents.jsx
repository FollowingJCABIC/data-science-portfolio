import { Link } from "../../lib/router.jsx";
import { trackPortfolioEvent } from "../../lib/portfolioAnalytics.js";

function trackLink(eventName, network, page, extra = {}) {
  trackPortfolioEvent(eventName, {
    project: network.slug,
    page: page.slug,
    ...extra,
  });
}

function trackTechnicalLink(eventName, network, page, linkType) {
  const details = { linkType, source: "technical-links" };
  trackLink(eventName, network, page, details);
  trackLink("outbound_project_link", network, page, details);
}

export function ProjectBreadcrumbs({ network, page }) {
  return (
    <nav className="project-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/data-science">Data Science</Link>
        </li>
        <li>
          {page.slug === "overview" ? (
            <span>{network.shortTitle}</span>
          ) : (
            <Link to={`/data-science/${network.slug}`}>{network.shortTitle}</Link>
          )}
        </li>
        {page.slug !== "overview" ? <li><span>{page.label}</span></li> : null}
      </ol>
    </nav>
  );
}

export function ProjectLocalNav({ network, page }) {
  return (
    <section className="project-local-nav" aria-labelledby={`${network.slug}-local-nav-title`}>
      <p id={`${network.slug}-local-nav-title`}>Explore this project</p>
      <nav aria-label={`${network.shortTitle} pages`}>
        {network.pages.map((item) => (
          <Link
            key={item.slug}
            to={item.route}
            aria-current={item.slug === page.slug ? "page" : undefined}
            onClick={() =>
              trackLink("project_nav_clicked", network, page, {
                destination: item.slug,
                source: "project-local-nav",
              })
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}

export function EvidenceList({ evidence }) {
  return (
    <dl className="network-evidence-list">
      {evidence.map((item) => (
        <div key={`${item.sourceKey}-${item.label}`}>
          <dt>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </dt>
          <dd>
            <span>{item.population}</span>
            <small>{item.interpretation}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function FindingPanel({ network, page }) {
  return (
    <section className="network-finding-panel" aria-labelledby={`${network.slug}-${page.slug}-finding`}>
      <div>
        <p className="portfolio-eyebrow">Evidence</p>
        <h2 id={`${network.slug}-${page.slug}-finding`}>What supports the answer</h2>
        <EvidenceList evidence={page.evidence} />
      </div>
      <aside className="network-interpretation" aria-label="Implication and limitation">
        <section>
          <h3>Practical implication</h3>
          <p>{page.implication}</p>
        </section>
        <section>
          <h3>Principal limitation</h3>
          <p>{page.limitation}</p>
        </section>
      </aside>
    </section>
  );
}

function VisualMetricList({ visual }) {
  return (
    <ul className="network-visual-metric-list">
      {visual.items.map((item) => (
        <li key={`${item.label}-${item.value || item}`}>
          {typeof item === "string" ? (
            <span>{item}</span>
          ) : (
            <>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
              <small>{item.interpretation || item.detail || item.population}</small>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ProjectVisual({ visual }) {
  if (!visual) return null;

  if (visual.kind === "image") {
    return (
      <figure className="network-visual network-visual-image">
        <figcaption>
          <p className="portfolio-eyebrow">Visual guide</p>
          <h2>{visual.title}</h2>
          <span>{visual.caption}</span>
        </figcaption>
        <img src={visual.src} alt={visual.alt} loading="lazy" decoding="async" />
      </figure>
    );
  }

  return (
    <section className={`network-visual network-visual-${visual.kind}`} aria-labelledby={`${visual.kind}-${visual.title.replace(/\W+/g, "-").toLowerCase()}`}>
      <header>
        <p className="portfolio-eyebrow">Visual guide</p>
        <h2 id={`${visual.kind}-${visual.title.replace(/\W+/g, "-").toLowerCase()}`}>{visual.title}</h2>
        <p>{visual.caption}</p>
      </header>
      {visual.kind === "funnel" ? (
        <ol className="network-funnel-list">
          {visual.items.map((item, index) => (
            <li key={`${item.sourceKey}-${item.label}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
              <small>{item.interpretation}</small>
            </li>
          ))}
        </ol>
      ) : visual.kind === "process" ? (
        <ol className="network-process-list">
          {visual.items.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      ) : (
        <VisualMetricList visual={visual} />
      )}
    </section>
  );
}

export function SupportingPageGuide({ network, page }) {
  if (page.slug !== "overview") return null;

  return (
    <section className="supporting-page-guide" aria-labelledby={`${network.slug}-guide-title`}>
      <header>
        <p className="portfolio-eyebrow">Explore the investigation</p>
        <h2 id={`${network.slug}-guide-title`}>Choose the page for the question you want answered.</h2>
      </header>
      <div className="supporting-page-grid">
        {network.pages.filter((item) => item.slug !== "overview").map((item) => (
          <Link
            key={item.slug}
            to={item.route}
            onClick={() =>
              trackLink("project_nav_clicked", network, page, {
                destination: item.slug,
                source: "supporting-page-guide",
              })
            }
          >
            <span>{item.label}</span>
            <strong>{item.question}</strong>
            <small>{item.answer}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ProjectSections({ sections = [], network, page }) {
  if (!sections.length) return null;

  return (
    <section className="network-detail-sections" aria-label="Page details">
      {sections.map((section) => (
        <article key={section.heading}>
          <h2>{section.heading}</h2>
          {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.nextRoute ? (
            <Link
              className="portfolio-text-link"
              to={section.nextRoute}
              onClick={() =>
                trackLink("project_nav_clicked", network, page, {
                  destination: section.nextRoute.split("/").pop(),
                  source: "inline-transition",
                })
              }
            >
              {section.nextLabel || "Continue"}
            </Link>
          ) : null}
        </article>
      ))}
    </section>
  );
}

export function TechnicalLinks({ network, page }) {
  const { summary } = network;
  return (
    <section className="network-technical-links" aria-labelledby={`${network.slug}-${page.slug}-technical`}>
      <div>
        <p className="portfolio-eyebrow">Technical review</p>
        <h2 id={`${network.slug}-${page.slug}-technical`}>Complete report, methods, and code remain available.</h2>
      </div>
      <nav aria-label={`Technical links for ${network.shortTitle}`}>
        <a
          href={summary.urls.fullAnalysis}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackTechnicalLink("full_analysis_opened", network, page, "full-analysis")}
        >
          Read the complete analysis
        </a>
        <a
          href={summary.urls.technicalMethods}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackTechnicalLink("technical_methods_opened", network, page, "technical-methods")}
        >
          View technical methods
        </a>
        <a
          href={summary.urls.repository}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackTechnicalLink("repository_opened", network, page, "repository")}
        >
          Inspect the repository
        </a>
      </nav>
    </section>
  );
}

export function PreviousNextNavigation({ network, page }) {
  const index = network.pages.findIndex((item) => item.slug === page.slug);
  const previous = index > 0 ? network.pages[index - 1] : null;
  const next = index < network.pages.length - 1 ? network.pages[index + 1] : null;

  return (
    <nav className="network-prev-next" aria-label="Previous and next project pages">
      <Link
        to="/data-science"
        onClick={() =>
          trackPortfolioEvent("project_nav_clicked", {
            project: network.slug,
            page: page.slug,
            destination: "data-science",
            source: "return-all-projects",
          })
        }
      >
        Back to all data-science projects
      </Link>
      {page.slug !== "overview" ? (
        <Link
          to={`/data-science/${network.slug}`}
          onClick={() => trackLink("project_overview_returned", network, page, { destination: "overview" })}
        >
          Return to project overview
        </Link>
      ) : null}
      <div>
        {previous ? (
          <Link
            to={previous.route}
            onClick={() =>
              trackLink("previous_page_clicked", network, page, {
                destination: previous.slug,
                source: "previous-next",
              })
            }
          >
            <span>Previous</span>
            <strong>{previous.label}</strong>
          </Link>
        ) : null}
        {next ? (
          <Link
            to={next.route}
            onClick={() =>
              trackLink("next_page_clicked", network, page, {
                destination: next.slug,
                source: "previous-next",
              })
            }
          >
            <span>Next</span>
            <strong>{next.label}</strong>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
