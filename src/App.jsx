import { lazy, Suspense, useEffect, useMemo } from "react";
import {
  BrowserRouter,
  Navigate,
  OutletProvider,
  RouteParamsProvider,
  useLocation,
} from "./lib/router.jsx";
import PageAnalyticsTracker from "./components/portfolio/PageAnalyticsTracker.jsx";
import PortfolioLayout from "./layouts/PortfolioLayout.jsx";
import AboutProfessional from "./pages/AboutProfessional.jsx";
import ContactProfessional from "./pages/ContactProfessional.jsx";
import DataGlossary from "./pages/DataGlossary.jsx";
import DataScienceCaseStudy from "./pages/DataScienceCaseStudy.jsx";
import DataScienceOverview from "./pages/DataScienceOverview.jsx";
import EcommercePerformanceBiCaseStudy from "./pages/EcommercePerformanceBiCaseStudy.jsx";
import FaithFamilyCivicLifeOverview from "./pages/FaithFamilyCivicLifeFindings.jsx";
import FromSearchToHireOverview from "./pages/FromSearchToHireOverview.jsx";
import MathematicsResearch from "./pages/MathematicsResearch.jsx";
import PersonalProjects from "./pages/PersonalProjects.jsx";
import PortfolioHome from "./pages/PortfolioHome.jsx";
import ProjectNetworkPage from "./pages/ProjectNetworkPage.jsx";
import Teaching from "./pages/Teaching.jsx";

const Tutoring = lazy(() => import("./pages/Tutoring.jsx"));

const PROJECT_NETWORK_SLUGS = new Set([
  "learning-analytics",
  "product-analytics",
  "mental-health-treatment-analytics",
]);

function lazyPage(element) {
  return (
    <Suspense
      fallback={
        <section className="portfolio-page-hero">
          <p className="portfolio-eyebrow">Loading</p>
          <h1>Opening page...</h1>
        </section>
      }
    >
      {element}
    </Suspense>
  );
}

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

function projectNetworkElement(projectSlug, pageSlug) {
  return {
    element: <ProjectNetworkPage projectSlug={projectSlug} />,
    params: pageSlug ? { pageSlug } : {},
  };
}

function resolveRoute(rawPathname) {
  const pathname = normalizePath(rawPathname);
  const segments = pathname.split("/").filter(Boolean);

  if (pathname === "/") return { element: <PortfolioHome />, params: {} };
  if (pathname === "/data") return { element: <Navigate to="/data-science" replace />, params: {} };
  if (pathname === "/math") return { element: <Navigate to="/mathematics" replace />, params: {} };
  if (pathname === "/articles" || pathname.startsWith("/articles/")) {
    return { element: <Navigate to="/mathematics" replace />, params: {} };
  }

  if (segments[0] === "data-science") {
    const slug = segments[1];
    const pageSlug = segments[2];

    if (!slug) return { element: <DataScienceOverview />, params: {} };
    if (slug === "glossary" && !pageSlug) return { element: <DataGlossary />, params: {} };
    if (slug === "from-search-to-hire") {
      return { element: <Navigate to="/personal-projects/from-search-to-hire" replace />, params: {} };
    }
    if (slug === "tutoring-ops-analytics") {
      return { element: <Navigate to="/data-science/learning-analytics" replace />, params: {} };
    }
    if (PROJECT_NETWORK_SLUGS.has(slug)) return projectNetworkElement(slug, pageSlug);
    if (slug === "ecommerce-performance-bi" && !pageSlug) {
      return { element: <EcommercePerformanceBiCaseStudy />, params: {} };
    }
    if (!pageSlug) return { element: <DataScienceCaseStudy />, params: { slug } };
    return { element: <Navigate to="/data-science" replace />, params: {} };
  }

  if (segments[0] === "personal-projects") {
    if (!segments[1]) return { element: <PersonalProjects />, params: {} };
    if (segments[1] === "from-search-to-hire" && !segments[2]) {
      return { element: <FromSearchToHireOverview />, params: {} };
    }
    if (segments[1] === "faith-family-civic-life" && !segments[2]) {
      return { element: <FaithFamilyCivicLifeOverview />, params: {} };
    }
    return { element: <Navigate to="/personal-projects" replace />, params: {} };
  }

  if (pathname === "/teaching") return { element: <Teaching />, params: {} };
  if (pathname === "/mathematics") return { element: <MathematicsResearch />, params: {} };
  if (pathname === "/tutoring") return { element: lazyPage(<Tutoring />), params: {} };
  if (pathname === "/about") return { element: <AboutProfessional />, params: {} };
  if (pathname === "/contact") return { element: <ContactProfessional />, params: {} };

  return { element: <Navigate to="/" replace />, params: {} };
}

function PortfolioRoutes() {
  const location = useLocation();
  const route = useMemo(() => resolveRoute(location.pathname), [location.pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <>
      <PageAnalyticsTracker />
      <RouteParamsProvider params={route.params}>
        <OutletProvider outlet={route.element}>
          <PortfolioLayout />
        </OutletProvider>
      </RouteParamsProvider>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <PortfolioRoutes />
    </BrowserRouter>
  );
}
