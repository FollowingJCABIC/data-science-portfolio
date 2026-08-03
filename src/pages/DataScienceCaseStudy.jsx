import { Link, Navigate, useParams } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import ModelComparisonChart from "../components/portfolio/ModelComparisonChart.jsx";
import ProjectFieldVisual from "../components/portfolio/ProjectFieldVisual.jsx";
import { getDataScienceProject } from "../content/dataScienceProjects.js";

function BulletPanel({ title, items }) {
  return (
    <section className="case-panel">
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

function TechnicalResults({ project }) {
  return (
    <details className="case-technical-results">
      <summary>
        <span>See the exact model results</span>
        <small>Model comparisons, checks, and scores</small>
      </summary>
      <div className="case-technical-body">
        <p>{project.syntheticDataNotice}</p>
        <div className="case-technical-layout">
          <ModelComparisonChart items={project.modelComparison} label={`${project.title} macro F1 by model`} />
          <div className="case-check-list">
            <h3>Checks I used</h3>
            {project.robustnessMetrics.map((metric) => (
              <div key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value.toFixed(3)}</strong>
              </div>
            ))}
            <p>{project.technicalInterpretation}</p>
          </div>
        </div>
      </div>
    </details>
  );
}

export default function DataScienceCaseStudy() {
  const { slug } = useParams();
  const project = getDataScienceProject(slug);

  if (!project) return <Navigate to="/data-science" replace />;

  return (
    <article className={`case-study case-study-${project.slug}`}>
      <PageMeta
        title={`${project.title} | Jose Gabriel Chavez`}
        description={`${project.cardIntroduction} A case study built with synthetic data.`}
      />

      <header className="case-study-hero">
        <div className="case-study-hero-copy">
          <Link className="portfolio-back-link" to="/data-science">Back to all data projects</Link>
          <p className="portfolio-eyebrow">A smaller modeling study</p>
          <h1>{project.title}</h1>
          <p className="case-question">{project.heroStatement}</p>
          <p className="case-summary">{project.summary}</p>
          <p className="case-data-note">
            I used generated data here so I could test the modeling decisions openly. The results describe this
            experiment, not real people.
          </p>
          <div className="case-hero-materials">
            <a className="portfolio-button portfolio-button-primary" href={project.materials[0].href} target="_blank" rel="noreferrer">
              Open research PDF
            </a>
            <a className="portfolio-text-link" href={project.materials[1].href} download>
              Download raw CSV
            </a>
          </div>
        </div>
        <ProjectFieldVisual project={project} />
      </header>

      <section className="case-section case-field-introduction" aria-labelledby="field-introduction-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">Before I built the model</p>
          <h2 id="field-introduction-title">First, what do these records represent?</h2>
        </div>
        <div className="case-reading-layout">
          <div className="case-prose">
            {project.field.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <aside className="case-field-principles">
            <h3>What I kept in mind</h3>
            <ul>{project.field.principles.map((principle) => <li key={principle}>{principle}</li>)}</ul>
          </aside>
        </div>
      </section>

      <section className="case-section" aria-labelledby="project-story-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">The question I wanted to explore</p>
          <h2 id="project-story-title">Why I chose this problem</h2>
        </div>
        <div className="case-story-grid">
          <div>
            <span>What I asked</span>
            <p>{project.question}</p>
          </div>
          <div>
            <span>Why it interested me</span>
            <p>{project.projectStory.motivation}</p>
          </div>
          <div>
            <span>Who would make sense of the result</span>
            <p>{project.decisionContext.owner}</p>
          </div>
          <div>
            <span>What the model should never decide</span>
            <p>{project.decisionContext.notAutomated}</p>
          </div>
        </div>
      </section>

      <section className="case-section" aria-labelledby="workflow-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">How I worked through it</p>
          <h2 id="workflow-title">From an open question to a checked result</h2>
          <p>{project.projectStory.approach}</p>
        </div>
        <ol className="case-workflow">
          {project.workflow.map((step) => (
            <li key={step.title}>
              <span>{step.label}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="case-section case-findings" aria-labelledby="findings-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">What I found</p>
          <h2 id="findings-title">{project.findingsHeadline}</h2>
          <p>{project.projectStory.interpretation}</p>
        </div>
        <div className="case-finding-list">
          {project.findings.map((finding) => (
            <article key={finding.title}>
              <h3>{finding.title}</h3>
              <p>{finding.description}</p>
            </article>
          ))}
        </div>
        <TechnicalResults key={project.slug} project={project} />
      </section>

      <section className="case-section" aria-labelledby="boundaries-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">Where I stop the claim</p>
          <h2 id="boundaries-title">What this experiment does and does not tell us</h2>
          <p>{project.responsibleUse}</p>
        </div>
        <div className="limitations-grid">
          <BulletPanel title="What I can show" items={project.limitations.shows} />
          <BulletPanel title="What I cannot show" items={project.limitations.doesNotShow} />
        </div>
      </section>

      <section className="case-section case-materials" aria-labelledby="materials-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">Work with the project files</p>
          <h2 id="materials-title">Open the write-up or explore the data yourself</h2>
          <p>
            The raw CSV shows the generated records before I changed them. The processed CSV includes the additional
            columns I created for the models, so it is the easier place to begin reproducing the experiment.
          </p>
        </div>
        <div className="case-material-list">
          {project.materials.map((material) => (
            <a
              key={material.href}
              href={material.href}
              download={material.download || undefined}
              target={material.download ? undefined : "_blank"}
              rel={material.download ? undefined : "noreferrer"}
            >
              <span>{material.type}</span>
              <div>
                <strong>{material.title}</strong>
                <p>{material.detail}</p>
              </div>
              <b>{material.action}</b>
            </a>
          ))}
        </div>
      </section>

      <section className="case-section case-project-files" aria-labelledby="project-files-title">
        <div className="case-section-heading">
          <p className="portfolio-eyebrow">See the code behind the page</p>
          <h2 id="project-files-title">This is the working project, not just its summary</h2>
          <p>
            I kept the data generator, preparation steps, model training, checks, and reports together so the path from
            the original question to the numbers on this page can be followed.
          </p>
        </div>
        <div className="case-file-map">
          {project.fileMap.map((item) => (
            <div key={item.path}>
              <code>{item.path}</code>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="case-study-footer">
        <div>
          <p className="portfolio-eyebrow">Keep exploring</p>
          <h2>Return to the other data projects</h2>
        </div>
        <Link className="portfolio-button" to="/data-science">See all data projects</Link>
      </footer>
    </article>
  );
}
