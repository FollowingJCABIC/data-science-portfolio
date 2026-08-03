import { Link } from "../../lib/router.jsx";
import SiteContactLinks from "../SiteContactLinks.jsx";
import { PORTFOLIO_PROFILE } from "../../content/portfolioProfile.js";
import { trackPortfolioEvent } from "../../lib/portfolioAnalytics.js";

export default function PortfolioHero() {
  return (
    <section className="portfolio-hero professional-hero" aria-labelledby="portfolio-hero-title">
      <div className="professional-hero-content">
        <div className="portfolio-hero-copy professional-hero-copy">
          <p className="portfolio-eyebrow">{PORTFOLIO_PROFILE.eyebrow}</p>
          <h1 id="portfolio-hero-title">{PORTFOLIO_PROFILE.displayName}</h1>
          <p className="professional-hero-title">{PORTFOLIO_PROFILE.headline}</p>
          <p>{PORTFOLIO_PROFILE.summary}</p>
          <div className="portfolio-actions professional-hero-actions">
            <Link
              className="portfolio-button portfolio-button-primary professional-primary-path-button"
              to="/data-science"
            >
              View completed case studies
            </Link>
            {PORTFOLIO_PROFILE.resumeUrl ? (
              <a
                className="professional-document-link"
                href={PORTFOLIO_PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackPortfolioEvent("resume_opened", { source: "hero-resume", linkType: "resume" })}
              >
                View professional résumé
              </a>
            ) : null}
          </div>
          <SiteContactLinks />
        </div>
        <img
          className="professional-hero-headshot"
          src={PORTFOLIO_PROFILE.portraitSrc}
          alt={PORTFOLIO_PROFILE.portraitAlt}
          width={PORTFOLIO_PROFILE.portraitWidth}
          height={PORTFOLIO_PROFILE.portraitHeight}
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
