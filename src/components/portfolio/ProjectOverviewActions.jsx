import { trackPortfolioEvent } from "../../lib/portfolioAnalytics.js";

function trackProjectAction(eventName, summary, linkType) {
  trackPortfolioEvent(eventName, {
    project: summary.slug,
    page: "overview",
    source: "project-overview-actions",
    linkType,
  });
  trackPortfolioEvent("outbound_project_link", {
    project: summary.slug,
    page: "overview",
    source: "project-overview-actions",
    linkType,
  });
}

export default function ProjectOverviewActions({ summary, orientation }) {
  return (
    <div className="project-overview-next">
      {orientation ? <p>{orientation}</p> : null}
      <nav aria-label={`Continue exploring ${summary.title}`}>
        <a
          className="portfolio-button portfolio-button-primary"
          href={summary.urls.fullAnalysis}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackProjectAction("full_analysis_opened", summary, "full-analysis")}
        >
          See the full analysis
        </a>
        <a
          className="portfolio-button"
          href={summary.urls.repository}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackProjectAction("repository_opened", summary, "repository")}
        >
          Inspect the code
        </a>
        <a
          className="project-method-link"
          href={summary.urls.technicalMethods}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackProjectAction("technical_methods_opened", summary, "technical-methods")}
        >
          Read methodology
        </a>
      </nav>
    </div>
  );
}
