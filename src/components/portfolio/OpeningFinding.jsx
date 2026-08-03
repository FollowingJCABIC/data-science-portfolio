function EvidenceList({ group, variant, index }) {
  const List = variant === "product" && index === 0 ? "ol" : "ul";

  return (
    <article className="opening-finding-evidence-group">
      <h3>{group.label}</h3>
      <List className="opening-finding-evidence-list">
        {group.items.map((item) => (
          <li key={`${group.label}-${item.label}`}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <small>{item.detail}</small>
          </li>
        ))}
      </List>
    </article>
  );
}

export default function OpeningFinding({ summary, variant = "default" }) {
  const content = summary?.openingFinding;

  if (!content) return null;

  const titleId = `${summary.slug}-opening-finding-title`;

  return (
    <section
      className={`opening-finding opening-finding-${variant}`}
      aria-labelledby={titleId}
    >
      <header className="opening-finding-header">
        <p className="portfolio-eyebrow">{content.heading}</p>
        <h2 id={titleId}>{content.finding}</h2>
      </header>

      <div className="opening-finding-body">
        <div className="opening-finding-evidence">
          {content.evidenceGroups.map((group, index) => (
            <EvidenceList
              key={group.label}
              group={group}
              index={index}
              variant={variant}
            />
          ))}
        </div>

        <div className="opening-finding-reading" aria-label="Interpretation, decision, and limitation">
          <section>
            <h3>Interpretation</h3>
            <p>{content.interpretation}</p>
          </section>
          <section>
            <h3>Decision</h3>
            <p>{content.decision}</p>
          </section>
          <section>
            <h3>Limit</h3>
            <p>{content.limitation}</p>
          </section>
        </div>
      </div>
    </section>
  );
}
