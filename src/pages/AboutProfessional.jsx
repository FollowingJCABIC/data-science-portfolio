import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";

export default function AboutProfessional() {
  return (
    <div className="about-professional-page academic-page">
      <PageMeta
        title="About Jose Gabriel Chavez"
        description="About Jose Gabriel Chavez: mathematics Ph.D., educator, researcher, and quantitative scientist."
        canonical="https://website-react-fbd.vercel.app/about"
      />

      <header className="academic-hero about-professional-hero">
        <div>
          <p className="portfolio-eyebrow">About</p>
          <h1>I work where mathematics, teaching, and evidence meet.</h1>
          <p>
            I am a mathematics Ph.D., educator, and quantitative scientist. My
            professional life has included university calculus instruction, secondary
            mathematics and computer science, tutoring, set-theory research, and public
            data projects in education, product, healthcare, and labor.
          </p>
        </div>
        <figure>
          <img
            src={PORTFOLIO_PROFILE.portraitSrc}
            alt={PORTFOLIO_PROFILE.portraitAlt}
            width={PORTFOLIO_PROFILE.portraitWidth}
            height={PORTFOLIO_PROFILE.portraitHeight}
            decoding="async"
          />
          <figcaption>Jose Gabriel Chavez, Ph.D.</figcaption>
        </figure>
      </header>

      <section className="academic-section about-professional-story" aria-labelledby="about-story-title">
        <header>
          <p className="portfolio-eyebrow">The connection</p>
          <h2 id="about-story-title">The work changes, but the habits remain the same.</h2>
        </header>
        <div>
          <p>
            In a proof, a classroom explanation, or a data analysis, I begin by asking
            what the objects mean and what the assumptions allow. I want the reasoning
            to be clear enough that another person can follow it, question it, and find
            the point where a conclusion must stop.
          </p>
          <p>
            I earned a Ph.D. in mathematics from the University of North Texas and a
            B.S. in mathematics from UCLA. I communicate in English and Spanish and
            enjoy work that combines technical depth with patient explanation.
          </p>
        </div>
      </section>

      <section className="about-professional-paths" aria-label="Professional pathways">
        <Link to="/teaching"><span>Teaching</span><strong>Higher education and secondary mathematics</strong></Link>
        <Link to="/mathematics"><span>Research</span><strong>Set theory, publications, and mathematical writing</strong></Link>
        <Link to="/data-science"><span>Data science</span><strong>SQL, Python, statistics, and principal projects</strong></Link>
      </section>

      <section className="academic-contact-band">
        <div>
          <p className="portfolio-eyebrow">Contact</p>
          <h2>Discuss a teaching, academic, or quantitative opportunity.</h2>
        </div>
        <a href={`mailto:${PORTFOLIO_PROFILE.email}`}>{PORTFOLIO_PROFILE.email}</a>
      </section>
    </div>
  );
}
