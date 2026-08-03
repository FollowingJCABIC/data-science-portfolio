const ALLOWED_EVENTS = new Set([
  "page_view",
  "project_card_opened",
  "project_subpage_opened",
  "project_nav_clicked",
  "project_overview_returned",
  "previous_page_clicked",
  "next_page_clicked",
  "full_analysis_opened",
  "repository_opened",
  "technical_methods_opened",
  "resume_opened",
  "contact_opened",
  "outbound_project_link",
  "scroll_depth_reached",
]);

const ALLOWED_PROPERTIES = new Set([
  "project",
  "page",
  "destination",
  "source",
  "depth",
  "path",
  "pageType",
  "linkType",
  "device",
  "referrerCategory",
]);

function doNotTrackEnabled() {
  if (typeof navigator === "undefined") return false;
  return navigator.doNotTrack === "1" || window.doNotTrack === "1";
}

function cleanProperties(properties = {}) {
  return Object.fromEntries(
    Object.entries(properties)
      .filter(([key, value]) => ALLOWED_PROPERTIES.has(key) && value !== undefined && value !== null)
      .map(([key, value]) => {
        if (typeof value === "string") return [key, value.slice(0, 120)];
        return [key, value];
      }),
  );
}

function sendVercelEvent(name, properties) {
  if (typeof window.va !== "function") return false;

  try {
    window.va("event", { name, data: properties });
    return true;
  } catch (_error) {
    try {
      window.va("event", name, properties);
      return true;
    } catch (__error) {
      return false;
    }
  }
}

function sendGtagEvent(name, properties) {
  if (typeof window.gtag !== "function") return false;
  window.gtag("event", name, properties);
  return true;
}

function sendPlausibleEvent(name, properties) {
  if (typeof window.plausible !== "function") return false;
  window.plausible(name, { props: properties });
  return true;
}

export function getDeviceCategory() {
  if (typeof window === "undefined") return "unknown";
  if (window.matchMedia("(max-width: 640px)").matches) return "mobile";
  if (window.matchMedia("(max-width: 1024px)").matches) return "tablet";
  return "desktop";
}

export function getReferrerCategory() {
  if (typeof document === "undefined" || !document.referrer) return "direct";

  try {
    const referrer = new URL(document.referrer);
    if (referrer.hostname === window.location.hostname) return "internal";
    if (/google|bing|duckduckgo|yahoo/i.test(referrer.hostname)) return "search";
    if (/linkedin|github|twitter|x\.com/i.test(referrer.hostname)) return "social-or-profile";
    return "external";
  } catch (_error) {
    return "unknown";
  }
}

export function trackPortfolioEvent(name, properties = {}) {
  if (!ALLOWED_EVENTS.has(name)) return;
  if (typeof window === "undefined" || doNotTrackEnabled()) return;

  const cleaned = cleanProperties(properties);
  const sent =
    sendVercelEvent(name, cleaned) ||
    sendGtagEvent(name, cleaned) ||
    sendPlausibleEvent(name, cleaned);

  if (!sent && import.meta.env.DEV && import.meta.env.VITE_PORTFOLIO_ANALYTICS_DEBUG === "true") {
    console.info("[portfolio analytics]", name, cleaned);
  }
}
