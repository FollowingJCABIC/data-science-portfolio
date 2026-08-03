import { Link, NavLink, Outlet, useLocation } from "../lib/router.jsx";
import SiteContactLinks from "../components/SiteContactLinks.jsx";
import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";

const PORTFOLIO_DESTINATIONS = [
  { to: "/", label: "Home", end: true },
  { to: "/data-science", label: "Data Science" },
  { to: "/teaching", label: "Teaching" },
  { to: "/mathematics", label: "Mathematics" },
  { to: "/personal-projects", label: "Personal Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function getCurrentSection(pathname) {
  const destination = PORTFOLIO_DESTINATIONS
    .filter(({ to }) => to !== "/" && pathname.startsWith(to))
    .sort((a, b) => b.to.length - a.to.length)[0];

  return destination?.label || "Home";
}

export default function PortfolioLayout() {
  const { pathname } = useLocation();
  const currentSection = getCurrentSection(pathname);

  return (
    <div className="portfolio-app">
      <a className="skip-link" href="#portfolio-content">
        Skip to content
      </a>
      <header className="portfolio-header">
        <Link className="portfolio-brand" to="/" aria-label={`${PORTFOLIO_PROFILE.displayName} portfolio home`}>
          <img
            src={PORTFOLIO_PROFILE.portraitSrc}
            alt=""
            width={PORTFOLIO_PROFILE.portraitWidth}
            height={PORTFOLIO_PROFILE.portraitHeight}
          />
          <span>
            <strong>{PORTFOLIO_PROFILE.displayName}</strong>
            <small>Quantitative scientist &amp; educator</small>
          </span>
        </Link>
        <div className="portfolio-header-actions">
          <span className="portfolio-current-section" aria-label={`Current section: ${currentSection}`}>
            {currentSection}
          </span>
          <nav className="portfolio-nav" aria-label="Portfolio">
            <details className="portfolio-menu">
              <summary>
                <span>Explore site</span>
                <span className="portfolio-menu-chevron" aria-hidden="true">⌄</span>
              </summary>
              <div className="portfolio-menu-panel">
                <p>Go to</p>
                {PORTFOLIO_DESTINATIONS.map(({ to, label, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                  >
                    {label}
                  </NavLink>
                ))}
              </div>
            </details>
          </nav>
        </div>
      </header>

      <main id="portfolio-content" className="portfolio-main">
        <Outlet />
      </main>

      <footer className="portfolio-footer">
        <p>{PORTFOLIO_PROFILE.displayName} · {PORTFOLIO_PROFILE.professionalLabel}</p>
        <SiteContactLinks includeResume />
      </footer>
    </div>
  );
}
