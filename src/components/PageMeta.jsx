import { useEffect } from "react";

const DEFAULT_DESCRIPTION =
  "Quantitative work by Jose Gabriel Chavez, a mathematics Ph.D. using SQL, Python, statistics, modeling, and clear communication to study real-world systems.";

function upsertMeta(selector, attribute, value) {
  let meta = document.querySelector(selector);
  if (!meta) {
    meta = document.createElement("meta");
    const [name, key] = attribute;
    meta.setAttribute(name, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", value);
}

export default function PageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  image,
  structuredData,
}) {
  useEffect(() => {
    document.title = title;

    upsertMeta('meta[name="description"]', ["name", "description"], description);
    upsertMeta('meta[property="og:title"]', ["property", "og:title"], title);
    upsertMeta('meta[property="og:description"]', ["property", "og:description"], description);
    upsertMeta('meta[property="og:type"]', ["property", "og:type"], "website");
    upsertMeta('meta[name="twitter:card"]', ["name", "twitter:card"], image ? "summary_large_image" : "summary");
    upsertMeta('meta[name="twitter:title"]', ["name", "twitter:title"], title);
    upsertMeta('meta[name="twitter:description"]', ["name", "twitter:description"], description);
    if (image) {
      upsertMeta('meta[property="og:image"]', ["property", "og:image"], image);
      upsertMeta('meta[name="twitter:image"]', ["name", "twitter:image"], image);
    } else {
      document.querySelector('meta[property="og:image"]')?.remove();
      document.querySelector('meta[name="twitter:image"]')?.remove();
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonical);
      upsertMeta('meta[property="og:url"]', ["property", "og:url"], canonical);
    } else {
      canonicalLink?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    }

    let structuredDataScript = document.querySelector(
      'script[data-page-structured-data="true"]',
    );
    if (structuredData) {
      if (!structuredDataScript) {
        structuredDataScript = document.createElement("script");
        structuredDataScript.type = "application/ld+json";
        structuredDataScript.dataset.pageStructuredData = "true";
        document.head.appendChild(structuredDataScript);
      }
      structuredDataScript.textContent = JSON.stringify(structuredData);
    } else {
      structuredDataScript?.remove();
    }

    return () => {
      document.querySelector('script[data-page-structured-data="true"]')?.remove();
    };
  }, [canonical, description, image, structuredData, title]);

  return null;
}
