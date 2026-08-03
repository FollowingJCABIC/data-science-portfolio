import { useEffect, useRef } from "react";
import { useLocation } from "../../lib/router.jsx";
import {
  getDeviceCategory,
  getReferrerCategory,
  trackPortfolioEvent,
} from "../../lib/portfolioAnalytics.js";

export default function PageAnalyticsTracker() {
  const location = useLocation();
  const depthsReached = useRef(new Set());

  useEffect(() => {
    depthsReached.current = new Set();
    trackPortfolioEvent("page_view", {
      path: location.pathname,
      pageType: location.pathname.startsWith("/data-science") ? "data-science" : "portfolio",
      device: getDeviceCategory(),
      referrerCategory: getReferrerCategory(),
    });
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    function onScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const depth = Math.min(100, Math.round((window.scrollY / scrollable) * 100));

      for (const milestone of [25, 50, 75, 100]) {
        if (depth >= milestone && !depthsReached.current.has(milestone)) {
          depthsReached.current.add(milestone);
          trackPortfolioEvent("scroll_depth_reached", {
            path: location.pathname,
            depth: milestone,
            pageType: location.pathname.startsWith("/data-science") ? "data-science" : "portfolio",
          });
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  return null;
}
