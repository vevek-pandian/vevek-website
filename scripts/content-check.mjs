import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const roots = ["app", "components", "lib", "public", "src"];
const textExts = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".txt", ".xml", ".svg", ".json", ".html", ".md"]);

const banned = [
  { name: "gmail.com", re: /gmail\.com/i },
  { name: "remote", re: /remote/i },
  { name: "em dash", re: /\u2014/ },
  { name: "en dash", re: /\u2013/ },
  { name: "Abu Dhabi", re: /Abu Dhabi/i },
  { name: "Superprof", re: /Superprof/i },
  { name: "Topmate", re: /Topmate/i },
  { name: "Pexaworks", re: /Pexaworks/i },
  { name: "SIXT", re: /\bSIXT\b/i },
  { name: "Thoughtbees", re: /Thoughtbees/i },
  { name: "Greenfield", re: /Greenfield/i },
  { name: "Basanti", re: /Basanti/i },
  { name: "Open to", re: /Open to/i },
  { name: "resume download", re: /\b(resume|curriculum vitae|\bCV\b)\b/i },
  { name: "phone number", re: /(\+\d[\d\s().-]{7,}\d)|(\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b)/ },
  { name: "maritime wording", re: /\b(maritime|vessel|fleet)\b/i },
];

function walk(dir, files = []) {
  let entries = [];
  try {
    entries = readdirSync(dir);
  } catch {
    return files;
  }
  for (const entry of entries) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

const findings = [];
for (const root of roots) {
  for (const file of walk(root)) {
    if (!textExts.has(extname(file))) continue;
    const text = readFileSync(file, "utf8");
    for (const rule of banned) {
      if (rule.re.test(text)) findings.push(`${file}: ${rule.name}`);
    }
  }
}

if (findings.length) {
  console.error("Content check failed:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log("Content check passed.");
