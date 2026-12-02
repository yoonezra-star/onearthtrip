import fs from "node:fs";
import path from "node:path";

const directory = "src/content/posts";
const failures = [];
let count = 0;
for (const file of fs.readdirSync(directory).filter((name) => name.endsWith(".md"))) {
  count += 1;
  const body = fs.readFileSync(path.join(directory, file), "utf8").replace(/^---[\s\S]*?---/, "");
  const sections = body.split(/(?=^##\s)/m);
  const seen = new Set();
  for (const section of sections) {
    const normalized = section.replace(/\s+/g, " ").trim();
    if (!section.startsWith("## ") || normalized.length < 100) continue;
    if (seen.has(normalized)) failures.push(`${file}: ${section.split(/\r?\n/)[0]}`);
    seen.add(normalized);
  }
}
if (failures.length) {
  console.error(`Duplicate article sections found:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`Duplicate section validation passed: ${count} source articles checked.`);
