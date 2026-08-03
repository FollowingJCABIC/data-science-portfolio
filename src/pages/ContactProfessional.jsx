import PageMeta from "../components/PageMeta.jsx";
import SiteContactLinks from "../components/SiteContactLinks.jsx";
import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";
import { trackPortfolioEvent } from "../lib/portfolioAnalytics.js";

export default function ContactProfessional() {
  return (
    <div className="contact-professional-page academic-page">
      <PageMeta
        title="Contact Jose Gabriel Chavez"
        description="Contact Jose Gabriel Chavez about mathematics teaching, academic work, data science, or quantitative analysis."
        canonical="https://website-react-fbd.vercel.app/contact"
      />

      <header className="academic-hero contact-professional-hero">
        <p className="portfolio-eyebrow">Contact</p>
        <h1>Let’s talk about the work.</h1>
        <p>
          I welcome conversations about college and university teaching, secondary
          mathematics, academic collaboration, data science, and quantitative analysis.
          Email is the most direct way to reach me.
        </p>
        <a
          className="contact-email"
          href={`mailto:${PORTFOLIO_PROFILE.email}`}
          onClick={() => trackPortfolioEvent("contact_opened", { source: "contact-page-hero", linkType: "email" })}
        >
          {PORTFOLIO_PROFILE.email}
        </a>
      </header>

      <section className="contact-professional-links" aria-labelledby="contact-links-title">
        <div>
          <p className="portfolio-eyebrow">Professional links</p>
          <h2 id="contact-links-title">Résumé, work, and professional profiles</h2>
        </div>
        <SiteContactLinks includeResume />
      </section>
    </div>
  );
}
