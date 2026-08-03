import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignoredDirectories = new Set([".git", "node_modules", "dist", "tmp", ".data"]);
const textExtensions = new Set([
  ".css",
  ".csv",
  ".html",
  ".js",
  ".jsx",
  ".json",
  ".md",
  ".mjs",
  ".svg",
  ".txt",
]);

const secretPatterns = [
  { pattern: /sk-proj-[A-Za-z0-9_-]{20,}/, label: "OpenAI project key" },
  { pattern: /sk-[A-Za-z0-9_-]{20,}/, label: "OpenAI-style API key" },
  { pattern: /OPENAI_API_KEY\s*=/, label: "OpenAI API key assignment" },
  { pattern: /SUPABASE_(?:ANON|SERVICE_ROLE)_KEY\s*=/, label: "Supabase key assignment" },
  { pattern: /AUTH_SESSION_SECRET\s*=/, label: "auth session secret assignment" },
  { pattern: /(?:PASSWORD|PASSCODE|SECRET|TOKEN)\s*=\s*['"][^'"]+['"]/, label: "inline credential assignment" },
  { pattern: /-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/, label: "private key block" },
];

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
const textFiles = files.filter((absolute) => textExtensions.has(path.extname(absolute)));

for (const absolute of textFiles) {
  const fileStat = await stat(absolute);
  if (fileStat.size > 2_000_000) continue;
  const text = await readFile(absolute, "utf8");
  const relative = path.relative(root, absolute);
  for (const { pattern, label } of secretPatterns) {
    assert.ok(!pattern.test(text), `${relative} contains possible ${label}.`);
  }
}

console.log(`Scanned ${textFiles.length} text files for common secret patterns.`);
