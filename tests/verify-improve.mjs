import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const pages = ["layout-a.html", "layout-b.html"];
const checks = [
  ["COMMON THREAD demo", "https://vjs6-njit.github.io/IS117-Brand-Studio/explorations/modernist.html"],
  ["Nippon Collective demo", "https://vjs6-njit.github.io/IS117-Nippon-Collective/version-b.html"],
  ["COMMON THREAD repository", "https://github.com/VJS6-NJIT/IS117-Brand-Studio"],
  ["Nippon Collective repository", "https://github.com/VJS6-NJIT/IS117-Nippon-Collective"],
  ["Portfolio repository", "https://github.com/VJS6-NJIT/IS117-Portfolio"],
  ["LinkedIn profile", "https://www.linkedin.com/in/vincent-steiner-0814a3233/"],
  ["GitHub profile", "https://github.com/VJS6-NJIT"],
  ["Public resume", "resume.html"],
];

for (const page of pages) {
  const html = readFileSync(new URL(`../${page}`, import.meta.url), "utf8");
  assert.match(html, /<h3>COMMON THREAD<\/h3>/);
  assert.match(html, /<h3>Nippon Collective<\/h3>/);
  assert.equal((html.match(/<h4>My contribution<\/h4>/g) ?? []).length, 2);
  assert.match(html, /simulated checkout/i);
  assert.match(html, /2023–present/);
  for (const [label, url] of checks) {
    assert.ok(html.includes(`href="${url}"`), `${page}: missing ${label}`);
  }
  console.log(`${page}: case studies, contributions, demos and links verified`);
}

const record = readFileSync(new URL("../build-ab.html", import.meta.url), "utf8");
assert.match(record, /id="improve"/);
assert.match(record, /issues\/3/);
assert.match(record, /issues\/4/);
assert.match(record, /reviewer retry/i);
console.log("build-ab.html: Improve record and review evidence verified");
