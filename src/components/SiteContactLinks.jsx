import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";
import { trackPortfolioEvent } from "../lib/portfolioAnalytics.js";

export default function SiteContactLinks({ includeResume = false }) {
  return (
    <nav className="site-contact-links" aria-label={`Contact ${PORTFOLIO_PROFILE.displayName}`}>
      <a
        href={PORTFOLIO_PROFILE.linkedinUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackPortfolioEvent("contact_opened", { source: "contact-links", linkType: "linkedin" })}
      >
        LinkedIn
      </a>
      <a
        href={PORTFOLIO_PROFILE.githubUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackPortfolioEvent("contact_opened", { source: "contact-links", linkType: "github" })}
      >
        GitHub
      </a>
      <a
        href={`mailto:${PORTFOLIO_PROFILE.email}`}
        onClick={() => trackPortfolioEvent("contact_opened", { source: "contact-links", linkType: "email" })}
      >
        Email
      </a>
      {includeResume ? (
        <a
          href={PORTFOLIO_PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackPortfolioEvent("resume_opened", { source: "contact-links", linkType: "resume" })}
        >
          Resume
        </a>
      ) : null}
    </nav>
  );
}
