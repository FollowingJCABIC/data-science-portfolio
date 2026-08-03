import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirectories = new Set([".git", "node_modules", "dist", "tmp", ".data"]);

const forbiddenPathPatterns = [
  /^api\//,
  /^server\//,
  /^protected-apps\//,
  /^public\/apps\//,
  /^supabase\//,
  /^tmp\//,
  /^\.data\//,
  /^src\/layouts\/StudioLayout\.jsx$/,
  /^src\/components\/FullAccessAssistant\.jsx$/,
  /^src\/components\/SchoolVideoPanel\.jsx$/,
  /^src\/components\/SchoolWhiteboard\.jsx$/,
  /^src\/pages\/Activities\.jsx$/,
  /^src\/pages\/ArticleDetail\.jsx$/,
  /^src\/pages\/Articles\.jsx$/,
  /^src\/pages\/Art\.jsx$/,
  /^src\/pages\/ExperimentsPage(\.css|\.jsx)$/,
  /^src\/pages\/Home\.jsx$/,
  /^src\/pages\/Lab\.jsx$/,
  /^src\/pages\/Library\.jsx$/,
  /^src\/pages\/Meet\.jsx$/,
  /^src\/pages\/Reflections\.jsx$/,
  /^src\/pages\/School\.jsx$/,
  /^src\/pages\/StudioHome\.jsx$/,
  /^src\/pages\/WebApps\.jsx$/,
  /^src\/pages\/Websites\.jsx$/,
  /^src\/pages\/Whiteboard\.jsx$/,
  /^src\/pages\/YouTube\.jsx$/,
  /^src\/content\/sacred\.js$/,
  /^src\/content\/pdfs\.json$/,
  /^src\/content\/discoverySignals\.js$/,
  /^src\/lib\/articlesApi\.js$/,
  /^src\/lib\/supabaseClient\.js$/,
  /^src\/lib\/appUrls\.js$/,
];

const forbiddenContentPatterns = [
  { pattern: /["']\/api\/auth\b/, label: "private authentication API route" },
  { pattern: /["']\/api\/school\b/, label: "school API route" },
  { pattern: /protected-apps/, label: "protected app bundle reference" },
  { pattern: /public\/apps|\/apps\/bible|BIBLE_APP_URL/, label: "protected app URL reference" },
  { pattern: /StudioLayout|StudioHome|Last Day Studio/, label: "studio route reference" },
  { pattern: /SchoolWhiteboard|school-store|SCHOOL_DB_PATH/, label: "school tool reference" },
  { pattern: /FullAccessAssistant|authPassword|authRole|VISITOR_PASSWORD|FULL_PASSWORD/, label: "private access-control reference" },
  { pattern: /supabase|articlesApi/, label: "private article store reference" },
  { pattern: /SACRED_AUDIO|SACRED_IMAGES|brownNoise/, label: "private media workspace reference" },
  { pattern: /react-sketch-canvas|pdfjs-dist/, label: "protected whiteboard/PDF dependency" },
];

const textExtensions = new Set([
  ".css",
  ".html",
  ".js",
  ".jsx",
  ".json",
  ".md",
  ".mjs",
  ".svg",
  ".txt",
]);

const contentScanAllowlist = new Set([
  "scripts/validate-public-boundaries.mjs",
  "tests/portfolio-content.test.mjs",
]);

async function walk(directory, files = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(absolute, files);
    } else if (entry.isFile()) {
      files.push(absolute);
    }
  }
  return files;
}

const files = await walk(root);

for (const absolute of files) {
  const relative = path.relative(root, absolute);
  assert.ok(
    !forbiddenPathPatterns.some((pattern) => pattern.test(relative)),
    `Forbidden private/protected file copied into public portfolio: ${relative}`,
  );
}

const textFiles = files.filter((absolute) => {
  const relative = path.relative(root, absolute);
  return textExtensions.has(path.extname(absolute)) && !contentScanAllowlist.has(relative);
});

for (const absolute of textFiles) {
  const size = (await stat(absolute)).size;
  if (size > 1_500_000) continue;
  const relative = path.relative(root, absolute);
  const text = await readFile(absolute, "utf8");
  for (const { pattern, label } of forbiddenContentPatterns) {
    assert.ok(!pattern.test(text), `${relative} contains ${label}.`);
  }
}

console.log(`Validated public portfolio boundaries across ${files.length} files.`);
