// public/resume.pdf ni saytdagi ma'lumotlardan yasaydi (inglizcha).
//   npm run resume
// Birinchi marta: npx playwright install chromium
import fs from "node:fs";
import { chromium } from "playwright";
import { profile, socials, stats } from "../src/data/profile.js";
import { projects } from "../src/data/projects.js";
import { skills } from "../src/data/skills.js";

const en = JSON.parse(fs.readFileSync("src/locales/en.json", "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const first = (s) => s.split(/(?<=\.)\s/)[0];
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const stat = Object.fromEntries(stats.map((s) => [s.id, s.value]));

const selected = projects.filter((p) => p.featured);

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Fira+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:14mm 15mm}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Fira Sans",sans-serif;font-size:9.6pt;line-height:1.45;color:#22211d}
.mono{font-family:"Fira Code",monospace;font-variant-ligatures:none}
a{color:inherit;text-decoration:none}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #f53003;padding-bottom:8pt}
h1{font-family:"Fira Code",monospace;font-size:21pt;font-weight:600;letter-spacing:-.3pt}
.role{font-family:"Fira Code",monospace;font-size:11pt;color:#f53003;margin-top:2pt}
.contact{text-align:right;font-size:8.6pt;color:#55534c;line-height:1.55}
h2{font-family:"Fira Code",monospace;font-size:10.5pt;font-weight:600;margin:13pt 0 5pt;color:#22211d}
h2::before{content:"$ ";color:#f53003}
.sum{color:#3a3934}
.exp{display:grid;grid-template-columns:112pt 1fr;gap:2pt 10pt;margin-bottom:6pt}
.exp .when{font-family:"Fira Code",monospace;font-size:8.6pt;color:#8a6d1f;padding-top:1pt}
.exp b{font-weight:600}
.proj{margin-bottom:5.5pt;break-inside:avoid}
.proj .t{display:flex;justify-content:space-between;gap:8pt}
.proj .t b{font-weight:600}
.proj .meta{font-family:"Fira Code",monospace;font-size:8pt;color:#6b6961}
.proj p{color:#3a3934}
.tech{font-family:"Fira Code",monospace;font-size:7.8pt;color:#6b6961}
.skills{display:grid;grid-template-columns:96pt 1fr;gap:2.5pt 10pt}
.skills dt{font-weight:600}
.row{display:flex;gap:18pt}
</style></head><body>
<header>
  <div><h1>${esc(en.name)}</h1><div class="role">${esc(en.footer.role)}</div></div>
  <div class="contact mono">
    ${esc(profile.location)}<br>
    <a href="mailto:${profile.email}">${profile.email}</a><br>
    ${socials.map((s) => `<a href="${s.url}">${esc(host(s.url))}</a>`).join("<br>")}<br>
    <a href="https://umedzhan.vercel.app">umedzhan.vercel.app</a>
  </div>
</header>

<h2>whoami</h2>
<p class="sum">${esc(en.about.p1)} ${esc(en.about.p2)}</p>

<h2>git log --graph</h2>
${en.experience
  .map((e) => `<div class="exp"><div class="when">${esc(e.period)}</div><div><b>${esc(e.title)}.</b> ${esc(e.text)}</div></div>`)
  .join("")}

<h2>ls ~/projects --selected</h2>
${selected
  .map((p) => {
    const link = p.links.live ?? p.links.github;
    const c = en.cases[p.id];
    const text = c ? `${c.tagline}. ${c.role}` : first(en.projects_data[p.id]);
    return `<div class="proj"><div class="t"><span><b>${esc(p.title)}</b> <span class="meta">@${esc(p.org ?? "umedzhan")} · ${p.year}</span></span>${
      link ? `<a class="meta" href="${link}">${esc(host(link))}</a>` : ""
    }</div><p>${esc(text)}</p><div class="tech">${p.tech.map(esc).join(" · ")}</div></div>`;
  })
  .join("")}

<h2>neofetch</h2>
<dl class="skills">
${skills.map((g) => `<dt>${esc(en.skills_groups[g.id])}</dt><dd>${g.items.map(esc).join(", ")}</dd>`).join("")}
<dt>Spoken</dt><dd>Tajik, Uzbek; English — basic</dd>
<dt>GitHub</dt><dd>${stat.repos} repositories · ${stat.orgs} organizations · ${stat.bots} Telegram bots · since ${stat.since}</dd>
</dl>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: "public/resume.pdf", format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("public/resume.pdf written");
