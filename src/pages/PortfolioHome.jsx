import { Link } from "../lib/router.jsx";
import PortfolioHero from "../components/portfolio/PortfolioHero.jsx";
import PageMeta from "../components/PageMeta.jsx";
import SiteContactLinks from "../components/SiteContactLinks.jsx";
import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";
import { trackPortfolioEvent } from "../lib/portfolioAnalytics.js";

const SELECTED_WORK = [
  {
    label: "Completed case study",
    title: "Learning Analytics: Engagement, Assessment, and Outcome Forecasting",
    description:
      "Student disengagement became visible before course completion, but the early-warning model was suitable only for limited human review.",
    to: "/data-science/learning-analytics",
  },
  {
    label: "Completed case study",
    title: "Product Analytics: Funnel, Retention, and Revenue Intelligence",
    description:
      "The largest funnel loss occurred before product view, making discovery a more urgent investigation than checkout.",
    to: "/data-science/product-analytics",
  },
  {
    label: "Completed case study",
    title: "Mental Health Treatment Analytics",
    description:
      "Near-zero average distress change concealed substantial individual movement, with elevated distress persisting for nearly two-thirds of the baseline-elevated group.",
    to: "/data-science/mental-health-treatment-analytics",
  },
  {
    label: "Current quantitative research · Completed Release 1",
    title: "From Search to Hire",
    description:
      "A validated descriptive release using seven years of CPS records, a 2018 supplement, and O*NET occupation descriptions to study labor-market transitions.",
    to: "/personal-projects/from-search-to-hire",
  },
  {
    label: "Secondary pathway · Teaching and mathematics",
    title: "University, secondary, and individual mathematics teaching",
    description:
      "Seven years of university mathematics instruction followed by secondary-school, computer-science, and tutoring work.",
    to: "/teaching",
  },
];

export default function PortfolioHome() {
  function trackSelectedWork(item) {
    if (!item.to?.startsWith("/data-science/")) return;
    trackPortfolioEvent("project_card_opened", {
      project: item.to.split("/").pop(),
      page: "home",
      destination: item.to.split("/").pop(),
      source: "home-selected-work",
    });
  }

  return (
    <div className="portfolio-home professional-home">
      <PageMeta
        title="Jose Gabriel Chavez | Quantitative Scientist & Data Science Portfolio"
        description="Jose Gabriel Chavez is a mathematics Ph.D. and quantitative scientist using SQL, Python, statistics, and clear communication to study education, product behavior, healthcare, and labor-market transitions."
        canonical="https://website-react-fbd.vercel.app/"
        image="https://website-react-fbd.vercel.app/images/jose-chavez-portrait.webp"
      />

      <PortfolioHero />

      <section className="professional-introduction" aria-labelledby="professional-introduction-title">
        <div>
          <p className="portfolio-eyebrow">How I work</p>
          <h2 id="professional-introduction-title">I investigate how people move through real systems.</h2>
        </div>
        <div>
          <p>
            My completed case studies examine course participation, ecommerce behavior,
            psychological distress and recorded care, and labor-market transitions. I
            begin by learning what one record means and which decisions the data can
            actually support.
          </p>
          <p>
            My research background as a mathematics Ph.D. shapes the work: I define
            the question precisely, test the assumptions, and make the stopping point
            of a conclusion as visible as the result. Teaching remains an important
            second part of that story because difficult analysis is useful only when
            another person can understand it.
          </p>
        </div>
      </section>

      <section className="professional-pathways" aria-labelledby="professional-pathways-title">
        <header>
          <p className="portfolio-eyebrow">Professional focus</p>
          <h2 id="professional-pathways-title">Quantitative work first, with teaching and mathematical communication alongside it.</h2>
        </header>

        <article className="professional-pathway professional-pathway-data professional-pathway-primary">
          <figure>
            <img
              src="/images/data-science/product-analytics/ordered-session-funnel.png"
              alt="An ordered ecommerce journey chart from product discovery through purchase."
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div>
            <p className="portfolio-eyebrow">Primary pathway · Data Science &amp; Quantitative Work</p>
            <h3>Real source records, inspectable methods, and direct conclusions</h3>
            <p>
              I use SQL to establish dependable analytical records and Python for
              statistical estimation, model evaluation, and reproducible checks. The
              completed work covers learning, product, and healthcare analytics; my
              current labor-market research extends the same approach.
            </p>
            <div className="professional-inline-links">
              <Link to="/data-science">View completed case studies</Link>
            </div>
          </div>
        </article>

        <article className="professional-pathway professional-pathway-teaching">
          <figure>
            <img
              src="/images/mathematics-classroom-hero.webp"
              alt="An empty university mathematics classroom with a chalkboard."
              width="1680"
              height="945"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div>
            <p className="portfolio-eyebrow">Secondary pathway · Teaching &amp; Mathematical Communication</p>
            <h3>Technical depth explained with patience and structure</h3>
            <p>
              My experience includes university calculus, recitation and tutoring,
              middle- and high-school mathematics, computer science, test preparation,
              and proof-based mathematical research.
            </p>
            <div className="professional-inline-links">
              <Link to="/teaching">Teaching profile</Link>
              <Link to="/mathematics">Mathematics &amp; research</Link>
            </div>
          </div>
        </article>
      </section>

      <section className="professional-selected-work" aria-labelledby="selected-work-title">
        <header>
          <p className="portfolio-eyebrow">Selected work</p>
          <h2 id="selected-work-title">Start with the completed case studies.</h2>
        </header>
        <div className="professional-work-list">
          {SELECTED_WORK.map((item, index) => {
            const content = (
              <>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p>{item.label}</p>
                  <h3>{item.title}</h3>
                  <small>{item.description}</small>
                </div>
                <b aria-hidden="true">View</b>
              </>
            );

            return item.to ? (
              <Link key={item.title} to={item.to} onClick={() => trackSelectedWork(item)}>{content}</Link>
            ) : (
              <a key={item.title} href={item.href} target="_blank" rel="noreferrer">{content}</a>
            );
          })}
        </div>
      </section>

      <section className="professional-documents" aria-labelledby="professional-documents-title">
        <div>
          <p className="portfolio-eyebrow">Professional documents</p>
          <h2 id="professional-documents-title">Quantitative work, mathematics, and teaching in one current résumé</h2>
          <p>
            The current résumé includes my mathematics education, university and
            secondary teaching, publications, Python and SQL work, and the three
            principal data-science projects.
          </p>
        </div>
        <a
          className="portfolio-button portfolio-button-primary"
          href={PORTFOLIO_PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackPortfolioEvent("resume_opened", { source: "home-resume", linkType: "resume" })}
        >
          View professional résumé
        </a>
      </section>

      <section className="professional-contact" aria-labelledby="professional-contact-title">
        <div>
          <p className="portfolio-eyebrow">Contact</p>
          <h2 id="professional-contact-title">Quantitative, research, and teaching conversations are all welcome.</h2>
        </div>
        <SiteContactLinks includeResume />
      </section>
    </div>
  );
}
