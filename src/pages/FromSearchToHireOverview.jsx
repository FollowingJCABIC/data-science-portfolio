import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import projectSummary from "../content/fromSearchToHirePublicSummary.json";

const FINDING_IDS = {
  unemployed: "unemployed_to_employed_next_month",
  wantsWork: "wants_work_to_employed_next_month",
  interview: "applicants_reporting_interview",
  occupation: "different_occupation_family",
  applications: "resumes_and_applications_search_method",
};

function getFinding(id) {
  return projectSummary.findings.find((finding) => finding.id === id);
}

function scrollToSection(event, id) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function PageLink({ id, children }) {
  return (
    <a
      href={`/personal-projects/from-search-to-hire?section=${id}`}
      onClick={(event) => scrollToSection(event, id)}
    >
      {children}
    </a>
  );
}

function PercentBar({ finding, label }) {
  return (
    <div className="fsth-result-row">
      <div className="fsth-result-label">
        <strong>{label}</strong>
        <span>{finding.displayValue}</span>
      </div>
      <div
        className="fsth-result-track"
        role="img"
        aria-label={`${label}: ${finding.displayValue}`}
      >
        <span style={{ width: `${finding.numericValue * 100}%` }} />
      </div>
      <p>
        {finding.populationDefinition} Unweighted n={finding.unweightedN.toLocaleString()}.
      </p>
    </div>
  );
}

