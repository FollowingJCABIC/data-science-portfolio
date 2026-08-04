import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import TechnicalTerm from "../components/TechnicalTerm.jsx";
import ModelExplanation from "../components/portfolio/ModelExplanation.jsx";
import OpeningFinding from "../components/portfolio/OpeningFinding.jsx";
import ProjectOverviewActions from "../components/portfolio/ProjectOverviewActions.jsx";
import summaries from "../content/flagshipPublicSummaries.json";

const summary = summaries["learning-analytics"];

export default function LearningAnalyticsCaseStudy() {
  return (
    <article className="project-overview project-overview-learning">
      <PageMeta
        title="Learning Analytics Project | Jose Gabriel Chavez"
        description="An OULAD investigation of withdrawal forecasting, next-assessment alerts, review workload, and the limits of course-platform data."
        canonical="https://website-react-fbd.vercel.app/data-science/learning-analytics"
      />

      <header className="project-overview-hero learning-story-hero">
        <Link className="portfolio-back-link" to="/data-science">
          Back to all data projects
        </Link>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="portfolio-eyebrow">Learning analytics · OULAD</p>
            <h1>
              The withdrawal forecast was not reliable enough to decide which
              students should be contacted.
            </h1>
            <div className="project-overview-lead project-domain-introduction">
              <p>
                Educational early-warning work begins with a practical question: can
                course records surface a problem early enough for a person to review
                it? I first tested withdrawal within 28 days and rejected that target
                because only 8 of every 100 alerts were correct. I then narrowed the
                project to the next non-exam assessment, rebuilt one student-course{" "}
                <TechnicalTerm id="analytical-record">record</TechnicalTerm> at each
                weekly checkpoint, and excluded future information so lead time,
                missed cases, and review burden could be measured.
              </p>
            </div>
            <p className="project-hero-data-line">
              32,593 anonymous student-course attempts from 22 Open University
              presentations · PostgreSQL, Python, and time-aware evaluation
            </p>
            <ProjectOverviewActions summary={summary} />
          </div>

          <OpeningFinding summary={summary} variant="learning" />

          <aside className="learning-alert-summary" aria-labelledby="learning-alert-summary-title">
            <p className="portfolio-eyebrow">Reviewed weekly alert</p>
            <h2 id="learning-alert-summary-title">What the 0.50 cutoff produced</h2>
            <dl>
              <div>
                <dt>Correct alerts</dt>
                <dd>61.6%</dd>
              </div>
              <div>
                <dt>Problems found</dt>
                <dd>42.1%</dd>
              </div>
              <div>
                <dt>Snapshots flagged</dt>
                <dd>14.4%</dd>
              </div>
              <div>
                <dt>Median lead time</dt>
                <dd>26 days</dd>
              </div>
            </dl>
            <p>
              The alert found about four in ten real assessment problems and missed
              nearly six in ten. It could prioritize review, but it could never replace
              it.
            </p>
          </aside>
        </div>
      </header>

      <section
        className="project-overview-section learning-investigation-thread"
        aria-labelledby="learning-thread-title"
      >
        <header>
          <p className="portfolio-eyebrow">How the question changed</p>
          <h2 id="learning-thread-title">
            The weaker withdrawal result led to a more workable assessment question.
          </h2>
          <p>
            The project did not treat every prediction target as equally useful.
            Each result was judged against the decision a person could realistically
            make with it.
          </p>
        </header>
        <ol className="learning-investigation-steps">
          <li>
            <span>Starting question</span>
            <h3>Could course records identify withdrawal within the next 28 days?</h3>
            <p>
              <TechnicalTerm id="analytical-record">One observation</TechnicalTerm>{" "}
              was one student-course attempt at one weekly checkpoint, using only
              information available by that week.
            </p>
          </li>
          <li>
            <span>Finding</span>
            <h3>The alerts were not reliable enough to determine who should be contacted.</h3>
            <p>
              The near-term outcome followed 3.9% of weekly checkpoints, and only
              8 of every 100 withdrawal alerts were correct.
            </p>
          </li>
          <li>
            <span>Question that became more useful</span>
            <h3>
              Could a missed or low-scoring next assessment be identified in time for
              human review?
            </h3>
            <p>
              A specific assessment and due date made the outcome, review burden, and
              available lead time more concrete.
            </p>
          </li>
        </ol>
      </section>

      <section
        className="project-overview-band learning-turning-point"
        aria-labelledby="learning-withdrawal-title"
      >
        <div>
          <p className="portfolio-eyebrow">Two withdrawal rates</p>
          <h2 id="learning-withdrawal-title">
            31.2% eventually withdrew. At a weekly checkpoint, 3.9% withdrew
            within the next 28 days.
          </h2>
        </div>
        <div>
          <p>
            These figures use different units. The 31.2% figure counts complete
            course attempts: 10,156 of 32,593 eventually ended in recorded
            withdrawal. The 3.9% figure counts weekly snapshots in the later 2014J
            test period and asks whether withdrawal was recorded during the following
            28 days. One course attempt can contribute several weekly checkpoints
            before its final outcome, so the near-term target was much less common.
          </p>
          <p>
            At the reviewed cutoff, logistic regression flagged 30.3% of weekly
            snapshots and found 61.7% of the near-term withdrawals. Only 8 of every
            100 alerts were correct, meaning roughly 92 were false alerts. Its{" "}
            <TechnicalTerm id="precision-recall-auc">precision-recall AUC</TechnicalTerm>{" "}
            was 0.082.
          </p>
          <p>
            With that error rate, an alert was not credible evidence that a particular
            student would withdraw. It should not be used by itself to label a student
            as likely to withdraw or to trigger contact. Withdrawal can also reflect
            work, health, family, finances, or other circumstances that OULAD does not
            record, so a better statistical score would still require a carefully
            bounded use.
          </p>
        </div>
      </section>

      <section
        className="project-overview-section learning-question-layout"
        aria-labelledby="learning-question-title"
      >
        <div>
          <p className="portfolio-eyebrow">
            Prediction target · What the model predicts
          </p>
          <h2 id="learning-question-title">{summary.question}</h2>
        </div>
        <div>
          <p>
            I defined an assessment problem as the next non-exam assessment being
            missing by its recorded due date or receiving a score below 40. Exams were
            excluded because their due dates are often unavailable in OULAD.
          </p>
          <p>
            <TechnicalTerm id="analytical-record">One observation</TechnicalTerm>{" "}
            was one student in one course attempt at the end of one week. It contained
            only the activity, submissions, scores, and course context available by
            that week. That definition made lead time, missed cases, and instructor
            review workload measurable.
          </p>
        </div>
      </section>

      <section
        className="project-overview-band learning-threshold-section"
        aria-labelledby="learning-threshold-title"
      >
        <figure>
          <img
            src="/images/data-science/learning-analytics/model_overview.png"
            alt="Later-test comparison of precision, recall, probability error, and flag rate for the learning analytics forecast."
          />
          <figcaption>
            The worked cutoff used calibrated logistic regression on 117,186 later
            2014J weekly snapshots. Of those snapshots, 21.1% were followed by the
            defined next-assessment problem.
          </figcaption>
        </figure>
        <div>
          <p className="portfolio-eyebrow">
            Threshold choice · Review workload
          </p>
          <h2 id="learning-threshold-title">
            Better coverage would also send more students for review.
          </h2>
          <p>
            At the 0.50 <TechnicalTerm id="classification-threshold">cutoff</TechnicalTerm>,
            16,901 weekly snapshots were flagged. About 62 of every 100 alerts were
            correct (<TechnicalTerm id="precision">precision</TechnicalTerm>), and the
            alert found about 42 of every 100 problems that actually occurred{" "}
            <span>(<TechnicalTerm id="recall">recall</TechnicalTerm>)</span>. The
            remaining 57.9% of real problems were not flagged.
          </p>
          <p>
            Lowering the <TechnicalTerm id="classification-threshold">cutoff</TechnicalTerm>{" "}
            could find more cases, but it would increase the number of students
            requiring review and the share of false alerts. Raising it would reduce
            workload while missing still more problems. The median 26-day lead time
            matters only when the review process has enough capacity to use it.
          </p>
        </div>
      </section>

      <section
        className="project-overview-section"
        aria-labelledby="learning-course-history-title"
      >
        <div className="project-overview-split">
          <div>
            <p className="portfolio-eyebrow">
              Data context · Differences across courses
            </p>
            <h2 id="learning-course-history-title">
              One alert rule would not fit every presentation.
            </h2>
            <p>
              OULAD links registration, demographics, assessment design, submitted
              work, final outcomes, and daily virtual-learning-environment clicks.
              Recorded withdrawal accounted for 10,156 of 32,593 course attempts, or
              31.2%.
            </p>
            <p>
              The share of eligible assessments without a recorded submission ranged
              from 14.7% to 56.5% across course presentations. A click is also only a
              platform trace; it does not establish attention, effort, motivation, or
              learning.
            </p>
          </div>
          <div>
            <p className="portfolio-eyebrow">
              Model training and validation · Time-aware split
            </p>
            <h3>Later outcomes were excluded from earlier weekly records.</h3>
            <p>
              PostgreSQL rebuilt each course attempt week by week. Python trained on
              earlier presentations, used 2014B for validation and{" "}
              <TechnicalTerm id="calibration">calibration</TechnicalTerm>, and reserved
              later 2014J presentations for testing.
            </p>
            <p>
              Automated checks prevented later submissions, scores, and withdrawal
              dates from entering earlier weeks. Without that control, the evaluation
              would reward the forecast for information an instructor could not yet
              have known.
            </p>
          </div>
        </div>
      </section>

      <ModelExplanation
        summary={summary}
        sectionId="learning-model"
        eyebrow="Model comparison and selection"
        title="The strongest ranking model and the retained reference served different purposes."
        intro={
          <>
            <TechnicalTerm id="gradient-boosted-decision-trees">
              Gradient-boosted decision trees
            </TechnicalTerm>{" "}
            produced the strongest ranking and probability score. I retained{" "}
            <TechnicalTerm id="calibrated-logistic-regression">
              calibrated logistic regression
            </TechnicalTerm>{" "}
            for the worked alert because its inputs, coefficients, probability
            adjustment, and threshold behavior were easier to inspect.
          </>
        }
      />

      <section
        className="project-overview-band learning-human-review"
        aria-labelledby="learning-review-title"
      >
        <div>
          <p className="portfolio-eyebrow">
            Responsible use · Limitations and human review
          </p>
          <h2 id="learning-review-title">
            An alert can organize attention; it does not explain a student.
          </h2>
        </div>
        <div>
          <p>
            The reviewed alert identified 42.1% of actual assessment problems, which
            means 57.9% were not flagged. Any practical process would need other ways
            for students and instructors to raise concerns, along with enough staff
            time to examine the alerts that did appear.
          </p>
          <p>
            The historical associations do not explain why someone struggled, and the
            forecast has not been prospectively validated. It should not grade,
            discipline, rank, surveil, or deny an opportunity to anyone. Its defensible
            role is retrospective evidence about how a possible review queue might
            behave.
          </p>
        </div>
      </section>

      <section className="project-overview-skills" aria-labelledby="learning-skills">
        <div>
          <p className="portfolio-eyebrow">
            Implementation · Reproducibility and tools
          </p>
          <h2 id="learning-skills">Weekly SQL records, Python evaluation, and reproducible checks</h2>
        </div>
        <ul>
          {summary.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <p>
          Continue with the{" "}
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
