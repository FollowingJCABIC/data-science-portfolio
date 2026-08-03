import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import TechnicalTerm from "../components/TechnicalTerm.jsx";
import OpeningFinding from "../components/portfolio/OpeningFinding.jsx";
import ProjectOverviewActions from "../components/portfolio/ProjectOverviewActions.jsx";
import summaries from "../content/flagshipPublicSummaries.json";

const summary = summaries["mental-health-treatment-analytics"];

export default function MentalHealthAnalyticsCaseStudy() {
  return (
    <article className="project-overview project-overview-mental">
      <PageMeta
        title="Mental Health Treatment Analytics | Jose Gabriel Chavez"
        description="A survey-weighted MEPS investigation of psychological-distress transitions, recorded care, later functioning, and measurement limits."
        canonical="https://website-react-fbd.vercel.app/data-science/mental-health-treatment-analytics"
      />

      <header className="project-overview-hero mental-story-hero">
        <Link className="portfolio-back-link" to="/data-science">
          Back to all data projects
        </Link>
        <div className="case-hero-grid mental-hero-grid">
          <div className="case-hero-copy">
            <p className="portfolio-eyebrow">Healthcare analytics · MEPS Panel 27</p>
            <h1>A 0.01-point average hid substantial movement in distress.</h1>
            <div className="project-overview-lead project-domain-introduction">
              <p>
                I began with a common population-health question: did psychological
                distress improve or worsen between 2022 and 2023? The weighted average
                changed by just 0.01 points, so I followed the same adults across both
                years and used{" "}
                <TechnicalTerm id="survey-weight">survey weights</TechnicalTerm> for
                national estimates. The <TechnicalTerm id="k6">K6</TechnicalTerm> is a
                six-question screening scale for psychological distress, not a
                diagnosis. Prescription fills and linked visits show only the care
                captured in the public files, so the project can describe patterns and
                associations but cannot show that treatment caused an outcome.
              </p>
            </div>
            <p className="project-hero-data-line">
              3,077 adults with valid K6 measurements at both time points · PostgreSQL,
              Python, survey weights, and longitudinal comparisons
            </p>
            <ProjectOverviewActions summary={summary} />
          </div>

          <OpeningFinding summary={summary} variant="mental" />

          <figure className="mental-hero-figure">
            <img
              src="/images/data-science/mental-health-treatment/k6-transitions.svg"
              alt="Weighted K6 transition grid: 88.0% of adults starting below the threshold remained below and 12.0% moved above; 34.6% of adults starting above moved below and 65.4% remained above."
            />
            <figcaption>
              Row-weighted transitions among adults with repeated K6 measurements and a
              positive matching survey weight.
            </figcaption>
          </figure>
        </div>
      </header>

      <section
        className="project-overview-band mental-transition-story"
        aria-labelledby="mental-transition-title"
      >
        <div>
          <p className="portfolio-eyebrow">The first answer raised a better question</p>
          <h2 id="mental-transition-title">
            The average barely moved. How did individual adults move across the
            threshold?
          </h2>
        </div>
        <div>
          <p>
            <TechnicalTerm id="k6">K6 scores</TechnicalTerm> range from 0 to 24, with
            higher scores indicating greater distress. I used a score of 5 or higher
            as elevated for this population analysis. The threshold groups transitions;
            it does not diagnose an individual.
          </p>
          <p>
            An estimated 25.5% of the 3,077 adults began above that threshold. Among
            the 748 adults in that group, 65.4% remained elevated at follow-up and
            34.6% moved below it. Among the 2,329 adults who began below 5, an estimated
            12.0% moved above the threshold.
          </p>
          <p>
            The weighted mean changed by 0.01 points, with a 95%{" "}
            <TechnicalTerm id="confidence-interval">confidence interval</TechnicalTerm>{" "}
            from -0.17 to 0.20. That aggregate was compatible with almost no net
            change while substantial movement occurred in both directions.
          </p>
          <p className="mental-question-sequence">
            That answer made the rest of the investigation more specific: among
            adults who began with elevated distress, how often did it persist, what
            mental-health-related care appeared in their records, and how did
            persistence align with later daily functioning?
          </p>
        </div>
      </section>

      <section
        className="project-overview-section mental-population-section"
        aria-labelledby="mental-population-title"
      >
        <div className="project-overview-split">
          <div>
            <p className="portfolio-eyebrow">Who the survey followed</p>
            <h2 id="mental-population-title">A national healthcare panel with a different eligible group for each question</h2>
            <p>
              Public MEPS Panel 27 contains 8,292 adults and children followed through
              repeated survey rounds in 2022 and 2023. The repeated{" "}
              <TechnicalTerm id="k6">K6</TechnicalTerm> analysis used the 3,077 adults
              with valid scores at both time points and the matching positive
              longitudinal <TechnicalTerm id="survey-weight">survey weight</TechnicalTerm>.
            </p>
            <p>
              Other questions use their own eligible adult subsets. Stating the
              population beside each percentage prevents an estimate about 748 adults
              with elevated baseline <TechnicalTerm id="k6">K6</TechnicalTerm> from
              being read as a result for the entire panel.
            </p>
          </div>
          <div>
            <p className="portfolio-eyebrow">How I built the comparison</p>
            <h3>Repeated healthcare events were summarized before people were compared.</h3>
            <p>
              I connected each person to prescriptions, conditions, office visits,
              costs, access measures, and functioning records in PostgreSQL. Because
              one person could have many events, I summarized those records for the
              person before estimating group differences.
            </p>
            <p>
              Python applied the <TechnicalTerm id="survey-weight">survey weights</TechnicalTerm>{" "}
              and sampling design. Without those design features, the respondents would
              be treated as a simple random sample and the national estimates and
              uncertainty would be misstated.
            </p>
          </div>
        </div>
      </section>

      <section
        className="project-overview-band mental-recorded-care"
        aria-labelledby="mental-care-title"
      >
        <header>
          <p className="portfolio-eyebrow">What appeared in the healthcare files</p>
          <h2 id="mental-care-title">Recorded care and care received are not the same thing.</h2>
        </header>
        <div>
          <p>
            Among the 748 adults with elevated baseline <TechnicalTerm id="k6">K6</TechnicalTerm>,
            45.4% had a
            class-identified psychiatric prescription fill, an office visit linked to
            a mental-health condition, or both recorded in 2022.
          </p>
          <p>
            A prescription fill does not establish that the medication was taken or
            why it was prescribed. An absent record does not establish that no care
            occurred. Counseling, community support, informal care, and services
            outside the selected public files may remain unobserved.
          </p>
        </div>
      </section>

      <section
        className="project-overview-section mental-functioning-section"
        aria-labelledby="mental-functioning-title"
      >
        <header>
          <p className="portfolio-eyebrow">Later functioning</p>
          <h2 id="mental-functioning-title">
            Persistent elevated distress aligned with more activity limitation at follow-up.
          </h2>
        </header>
        <div className="mental-functioning-comparison">
          <div>
            <strong>22.7%</strong>
            <span>among 466 adults with persistent elevated K6 and a valid response</span>
          </div>
          <div>
            <strong>10.4%</strong>
            <span>among 281 adults whose K6 fell below 5 and who had a valid response</span>
          </div>
        </div>
        <p>
          This is an <TechnicalTerm id="observational-study">observational comparison</TechnicalTerm>.
          Health severity, access barriers, physical conditions, employment, and other
          measured or unmeasured circumstances may differ between the groups. The result
          describes an association and does not establish that persistent distress
          caused the later limitation.
        </p>
      </section>

      <section
        className="project-overview-band mental-model-section"
        aria-labelledby="mental-model-title"
      >
        <div>
          <p className="portfolio-eyebrow">A separate exploratory comparison</p>
          <h2 id="mental-model-title">
            More variables improved ranking, while a simple K6 rule gave the better probabilities.
          </h2>
          <p>
            This model comparison used the 748 adults who began with{" "}
            <TechnicalTerm id="k6">K6</TechnicalTerm> of at least 5. A one-time 70/30
            split created 523 development records and 225 internal comparison records.
            The result was exploratory and was not protected by a separate validation
            panel.
          </p>
        </div>
        <div className="mental-model-details">
          <p>
            I compared a survey-weighted prevalence{" "}
            <TechnicalTerm id="baseline">baseline</TechnicalTerm>, a two-level baseline{" "}
            <TechnicalTerm id="k6">K6</TechnicalTerm> rule,{" "}
            <TechnicalTerm id="regularized-logistic-regression">
              regularized logistic regression
            </TechnicalTerm>, and a depth-3 constrained{" "}
            <TechnicalTerm id="decision-tree">decision tree</TechnicalTerm>. Logistic
            regression ranked persistence outcomes best, with{" "}
            <TechnicalTerm id="precision-recall-auc">precision-recall AUC</TechnicalTerm>{" "}
            0.765.
          </p>
          <p>
            The two-level <TechnicalTerm id="k6">K6</TechnicalTerm> rule had the lowest{" "}
            <TechnicalTerm id="brier-score">Brier score</TechnicalTerm>, 0.224. At its
            worked 0.664 <TechnicalTerm id="classification-threshold">cutoff</TechnicalTerm>,
            76.9% of alerts corresponded to persistent elevated distress, while{" "}
            <TechnicalTerm id="recall">recall</TechnicalTerm> was 46.6%. I retained it
            only as an understandable exploratory reference.
          </p>
          <p>
            No clinical or operational use has been demonstrated. The comparison
            cannot diagnose, prescribe, select medication, rank people, price
            insurance, display individual risk, or show that changing one input would
            change an outcome.
          </p>
        </div>
      </section>

      <section
        className="project-overview-section mental-interpretation"
        aria-labelledby="mental-interpretation-title"
      >
        <header>
          <p className="portfolio-eyebrow">How far the interpretation can go</p>
          <h2 id="mental-interpretation-title">
            The analysis separates defensible population estimates from clinical claims.
          </h2>
        </header>
        <div>
          <p>
            <TechnicalTerm id="k6">K6</TechnicalTerm> is a screening measure rather than
            a diagnosis. Recorded fills do not establish adherence, selected visits do
            not capture every form of care, and the reason a treatment was chosen is
            not observed well enough to compare treatment effectiveness.
          </p>
          <p>
            I did not build this analysis to decide whether a treatment worked for an
            individual. I built it to follow population transitions, describe what the
            public records contain, and state plainly where survey design,
            measurement, and causal uncertainty limit the conclusion.
          </p>
        </div>
      </section>

      <section className="project-overview-skills" aria-labelledby="mental-skills">
        <div>
          <p className="portfolio-eyebrow">Supporting work</p>
          <h2 id="mental-skills">Linked records, survey estimates, and explicit population definitions</h2>
        </div>
        <ul>
          {summary.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <p>
          Read the{" "}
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
