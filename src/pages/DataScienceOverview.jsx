import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import ProjectPreview from "../components/portfolio/ProjectPreview.jsx";
import { DATA_SCIENCE_PROJECTS } from "../content/dataScienceProjects.js";

export default function DataScienceOverview() {
  const featuredSlugs = [
    "learning-analytics",
    "product-analytics",
    "mental-health-treatment-analytics",
  ];
  const featuredProjects = featuredSlugs
    .map((slug) => DATA_SCIENCE_PROJECTS.find((project) => project.slug === slug))
    .filter(Boolean);
  const earlierProjects = DATA_SCIENCE_PROJECTS.filter(
    (project) => !featuredSlugs.includes(project.slug),
  );

  return (
    <div className="data-science-home">
      <PageMeta
        title="Data Science & Quantitative Work | Jose Gabriel Chavez"
        description="Completed SQL, Python, statistics, and machine-learning case studies by Jose Gabriel Chavez, with current quantitative research clearly separated from finished analyses."
        canonical="https://website-react-fbd.vercel.app/data-science"
      />
      <section className="portfolio-page-hero">
        <p className="portfolio-eyebrow">Data Science &amp; Quantitative Work</p>
        <h1>
          Real investigations, clear findings, and methods that stay inspectable.
        </h1>
        <p className="ds-stage-bridge">
          The projects below show how I move from source records to a defensible
          conclusion. I first learn what one record means, which decision or question
          the data can support, and where the evidence has to stop. SQL usually comes
          first because joins, row meanings, missingness, and denominator checks decide
          whether later statistics are trustworthy.
        </p>
        <p className="ds-stage-bridge">
          Python, statistics, predictive modeling, and Tableau enter after that
          question is clear. Some pages explain a model; others explain why a model was
          not needed or why a proposed use was rejected. The goal is the same across
          the portfolio: a nontechnical reader should understand the finding, and a
          technical reader should be able to trace the evidence, methods, limits, code,
          and complete report.
        </p>
        <Link className="portfolio-text-link ds-glossary-link" to="/data-science/glossary">
          Open the plain-language glossary
        </Link>
      </section>

      <section className="portfolio-section portfolio-overview-projects" aria-labelledby="overview-projects-title">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-eyebrow">Completed case studies</p>
            <h2 id="overview-projects-title">Three guided project networks, each built around a real decision.</h2>
          </div>
          <p>
            Each project card states the problem, the finding, and the practical
            implication before listing tools. The project pages then separate overview,
            evidence, methods, and limits so the full analysis remains available
            without overwhelming the first read.
          </p>
        </div>
        <div className="ds-project-grid ds-project-grid-wide">
          {featuredProjects.map((project) => (
            <ProjectPreview
              key={project.slug}
              project={project}
              conversational
            />
          ))}
        </div>
      </section>

      <section className="portfolio-section fsth-personal-project" aria-labelledby="personal-projects-title">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-eyebrow">Current quantitative research</p>
            <h2 id="personal-projects-title">From Search to Hire</h2>
          </div>
          <p>
            Release 1 is complete and validated. The broader research remains active
            because one-month transitions do not yet answer longer questions about
            employment stability.
          </p>
        </div>
        <article className="fsth-project-card">
          <div>
            <p className="fsth-project-label">
              Completed descriptive Release 1 <span aria-hidden="true">·</span> Continuing research
            </p>
            <h3>From Search to Hire</h3>
            <p>
              Seven years of monthly CPS records support validated comparisons of
              employment entry and occupation change. A separate 2018 supplement
              describes applications and interviews for its eligible respondents;
              O*NET describes occupations, not individual jobseekers.
            </p>
          </div>
          <Link
            className="portfolio-button portfolio-button-primary"
            to="/personal-projects/from-search-to-hire"
          >
            Read completed Release 1
          </Link>
        </article>
        <Link className="fsth-personal-project-index-link" to="/personal-projects">
          Visit the personal projects page
        </Link>
      </section>

      <section className="portfolio-section ds-earlier-work" aria-labelledby="earlier-work-title">
        <div>
          <p className="portfolio-eyebrow">Other projects</p>
          <h2 id="earlier-work-title">Other projects being developed</h2>
          <p>
            These are smaller or continuing projects that are still being shaped. I
            keep them here so visitors can see the kinds of questions I am exploring
            next, while the completed case studies above remain the main portfolio
            pieces.
          </p>
        </div>
        <div className="ds-earlier-links">
          {earlierProjects.map((project) => (
            <Link key={project.slug} to={`/data-science/${project.slug}`}>
              <strong>{project.title}</strong>
              <span>{project.cardIntroduction}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
