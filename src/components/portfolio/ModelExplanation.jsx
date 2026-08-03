import TechnicalTerm from "../TechnicalTerm.jsx";

const MODEL_FAMILY_TERMS = [
  [/gradient-boosted/i, "gradient-boosted-decision-trees"],
  [/calibrated logistic/i, "calibrated-logistic-regression"],
  [/regularized logistic/i, "regularized-logistic-regression"],
  [/decision tree/i, "decision-tree"],
  [/baseline/i, "baseline"],
];

function getFamilyTermId(name) {
  return MODEL_FAMILY_TERMS.find(([pattern]) => pattern.test(name))?.[1] || null;
}

export default function ModelExplanation({ summary, sectionId, eyebrow, title, intro }) {
  const explanation = summary.modelExplanation;

  if (explanation.kind === "non-predictive") {
    return (
      <section className="project-overview-model" id={sectionId} aria-labelledby={`${sectionId}-title`}>
        <header>
          <p className="portfolio-eyebrow">{eyebrow}</p>
          <h2 id={`${sectionId}-title`}>{title}</h2>
          <p>{intro}</p>
        </header>
        <dl className="project-overview-model-roles">
          <div>
            <dt>Why descriptive analysis fit the question</dt>
            <dd>{explanation.reason}</dd>
          </div>
          <div>
            <dt>What “table” means here</dt>
            <dd>{explanation.dataLanguage}</dd>
          </div>
          <div>
            <dt>What the work demonstrates</dt>
            <dd>{explanation.practicalUse}</dd>
          </div>
          <div>
            <dt>What it cannot support</dt>
            <dd>{explanation.prohibitedUses}</dd>
          </div>
        </dl>
      </section>
    );
  }

  return (
    <section className="project-overview-model" id={sectionId} aria-labelledby={`${sectionId}-title`}>
      <header>
        <p className="portfolio-eyebrow">{eyebrow}</p>
        <h2 id={`${sectionId}-title`}>{title}</h2>
        <p>{intro}</p>
      </header>

      <dl className="project-overview-model-question">
        <div>
          <dt>Exact outcome</dt>
          <dd>{explanation.outcome}.</dd>
        </div>
        <div>
          <dt>When I estimated it</dt>
          <dd>{explanation.predictionTime}.</dd>
        </div>
        <div>
          <dt>One observation</dt>
          <dd>{explanation.observation}.</dd>
        </div>
        <div>
          <dt>Information available</dt>
          <dd>{explanation.featureTypes}.</dd>
        </div>
      </dl>

      <div className="project-overview-model-families">
        <h3>What I compared and why</h3>
        <p className="project-overview-model-plain-intro">
          I compared the methods in increasing complexity. The simple references show
          what a model must beat before extra machinery is useful. The later methods
          can notice more patterns, but they also become harder for another person to
          inspect, so I judged performance together with interpretability.
        </p>
        <ol>
          {explanation.families.map((family) => {
            const termId = getFamilyTermId(family.name);
            return (
              <li key={family.name}>
                <strong>
                  {termId ? <TechnicalTerm id={termId}>{family.name}</TechnicalTerm> : family.name}.
                </strong>{" "}
                {family.plainLanguage} {family.reason}
              </li>
            );
          })}
        </ol>
      </div>

      <dl className="project-overview-model-roles">
        <div>
          <dt>Strongest ranking</dt>
          <dd>{explanation.strongestRanking}</dd>
        </div>
        <div>
          <dt>Most accurate probabilities</dt>
          <dd>{explanation.bestProbabilities}</dd>
        </div>
        <div>
          <dt>Worked cutoff example</dt>
          <dd>{explanation.thresholdExample}</dd>
        </div>
        <div>
          <dt>Reference retained</dt>
          <dd>{explanation.retainedReference}</dd>
        </div>
      </dl>

      <div className="project-overview-model-guardrails">
        <section>
          <h3>Why I retained the reference</h3>
          <p>{explanation.selectionCriterion}</p>
        </section>
        <section>
          <h3>What has actually been demonstrated</h3>
          <p>{explanation.practicalUse}</p>
        </section>
        <section>
          <h3>Decisions that remain outside its scope</h3>
          <p>{explanation.prohibitedUses}</p>
        </section>
      </div>
    </section>
  );
}
