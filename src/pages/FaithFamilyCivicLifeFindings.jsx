import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import projectSummary from "../content/faithFamilyCivicLifePublicSummary.json";
import release from "../content/faithFamilyCivicLifeRelease.json";

const BUILD_STEPS = [
  "I identified questions that the available GSS records could answer without pretending one survey contains every part of social life.",
  "I kept the original categories and reviewed which years each question was actually asked.",
  "I defined each comparison population before calculating a result.",
  "I used the GSS respondent weight for national estimates and its variance strata and primary sampling units for uncertainty.",
  "I kept descriptive comparisons separate from causal explanations.",
  "I generated the public findings and tables from one reproducible Python analysis.",
];

const BOUNDARIES = [
  ["Marital status", "relationship quality"],
  ["Religious identity", "belief or practice"],
  ["Evenings with friends", "the whole of friendship"],
  ["Internet attitudes", "measured screen time"],
  ["Volunteering", "all civic contribution"],
  ["Happiness", "a complete account of flourishing"],
];

function EstimateFigure({ question }) {
  return (
    <figure className="ffcf-estimate-figure">
      <figcaption>
        <strong>{question.answer}</strong>
        <span>
          Weighted percentage and 95% confidence interval. Each row states its
          population, period, and unweighted sample support.
        </span>
      </figcaption>
      <div
        className="ffcf-estimate-plot"
        role="img"
        aria-label={`${question.question} ${question.answer}`}
      >
        {question.measures.map((item) => (
          <div
            className="ffcf-estimate-row"
            key={`${item.series}-${item.group}-${item.period}`}
          >
            <div className="ffcf-estimate-label">
              <strong>{item.group}</strong>
              <span>{item.series} · {item.period}</span>
            </div>
            <div className="ffcf-estimate-value">
              <strong>{item.estimatePct.toFixed(1)}%</strong>
              <span>{item.ciLowPct.toFixed(1)}-{item.ciHighPct.toFixed(1)}%</span>
            </div>
            <div className="ffcf-estimate-track" aria-hidden="true">
              <span style={{ width: `${item.estimatePct}%` }} />
            </div>
            <p>Unweighted n = {item.n.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

function EstimateTable({ question }) {
  return (
    <details className="ffcf-estimate-table">
      <summary>View the exact estimate table</summary>
      <div>
        <table>
          <caption>{question.question}</caption>
          <thead>
            <tr>
              <th scope="col">Population</th>
              <th scope="col">Measure</th>
              <th scope="col">Period</th>
              <th scope="col">Estimate</th>
              <th scope="col">95% CI</th>
              <th scope="col">n</th>
            </tr>
          </thead>
          <tbody>
            {question.measures.map((item) => (
              <tr key={`${item.series}-${item.group}-${item.period}`}>
                <th scope="row">{item.group}</th>
                <td>{item.series}</td>
                <td>{item.period}</td>
                <td>{item.estimatePct.toFixed(1)}%</td>
                <td>{item.ciLowPct.toFixed(1)}-{item.ciHighPct.toFixed(1)}%</td>
                <td>{item.n.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ResearchProject",
  name: projectSummary.title,
  description: projectSummary.overview,
  creator: { "@type": "Person", name: "Jose Gabriel Chavez" },
  url: projectSummary.publicUrls.portfolioOverview,
  keywords: [
    "General Social Survey",
    "marriage trends",
    "religious participation",
    "social connection",
    "technology and loneliness",
    "civic participation",
  ],
};

export default function FaithFamilyCivicLifeFindings() {
  return (
    <article className="ffcf-project">
      <PageMeta
        title="Faith, Family, Civic Life, and Wellbeing | Jose Gabriel Chavez"
        description="A completed first empirical study using the General Social Survey to examine changes in marriage, faith, friendship, technology, volunteering, and wellbeing."
        canonical="https://website-react-fbd.vercel.app/personal-projects/faith-family-civic-life"
        image="https://website-react-fbd.vercel.app/project-images/faith-family-civic-life-social.svg"
        structuredData={structuredData}
      />

      <header className="ffcf-hero">
        <nav className="ffcf-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/personal-projects">Personal Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Faith, Family, Civic Life, and Flourishing</span>
        </nav>

        <div className="ffcf-hero-layout">
          <div>
            <p className="portfolio-eyebrow">
              {projectSummary.siteClassification} <span aria-hidden="true">·</span>{" "}
              {projectSummary.statusLabel}
            </p>
            <h1>
              How are relationships, faith, social connection, civic life, and
              technology changing together?
            </h1>
            <p className="ffcf-hero-summary">
              I used 75,699 records from the 1972-2024 General Social Survey to
              investigate eight questions about marriage, religious life,
              friendship, volunteering, internet-mediated connection, and
              reported happiness in the United States.
            </p>
            <p className="ffcf-author-note">{projectSummary.authorNote}</p>
          </div>
          <figure className="ffcf-thread-figure">
            <img
              src="/project-images/faith-family-civic-life-mark.svg"
              alt="Several distinct lines cross and continue without becoming one line."
            />
            <figcaption>
              Related parts of social life that remain analytically distinct.
            </figcaption>
          </figure>
        </div>

        <nav className="ffcf-chapter-nav" aria-label="On this project page">
          <a href="#study-found">What the study found</a>
          <a href="#evidence">Eight questions</a>
          <a href="#methods">How I built the evidence</a>
          <a href="#conclusion">What the patterns suggest</a>
        </nav>
      </header>

      <section id="study-found" className="ffcf-band ffcf-findings">
        <div className="ffcf-section-heading">
          <p className="portfolio-eyebrow">What the study found</p>
          <h2>Several familiar institutions weakened or changed form, but they did not move as one story.</h2>
          <p>
            These are survey-weighted descriptions of specified populations and
            periods. They show large changes and meaningful associations, but
            they do not establish that one part of social life caused another.
          </p>
        </div>
        <ol className="ffcf-finding-list">
          {projectSummary.findings.map((finding, index) => (
            <li key={finding.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{finding.headline}</strong>
                <p>{finding.interpretation}</p>
                <small>{finding.caution}</small>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ffcf-section ffcf-study-frame">
        <div>
          <p className="portfolio-eyebrow">What these records represent</p>
          <h2>One respondent in one national survey cross-section.</h2>
        </div>
        <div>
          <p>
            The GSS repeatedly sampled U.S. adults over more than five decades.
            The records do not follow one universal group of people through
            their lives. I compare specified age groups, observed survey waves,
            and question modules rather than labeling every difference a
            generational effect.
          </p>
          <dl>
            <div><dt>Dataset</dt><dd>{release.dataset.release}</dd></div>
            <div><dt>Records</dt><dd>{release.dataset.records.toLocaleString()}</dd></div>
            <div><dt>Weight</dt><dd>GSS respondent weight, wtssps</dd></div>
            <div><dt>Uncertainty</dt><dd>Survey strata and primary sampling units</dd></div>
          </dl>
        </div>
      </section>

      <section id="evidence" className="ffcf-evidence">
        <div className="ffcf-section-heading ffcf-evidence-heading">
          <p className="portfolio-eyebrow">The full analysis</p>
          <h2>Eight questions, answered one at a time.</h2>
          <p>
            Each section states the answer first, then shows the estimates,
            population, uncertainty, interpretation, and the point where the
            evidence stops.
          </p>
        </div>

        {release.questions.map((question) => (
          <section
            className="ffcf-question-result"
            id={question.id}
            key={question.id}
            aria-labelledby={`${question.id}-title`}
          >
            <header>
              <span>{question.number}</span>
              <div>
                <p>{question.topic}</p>
                <h3 id={`${question.id}-title`}>{question.question}</h3>
                <strong>{question.answer}</strong>
              </div>
            </header>
            <div className="ffcf-question-context">
              <p><strong>Population:</strong> {question.population}</p>
              <p><strong>Period:</strong> {question.period}</p>
            </div>
            <EstimateFigure question={question} />
            <EstimateTable question={question} />
            <div className="ffcf-reading">
              <p><strong>How I read this:</strong> {question.interpretation}</p>
              <p><strong>What it does not prove:</strong> {question.limitation}</p>
            </div>
          </section>
        ))}
      </section>

      <section id="conclusion" className="ffcf-band ffcf-conclusion">
        <div>
          <p className="portfolio-eyebrow">What these patterns suggest</p>
          <h2>Contemporary social change looks more like a rearrangement than one simple decline.</h2>
        </div>
        <div>
          <p>{release.overallConclusion}</p>
          <p>
            The clearest changes are the smaller place of marriage in young
            adulthood, a newer educational divide in marriage, increased
            religious nonaffiliation, and less frequent evenings with friends.
            At the same time, private prayer remained more common than organized
            attendance, religious participation remained associated with
            volunteering, and the internet was an acknowledged source of
            connection for some adults.
          </p>
          <p>
            The GSS cannot decide whether economic pressure, changing values,
            technology, institutional change, or selection produced these
            patterns. Future releases should add time diaries and detailed civic
            records so those explanations can be tested more directly.
          </p>
        </div>
      </section>

      <section id="methods" className="ffcf-section ffcf-methods">
        <div>
          <p className="portfolio-eyebrow">How I built the evidence</p>
          <h2>I began with questions, then checked what the records could actually support.</h2>
          <p>
            This release does not use predictive machine learning. The questions
            concern historical change and transparent associations, so
            survey-weighted description is the appropriate primary method.
          </p>
        </div>
        <ol>{BUILD_STEPS.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>

      <section className="ffcf-band ffcf-downloads">
        <div>
          <p className="portfolio-eyebrow">Inspect the evidence</p>
          <h2>The public page and downloadable files come from the same analysis.</h2>
        </div>
        <div>
          <a
            className="portfolio-button portfolio-button-primary"
            href="/downloads/data-science/faith-family-civic-life/gss-release-1-estimates.csv"
            download
          >
            Download all 41 estimates
          </a>
          <a
            className="portfolio-button"
            href="/downloads/data-science/faith-family-civic-life/gss-release-1.json"
            download
          >
            Download the analysis artifact
          </a>
          <p>
            Both files include exact populations, periods, confidence intervals,
            unweighted sample sizes, and measure labels.
          </p>
        </div>
      </section>

      <section className="ffcf-section ffcf-boundaries">
        <div>
          <p className="portfolio-eyebrow">Definitions I kept separate</p>
          <h2>Related ideas are not interchangeable measurements.</h2>
        </div>
        <div>
          {BOUNDARIES.map(([left, right]) => (
            <p key={left}>
              <strong>{left}</strong>
              <span>is not the same as</span>
              <strong>{right}</strong>
            </p>
          ))}
        </div>
      </section>

      <section className="ffcf-band ffcf-limit">
        <p className="portfolio-eyebrow">Where this release stops</p>
        <h2>The first study answers eight questions, not every question in the broader social atlas.</h2>
        <p>
          Detailed dating histories, smartphone and social-media exposure,
          diary-day time use, informal helping, and long-term relationship
          transitions require other datasets. Those sources remain separate
          future extensions rather than being imputed into the GSS.
        </p>
        <Link className="portfolio-button" to="/personal-projects">
          Back to personal projects
        </Link>
      </section>
    </article>
  );
}
