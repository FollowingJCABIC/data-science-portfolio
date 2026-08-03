import { useEffect } from "react";
import { Navigate, useParams } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import {
  FindingPanel,
  PreviousNextNavigation,
  ProjectBreadcrumbs,
  ProjectLocalNav,
  ProjectSections,
  ProjectVisual,
  SupportingPageGuide,
  TechnicalLinks,
} from "../components/portfolio/ProjectNetworkComponents.jsx";
import { getProjectNetwork, getProjectPage } from "../content/projectNetworks.js";
import { trackPortfolioEvent } from "../lib/portfolioAnalytics.js";

const SITE_URL = "https://website-react-fbd.vercel.app";

export default function ProjectNetworkPage({ projectSlug: explicitProjectSlug }) {
  const params = useParams();
  const projectSlug = explicitProjectSlug || params.projectSlug;
  const pageSlug = params.pageSlug || "overview";
  const network = getProjectNetwork(projectSlug);
  const page = network ? getProjectPage(projectSlug, pageSlug) : null;

  useEffect(() => {
    if (!network || !page) return;
    trackPortfolioEvent("project_subpage_opened", {
      project: network.slug,
      page: page.slug,
      path: page.route,
      pageType: page.slug === "overview" ? "project-overview" : "project-supporting-page",
    });
  }, [network, page]);

  if (!network) return <Navigate to="/data-science" replace />;
  if (!page) return <Navigate to={`/data-science/${network.slug}`} replace />;

  const canonical = `${SITE_URL}${page.route}`;
  const isOverview = page.slug === "overview";

  return (
    <article className={`project-network project-network-${network.accent}`}>
      <PageMeta
        title={page.seoTitle}
        description={page.metaDescription}
        canonical={canonical}
      />

      <ProjectBreadcrumbs network={network} page={page} />
      <ProjectLocalNav network={network} page={page} />

      <header className="project-network-hero">
        <p className="portfolio-eyebrow">{page.orientation}</p>
        <h1>{isOverview ? network.title : page.question}</h1>
        {isOverview ? <p className="project-network-question">{page.question}</p> : null}
        <p className="project-network-answer">{page.answer}</p>
      </header>

      <FindingPanel network={network} page={page} />
      <ProjectVisual visual={page.visual} />
      <SupportingPageGuide network={network} page={page} />
      <ProjectSections sections={page.sections} network={network} page={page} />
      <TechnicalLinks network={network} page={page} />
      <PreviousNextNavigation network={network} page={page} />
    </article>
  );
}
