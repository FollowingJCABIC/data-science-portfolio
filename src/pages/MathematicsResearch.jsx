import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";

export default function MathematicsResearch() {
  return (
    <div className="mathematics-research-page academic-page">
      <PageMeta
        title="Mathematics & Research | Jose Gabriel Chavez"
        description="Mathematical research, publications, and expository work by Jose Gabriel Chavez, Ph.D., with a focus on set theory and Aronszajn trees."
        canonical="https://website-react-fbd.vercel.app/mathematics"
      />

      <header className="academic-hero mathematics-research-hero">
        <p className="portfolio-eyebrow">Mathematics &amp; Research</p>
        <h1>Set theory, proof, and the structure of infinite mathematical objects</h1>
        <p>
          I earned my Ph.D. in mathematics at the University of North Texas. My
          doctoral research studied Aronszajn trees and when large families of these
          infinite structures remain distinct even after comparison on many levels.
        </p>
        <p>
          That research still shapes how I teach and work with data: define the object
          carefully, track the assumptions, and make every step of the argument
          available for inspection.
        </p>
      </header>

      <section className="academic-section research-focus" aria-labelledby="research-focus-title">
        <header>
          <p className="portfolio-eyebrow">Research focus</p>
          <h2 id="research-focus-title">Combinatorial set theory and Aronszajn trees</h2>
        </header>
        <div>
          <p>
            An Aronszajn tree is an uncountable tree with no equally long branch. My
            work concerns how such trees can be constructed and compared, particularly
            under the weaker notion of agreement on a closed, unbounded collection of
            levels.
          </p>
          <p>
            The dissertation proves existence results for families of Aronszajn trees
            that are pairwise not club isomorphic under several set-theoretic
            assumptions. The published paper with John Krueger develops strong
            rigidity and non-isomorphism results in that setting.
          </p>
        </div>
      </section>

      <section className="academic-section research-publications" aria-labelledby="research-publications-title">
        <header>
          <p className="portfolio-eyebrow">Publications &amp; dissertation</p>
          <h2 id="research-publications-title">Selected mathematical writing</h2>
        </header>
        <div>
          <article>
            <span>Journal article · 2022</span>
            <h3>Some Results on Non-Club Isomorphic Aronszajn Trees</h3>
            <p>
              Jose Chavez and John Krueger. <em>Notre Dame Journal of Formal Logic</em>,
              63(1), 109–120.
            </p>
            <a href="https://doi.org/10.1215/00294527-2022-0007" target="_blank" rel="noreferrer">
              Open the published article
            </a>
          </article>
          <article>
            <span>Doctoral dissertation · 2020</span>
            <h3>Results on Non-Club Isomorphic Aronszajn Trees</h3>
            <p>
              University of North Texas, Department of Mathematics. Doctoral
              dissertation, 94 pages.
            </p>
            <a href="https://digital.library.unt.edu/ark:/67531/metadc1707408/" target="_blank" rel="noreferrer">
              Open the UNT library record
            </a>
          </article>
        </div>
      </section>

      <section className="academic-section research-education" aria-labelledby="research-education-title">
        <header>
          <p className="portfolio-eyebrow">Academic background</p>
          <h2 id="research-education-title">Mathematics at UNT and UCLA</h2>
        </header>
        <dl>
          <div>
            <dt>Ph.D. in Mathematics</dt>
            <dd>University of North Texas, 2020 · GPA 3.9</dd>
          </div>
          <div>
            <dt>B.S. in Mathematics</dt>
            <dd>University of California, Los Angeles, 2013</dd>
          </div>
        </dl>
      </section>

      <section className="academic-contact-band">
        <div>
          <p className="portfolio-eyebrow">Continue exploring</p>
          <h2>Read the research record or continue through the public portfolio.</h2>
        </div>
        <div className="academic-contact-actions">
          <Link to="/teaching">Teaching profile</Link>
          <a href={PORTFOLIO_PROFILE.resumeUrl} target="_blank" rel="noreferrer">Professional résumé</a>
        </div>
      </section>
    </div>
  );
}
