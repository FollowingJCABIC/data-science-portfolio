import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import projectSummary from "../content/fromSearchToHirePublicSummary.json";
import faithProject from "../content/faithFamilyCivicLifePublicSummary.json";

const OPEN_QUESTIONS = [
  "What longer follow-up can say about employment stability.",
  "How short-term paths differ within carefully defined starting groups.",
  "Which conclusions remain stable under alternative occupation-similarity choices.",
];

export default function PersonalProjects() {
  const unemployedFinding = projectSummary.findings.find(
    (finding) => finding.id === "unemployed_to_employed_next_month",
  );
  const wantsWorkFinding = projectSummary.findings.find(
    (finding) => finding.id === "wants_work_to_employed_next_month",
  );

  return (
    <div className="personal-projects-page">
      <PageMeta
        title="Personal Projects | Jose Gabriel Chavez"
        description="Current quantitative research and personal data projects by Jose Gabriel Chavez, with completed findings separated from ongoing questions."
        canonical="https://website-react-fbd.vercel.app/personal-projects"
      />

      <section className="portfolio-page-hero personal-projects-hero">
        <p className="portfolio-eyebrow">Personal Projects</p>
        <h1>Questions that became data projects because I wanted a more honest answer.</h1>
        <p>
          Some questions begin in my own life and grow into work that may help other
          people too. I use this page to share what the evidence supports, along with
          the parts I am still trying to understand.
        </p>
      </section>

      <section
        className="portfolio-section personal-projects-feature"
        aria-labelledby="from-search-to-hire-title"
      >
        <div className="personal-projects-feature-intro">
          <p className="portfolio-eyebrow">Current quantitative research · Completed Release 1</p>
          <h2 id="from-search-to-hire-title">From Search to Hire</h2>
          <p>
            As I navigate my own career transition, I keep thinking about the gap
            between the advice everyone knows and what actually happens. We know
            LinkedIn, Indeed, networking, and resume tailoring. But people who follow
            similar advice can still have very different experiences.
          </p>
          <p>
            I used public labor records to examine that less visible part of the
            journey: where someone began, whether they were employed one month later,
            what applications and interviews could tell me, and how often entering
            employment also meant changing occupations.
          </p>
          <div className="personal-projects-actions">
            <Link
              className="portfolio-button portfolio-button-primary"
              to="/personal-projects/from-search-to-hire"
            >
              Read completed Release 1
            </Link>
            <Link className="portfolio-button" to="/data-science">
              See completed case studies
            </Link>
          </div>
        </div>

        <div className="personal-projects-progress">
          <section aria-labelledby="personal-project-complete-title">
            <p className="portfolio-eyebrow">What I found</p>
            <h3 id="personal-project-complete-title">Starting circumstances mattered.</h3>
            <p>
              In verified adjacent-month records, {unemployedFinding?.displayValue} of
              people who began unemployed and {wantsWorkFinding?.displayValue} of people
              outside the labor force who wanted work were employed one month later.
            </p>
            <p>
              The full page explains what those groups mean, how interviews and
              occupation changes fit into the story, and why these patterns do not
              prove that one search method caused a hire.
            </p>
          </section>

          <section aria-labelledby="personal-project-next-title">
            <p className="portfolio-eyebrow">What I am still asking</p>
            <h3 id="personal-project-next-title">The longer story is not finished.</h3>
            <ol>
              {OPEN_QUESTIONS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>
      </section>

      <section className="portfolio-section personal-projects-boundary">
        <div>
          <p className="portfolio-eyebrow">Where the conclusion stops</p>
          <h2>This is a description of past survey records, not a hiring formula.</h2>
        </div>
        <p>
          The records cannot rank LinkedIn, Indeed, or another specific platform, and
          they do not show that one search method caused someone to be hired. I did not
          build a predictive hiring score because the question was better answered with
          transparent, survey-weighted comparisons.
        </p>
      </section>

      <section
        className="portfolio-section personal-projects-faith"
        aria-labelledby="faith-family-civic-title"
      >
        <div className="personal-projects-faith-image">
          <img
            src="/project-images/faith-family-civic-life-card.svg"
            alt="Conceptual intersecting lines for the Faith, Family, Civic Life, and Flourishing project."
          />
        </div>
        <div>
          <p className="portfolio-eyebrow">
            {faithProject.siteClassification} <span aria-hidden="true">·</span>{" "}
            {faithProject.statusLabel}
          </p>
          <h2 id="faith-family-civic-title">{faithProject.title}</h2>
          <p>{faithProject.overview}</p>
          <p>
            I chose this question because I am interested in what gives people
            connection, continuity, and meaning. My own interest in faith is part
            of that choice, but the project is designed to examine several forms
            of social life fairly rather than make the data serve a belief.
          </p>
          <Link
            className="portfolio-button portfolio-button-primary"
            to="/personal-projects/faith-family-civic-life"
          >
            Explore the findings
          </Link>
        </div>
      </section>
    </div>
  );
}