export default function FromSearchToHireOverview() {
  const unemployedFinding = getFinding(FINDING_IDS.unemployed);
  const wantsWorkFinding = getFinding(FINDING_IDS.wantsWork);
  const interviewFinding = getFinding(FINDING_IDS.interview);
  const occupationFinding = getFinding(FINDING_IDS.occupation);
  const applicationsFinding = getFinding(FINDING_IDS.applications);
  const pipelineFacts = projectSummary.verifiedKeyFacts.filter(
    (fact) => fact.id !== "source_files_acquired",
  );

  return (
    <article className="project-overview project-overview-search-hire">
      <PageMeta
        title="From Search to Hire | Jose Gabriel Chavez"
        description="A longitudinal study of unemployment, employment entry, occupational change, job quality, and early stability in U.S. survey data."
        canonical="https://website-react-fbd.vercel.app/personal-projects/from-search-to-hire"
      />

      <header className="project-overview-hero fsth-overview-hero">
        <Link className="portfolio-back-link" to="/personal-projects">
          Back to personal projects
        </Link>
        <p className="portfolio-eyebrow">
          Current quantitative research <span aria-hidden="true">·</span> Completed descriptive Release 1
        </p>
        <h1>What does it actually look like to land a job?</h1>
        <p className="fsth-project-subtitle">
          A longitudinal study of unemployment, employment entry, occupational
          change, job quality, and early stability in U.S. survey data
        </p>
        <div className="project-overview-lead">
          <p>
            As I navigate my own career transition, I keep coming back to the gap
            between the job-search advice everyone knows and what actually happens.
            We know LinkedIn, Indeed, networking, resume tailoring, and the familiar
            checklist. Those things matter, but they do not explain why people who
            follow similar advice can have very different experiences.
          </p>
          <p>
            This project is my attempt to look beneath that familiar surface. I used
            public labor data to study how a person's starting circumstances,
            applications, interviews, short-term employment changes, and occupation
            changes fit together. I was not looking for a magic formula. I wanted a
            more honest picture of the journey.
          </p>
        </div>
        <p className="fsth-data-boundary">
          <strong>This project does not observe individual applications, interviews,
          or offers as a continuous funnel.</strong> It reconstructs movement from job
          seeking or unemployment into observed employment using repeated survey
          interviews. Application and interview questions come from a separate 2018
          supplement with its own eligible population and time window.
        </p>
        <p className="fsth-stage-note">
          Release 1 is complete: 84 monthly CPS files, all 83 adjacent-month pairs,
          the 2018 supplement, occupation crosswalks, and the reported descriptive
          findings passed their validation checks. The research continues because a
          one-month follow-up does not answer the longer question of employment
          stability.
        </p>
        <nav className="fsth-page-nav" aria-label="On this project page">
          <PageLink id="findings">What I found</PageLink>
          <PageLink id="applications">Applications</PageLink>
          <PageLink id="transitions">Employment changes</PageLink>
          <PageLink id="evidence">The data</PageLink>
          <PageLink id="limits">What this cannot show</PageLink>
        </nav>
      </header>

      <section
        id="findings"
        className="project-overview-band fsth-main-finding"
        aria-labelledby="fsth-findings-title"
      >
        <div className="fsth-finding-introduction">
          <p className="portfolio-eyebrow">Completed Release 1 findings</p>
          <h2 id="fsth-findings-title">
            There was no single path from looking for work to becoming employed.
          </h2>
          <p>{projectSummary.answer}</p>
        </div>
        <div className="fsth-result-figure" aria-label="Employment one month later">
          <h3>Employed in the following month</h3>
          <PercentBar
            finding={unemployedFinding}
            label="Began officially unemployed"
          />
          <PercentBar
            finding={wantsWorkFinding}
            label="Began outside the labor force and wanted work"
          />
          <p className="fsth-chart-note">
            These are pooled, weighted descriptions of verified adjacent-month
            records from January 2018 through December 2024. They are not personal
            predictions.
          </p>
        </div>
        <p className="fsth-overall-conclusion">
          <strong>My overall conclusion:</strong> {projectSummary.conclusion}
        </p>
      </section>

      <section
        id="applications"
        className="project-overview-section fsth-story-section"
        aria-labelledby="fsth-applications-title"
      >
        <div>
          <p className="portfolio-eyebrow">The visible part of the search</p>
          <h2 id="fsth-applications-title">Applications mattered, but they were not the whole search.</h2>
        </div>
        <div className="fsth-story-copy">
          <p>
            Among monthly records for unemployed people who were actively looking,
            <strong> {applicationsFinding.displayValue}</strong> reported sending
            resumes or completing applications. People also contacted employers,
            asked friends or relatives, looked at advertisements, used public or
            private agencies, and tried other methods.
          </p>
          <p>
            This is where the data put an important boundary around the familiar
            LinkedIn-and-Indeed story: the federal survey does not identify a
            particular website. Its categories combine online and offline activity,
            so I cannot rank specific platforms from these records.
          </p>
          <div className="fsth-single-result">
            <span>{interviewFinding.displayValue}</span>
            <p>
              of 2018 supplement applicants with valid responses reported at least
              one interview from applications made in the previous two months
              (unweighted n={interviewFinding.unweightedN.toLocaleString()}).
            </p>
          </div>
          <p>
            The offer question covered a different period, from the person's last
            job rather than the previous two months. I reported it separately instead
            of presenting a neat but misleading applications-to-interviews-to-offers
            funnel.
          </p>
        </div>
      </section>

      <section
        id="transitions"
        className="project-overview-band fsth-story-section"
        aria-labelledby="fsth-transitions-title"
      >
        <div>
          <p className="portfolio-eyebrow">What changed after unemployment</p>
          <h2 id="fsth-transitions-title">
            Entering employment often meant changing the kind of work.
          </h2>
        </div>
        <div className="fsth-story-copy">
          <div className="fsth-single-result fsth-single-result-wide">
            <span>{occupationFinding.displayValue}</span>
            <p>
              of mapped unemployed-to-employed transitions moved into a different
              broad occupational family (unweighted n=
              {occupationFinding.unweightedN.toLocaleString()}).
            </p>
          </div>
          <p>
            I translated the older and newer federal occupation codes through their
            official crosswalks before comparing them. For transitions that mapped
            cleanly, I also used O*NET descriptions of skills, knowledge, and work
            activities to measure how much the occupations overlapped.
          </p>
          <p>
            Similar occupations are not automatically easy moves. The data do not
            tell me whether the change was chosen, better paid, secure, or desirable.
            They do show why a job search can also be a career-change problem rather
            than a simple return to a previous role.
          </p>
        </div>
      </section>

      <section
        id="evidence"
        className="project-overview-section"
        aria-labelledby="fsth-evidence-title"
      >
        <div className="project-overview-heading">
          <p className="portfolio-eyebrow">Where the evidence came from</p>
          <h2 id="fsth-evidence-title">
            I used each source only for the part of the story it could support.
          </h2>
        </div>
        <div className="fsth-source-list">
          <article>
            <h3>Monthly employment records</h3>
            <p>
              In the monthly Current Population Survey, one raw row represents one
              person interviewed in one survey month. The record describes employment,
              unemployment, labor-force participation, job search, occupation,
              industry, education, and demographic characteristics. CPS households
              follow a rotating interview pattern, which allowed carefully validated
              links between adjacent months.
            </p>
            <a
              href="https://www.census.gov/programs-surveys/cps/data/datasets.html"
              target="_blank"
              rel="noreferrer"
            >
              Census Bureau CPS data
            </a>
          </article>
          <article>
            <h3>Applications and interviews</h3>
            <p>
              The May and September 2018 Unemployment Insurance Nonfilers Supplement
              contains unemployment-benefit and job-search topics. This release used
              its documented questions about applications, interviews, offer history,
              and problems finding suitable work for a smaller eligible group. Those
              responses are not a continuation of every monthly CPS transition.
            </p>
            <a
              href="https://www2.census.gov/programs-surveys/cps/techdocs/cpsmaysep18.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Read the supplement documentation
            </a>
          </article>
          <article>
            <h3>Occupation comparisons</h3>
            <p>
              Official Census crosswalks made the occupation codes comparable across
              the 2020 classification change. O*NET describes occupations rather than
              individuals, so I attached its skill, knowledge, and work-activity
              descriptions only after documenting the occupational-code crosswalk.
            </p>
            <a
              href="https://www.onetcenter.org/database.html"
              target="_blank"
              rel="noreferrer"
            >
              O*NET database
            </a>
          </article>
        </div>

        <div className="fsth-evidence-build">
          <h3>How I built and checked the evidence</h3>
          <ol>
            {pipelineFacts.map((fact) => (
              <li key={fact.id}>{fact.statement}</li>
            ))}
          </ol>
          <p>
            One monthly record represents one person in one month. One transition
            represents two records that passed the household, person, survey-rotation,
            sex, and age checks for the same person in consecutive months. Missing
            follow-up was never treated as failure to find work. National descriptive
            estimates use survey weights; the adjacent-month analysis does not have a
            dedicated longitudinal weight, so its limits are reported beside the
            findings.
          </p>
        </div>
      </section>

      <section
        id="limits"
        className="project-overview-band project-overview-decision"
        aria-labelledby="fsth-limits-title"
      >
        <div>
          <p className="portfolio-eyebrow">What this cannot show</p>
          <h2 id="fsth-limits-title">
            A pattern in historical survey records is not a rule for an individual jobseeker.
          </h2>
        </div>
        <div>
          <p>{projectSummary.mainLimitation}</p>
          <p className="project-overview-limit">
            No predictive machine-learning model is used. I chose weighted
            description and transparent transition tables because the first questions
            are about what happened in defined groups, not about assigning anyone a
            hire score. None of these results should decide how a person is screened,
            coached, or hired.
          </p>
        </div>
      </section>
    </article>
  );
}
