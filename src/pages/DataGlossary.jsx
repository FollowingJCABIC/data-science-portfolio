import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import { GLOSSARY_GROUPS, GLOSSARY_TERMS } from "../content/glossaryTerms.js";

export default function DataGlossary() {
  const groupedTerms = GLOSSARY_GROUPS.map((group) => ({
    ...group,
    terms: GLOSSARY_TERMS.filter((term) => term.group === group.id).sort((a, b) =>
      a.label.localeCompare(b.label),
    ),
  })).filter((group) => group.terms.length > 0);

  return (
    <article className="data-glossary-page">
      <PageMeta
        title="Data Terms Explained | Jose Gabriel Chavez"
        description="Plain-language definitions for technical terms used in Jose Gabriel Chavez's data-science portfolio."
        canonical="https://website-react-fbd.vercel.app/data-science/glossary"
      />

      <header className="portfolio-page-hero">
        <Link className="portfolio-back-link" to="/data-science">
          Back to data science
        </Link>
        <p className="portfolio-eyebrow">Plain-language glossary</p>
        <h1>Technical terms explained without leaving the project pages.</h1>
        <p>
          These are the data and modeling terms used across the public case studies.
          The same definitions appear inline when a term is marked in a project page.
        </p>
      </header>

      <section className="portfolio-section glossary-index" aria-labelledby="glossary-index-title">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-eyebrow">Data terms</p>
            <h2 id="glossary-index-title">Definitions used on this portfolio</h2>
          </div>
          <p>
            The goal is not to replace the methods sections. It is to make the main
            pages readable before a visitor opens the notebooks, SQL, or repositories.
          </p>
        </div>

        {groupedTerms.map((group) => (
          <section key={group.id} className="glossary-group" aria-labelledby={`${group.id}-title`}>
            <h3 id={`${group.id}-title`}>{group.label}</h3>
            <dl>
              {group.terms.map((term) => (
                <div key={term.id} id={term.id} className="glossary-entry">
                  <dt>{term.label}</dt>
                  <dd>
                    <p>{term.definition}</p>
                    {term.projectContext ? <p>{term.projectContext}</p> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </section>
    </article>
  );
}
