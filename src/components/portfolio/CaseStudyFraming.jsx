export function SectionJumpNav({ sections }) {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="case-jump-nav" aria-label="Jump to a project section">
      <span>Jump to</span>
      {sections.map((section) => (
        <button
          key={section.id}
          type="button"
          onClick={() => scrollToSection(section.id)}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}

export function OutcomeFirstSummary({
  className = "",
  id,
  introduction,
  findings,
  conclusion,
  populationMap = [],
  eyebrow = "Three findings in one minute",
}) {
  return (
    <section
      className={`case-summary ${className}`.trim()}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="case-summary-inner">
        <header>
          <p className="portfolio-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>What this project found</h2>
          <p className="case-summary-lead">{introduction}</p>
        </header>

        <div className="case-finding-grid">
          {findings.map((finding) => (
            <article key={finding.question}>
              <p className="case-finding-label">Question</p>
              <h3>{finding.question}</h3>
              <dl>
                <div>
                  <dt>Answer</dt>
                  <dd>{finding.answer}</dd>
                </div>
                <div>
                  <dt>Why it matters</dt>
                  <dd>{finding.implication}</dd>
                </div>
                <div className="case-finding-boundary">
                  <dt>What this does not prove</dt>
                  <dd>{finding.boundary}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="case-summary-conclusion">
          <h3>Overall conclusion</h3>
          <div>{conclusion}</div>
        </div>

        {populationMap.length > 0 && (
          <section className="case-population-map" aria-labelledby={`${id}-population-title`}>
            <div>
              <p className="case-finding-label">Who entered each analysis</p>
              <h3 id={`${id}-population-title`}>Population and denominator map</h3>
            </div>
            <dl>
              {populationMap.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    <strong>{item.value}</strong>
                    <span>{item.description}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </section>
  );
}

export function AnalyticalOpening({
  id,
  eyebrow = "How I framed the work",
  title,
  introduction,
  practicalLabel = "Practical question",
  practical,
  analyticalLabel = "Analytical challenge",
  analytical,
  roadmapLabel = "How I organized the analysis",
  roadmap,
  decisionsLabel = "Decisions that shaped the work",
  decisions,
  shortcutsLabel = "Approaches I chose not to use",
  shortcuts,
  checksLabel = "Checks I relied on",
  evidence,
  conclusionLabel = "What I concluded",
  implication,
  transition,
}) {
  return (
    <section id={id} className="case-opening" aria-labelledby={`${id}-title`}>
      <header className="case-opening-heading">
        <p className="case-opening-eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{introduction}</p>
      </header>

      <div className="case-question-pair">
        <section>
          <p className="case-opening-label">{practicalLabel}</p>
          <h3>{practical.title}</h3>
          <p>{practical.body}</p>
        </section>
        <section>
          <p className="case-opening-label">{analyticalLabel}</p>
          <h3>{analytical.title}</h3>
          <p>{analytical.body}</p>
        </section>
      </div>

      <div className="case-roadmap">
        <div className="case-roadmap-heading">
          <p className="case-opening-label">{roadmapLabel}</p>
          <h3>{roadmap.title}</h3>
          <p>{roadmap.introduction}</p>
        </div>
        <ol aria-label="Project workflow">
          {roadmap.steps.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="case-judgment-grid">
        <section>
          <p className="case-opening-label">{decisionsLabel}</p>
          <ul>
            {decisions.map((decision) => (
              <li key={decision.title}>
                <strong>{decision.title}</strong> {decision.body}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="case-opening-label">{shortcutsLabel}</p>
          <ul>
            {shortcuts.map((shortcut) => (
              <li key={shortcut.title}>
                <strong>{shortcut.title}</strong> {shortcut.body}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <p className="case-opening-label">{checksLabel}</p>
          <ul>
            {evidence.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="case-opening-conclusion">
        <p className="case-opening-label">{conclusionLabel}</p>
        <div>{implication}</div>
      </div>
      <p className="case-opening-transition">{transition}</p>
    </section>
  );
}

export function NextEvidence({ id, title, introduction, items }) {
  return (
    <section className="case-next-evidence" aria-labelledby={`${id}-title`}>
      <header>
        <p className="case-opening-eyebrow">A concrete next step</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{introduction}</p>
      </header>
      <ul>
        {items.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.body}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
