import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = (process.argv[2] || process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:4173").replace(/\/$/, "");
const screenshotDir = path.resolve("tmp", "browser-checks");

const routes = [
  "/",
  "/data-science",
  "/data-science/learning-analytics",
  "/data-science/learning-analytics/assessment-risk",
  "/data-science/product-analytics",
  "/data-science/product-analytics/funnel",
  "/data-science/mental-health-treatment-analytics",
  "/data-science/mental-health-treatment-analytics/distress-over-time",
  "/personal-projects/from-search-to-hire",
  "/teaching",
  "/mathematics",
  "/tutoring",
  "/about",
  "/contact",
];

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

await mkdir(screenshotDir, { recursive: true });

const browser = await chromium.launch();
const consoleErrors = [];

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(`${viewport.name}: ${message.text()}`);
    });
    page.on("pageerror", (error) => {
      consoleErrors.push(`${viewport.name}: ${error.message}`);
    });

    for (const route of routes) {
      const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
      assert.ok(response?.ok(), `${viewport.name} ${route} returned ${response?.status()}`);
      await page.locator("main").waitFor({ state: "visible" });

      const snapshot = await page.evaluate(() => {
        const root = document.documentElement;
        const bodyText = document.body.innerText.trim();
        const images = [...document.images].map((image) => ({
          src: image.currentSrc || image.src,
          complete: image.complete,
          naturalWidth: image.naturalWidth,
          hasAlt: image.hasAttribute("alt"),
        }));
        const main = document.querySelector("main");
        const h1 = document.querySelector("h1");

        return {
          bodyTextLength: bodyText.length,
          title: document.title,
          hasMain: Boolean(main),
          hasH1: Boolean(h1 && h1.textContent.trim()),
          horizontalOverflow: root.scrollWidth - window.innerWidth,
          images,
        };
      });

      assert.ok(snapshot.title.length > 0, `${viewport.name} ${route} is missing a document title`);
      assert.ok(snapshot.hasMain, `${viewport.name} ${route} is missing a main landmark`);
      assert.ok(snapshot.hasH1, `${viewport.name} ${route} is missing an h1`);
      assert.ok(snapshot.bodyTextLength > 100, `${viewport.name} ${route} rendered too little text`);
      assert.ok(snapshot.horizontalOverflow <= 2, `${viewport.name} ${route} has horizontal overflow of ${snapshot.horizontalOverflow}px`);

      for (const image of snapshot.images) {
        assert.ok(image.hasAlt, `${viewport.name} ${route} image is missing alt text: ${image.src}`);
        assert.ok(image.complete && image.naturalWidth > 0, `${viewport.name} ${route} image failed to load: ${image.src}`);
      }

      const fileSafeRoute = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
      await page.screenshot({
        path: path.join(screenshotDir, `${viewport.name}-${fileSafeRoute}.png`),
        fullPage: true,
      });
    }

    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await page.getByText("Explore site").click();
    await page.getByRole("link", { name: /^Data Science$/i }).click();
    await page.waitForURL("**/data-science");
    await page.locator('a[href="/data-science/learning-analytics"]').first().click();
    await page.waitForURL("**/data-science/learning-analytics");
    await page.getByRole("link", { name: /Data and Methods|Methods/i }).first().click();
    await page.waitForURL("**/data-science/learning-analytics/data-methods");

    await page.close();
  }

  assert.deepEqual(consoleErrors, [], `Browser console errors:\n${consoleErrors.join("\n")}`);
  console.log(`Browser smoke checked ${routes.length} routes at ${viewports.length} viewport sizes.`);
  console.log(`Screenshots saved in ${screenshotDir}.`);
} finally {
  await browser.close();
}
