export default function ModelComparisonChart({ items, compact = false, label = "Model macro F1 comparison" }) {
  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <figure className={`portfolio-chart ${compact ? "is-compact" : ""}`} aria-label={label}>
      {!compact ? <figcaption>{label}</figcaption> : null}
      <div className="portfolio-chart-rows">
        {items.map((item) => (
          <div
            className={`portfolio-chart-row ${item.selected ? "is-selected" : ""}`}
            key={item.label}
          >
            <div className="portfolio-chart-label">
              <span>{item.label}</span>
              {item.selected ? <strong>Selected</strong> : item.baseline ? <strong>Baseline</strong> : null}
            </div>
            <div className="portfolio-chart-track" aria-hidden="true">
              <span style={{ width: `${Math.max((item.value / maxValue) * 100, 2)}%` }} />
            </div>
            <span className="portfolio-chart-value">{item.value.toFixed(3)}</span>
          </div>
        ))}
      </div>
      <p className="portfolio-chart-note">Macro F1 on the generated dataset. Values are shown directly for comparison.</p>
    </figure>
  );
}
