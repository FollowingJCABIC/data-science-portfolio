import { Link } from "../../lib/router.jsx";
import ProjectFieldVisual from "./ProjectFieldVisual.jsx";
import flagshipPublicSummaries from "../../content/flagshipPublicSummaries.json";
import { PROJECT_NETWORKS } from "../../content/projectNetworks.js";
import { trackPortfolioEvent } from "../../lib/portfolioAnalytics.js";

export default function ProjectPreview({
  project,
  compact = false,
  conversational = false,
}) {
  const usePlainCopy = compact || conversational;
  const kicker = usePlainCopy ? project.homeLabel || project.field.name : project.field.name;
  const title = usePlainCopy ? project.homeTitle || project.title : project.title;
  const introduction = usePlainCopy
    ? project.homeIntroduction || project.cardIntroduction
    : project.cardIntroduction;
  const summary = flagshipPublicSummaries[project.slug];
  const network = PROJECT_NETWORKS[project.slug];
  const landingCard = network?.landingCard;
  const cardFinding = landingCard?.finding || summary?.openingFinding?.cardFinding || summary?.answer;
  const cardProblem = landingCard?.problem || (conversational && summary ? summary.question : introduction);
  const cardImplication = landingCard?.implication || project.homeDecision;
  const actionLabel = network ? "Explore the project" : conversational ? "Read the case study" : usePlainCopy ? "See what I found" : "Read the case study";

  return (
    <article className={`ds-project-card ds-project-${project.slug}`}>
      <div className="ds-project-copy">
        <p className="ds-project-kicker">{kicker}</p>
        <h3>{conversational ? project.title : title}</h3>
        <p className="ds-project-question">
          {conversational ? cardProblem : introduction}
        </p>
      </div>

      {conversational ? (
        <>
          <p className="project-preview-result">
            <strong>What I found:</strong> {cardFinding || project.homeDecision}
          </p>
          <p className="project-preview-implication">
            <strong>Implication:</strong> {cardImplication}
          </p>
          <ul className="project-preview-tools" aria-label="Main tools">
            {(summary?.tools || []).slice(0, 4).map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </>
      ) : compact ? null : (
        <ProjectFieldVisual project={project} />
      )}

      <Link
        className="portfolio-button portfolio-button-primary"
        to={`/data-science/${project.slug}`}
        onClick={() =>
          trackPortfolioEvent("project_card_opened", {
            project: project.slug,
            page: "data-science",
            destination: project.slug,
            source: conversational ? "data-science-card" : "project-card",
          })
        }
      >
        {actionLabel}
      </Link>
    </article>
  );
}
