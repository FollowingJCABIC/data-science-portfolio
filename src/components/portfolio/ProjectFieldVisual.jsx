export default function ProjectFieldVisual({ project, compact = false }) {
  return (
    <figure className={`field-visual${compact ? " is-compact" : ""}`} aria-label={project.visual.accessibleLabel}>
      <figcaption>{project.visual.caption}</figcaption>
      <div className="field-visual-flow">
        {project.visual.nodes.map((node, index) => (
          <div className="field-visual-step" key={node.title}>
            <span>{node.label}</span>
            <strong>{node.title}</strong>
            {compact ? null : <p>{node.description}</p>}
            {index < project.visual.nodes.length - 1 ? <i aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
      {compact ? null : <p className="field-visual-note">{project.visual.note}</p>}
    </figure>
  );
}
