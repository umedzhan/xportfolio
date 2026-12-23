// Batafsil sahifalar uchun OG rasmlar: public/images/og-case-<id>.png (1200x630)
//   npm run og            — faqat yetishmaganlari
//   npm run og -- lex     — tanlanganlarini qayta chizish
import fs from "node:fs";
import { chromium } from "playwright";
import { cases } from "../src/data/cases.js";
import { projects } from "../src/data/projects.js";

const en = JSON.parse(fs.readFileSync("src/locales/en.json", "utf8"));
const out = (id) => `public/images/og-case-${id}.png`;
const args = process.argv.slice(2);
const ids = Object.keys(cases).filter((id) => (args.length ? args.includes(id) : !fs.existsSync(out(id))));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const css = `*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#21201c;color:#fff;font-family:"Fira Code",monospace;font-variant-ligatures:none;overflow:hidden;position:relative}
.win{position:absolute;inset:40px 48px 92px;border:2px solid #4a4943;background:#1d1c19}
.tb{height:44px;border-bottom:2px solid #34332e;display:flex;align-items:center;justify-content:center;color:#7d828c;font-size:17px}
.tb i{position:absolute;right:18px;font-style:normal;letter-spacing:12px}
.body{padding:30px 40px;font-size:22px;line-height:1.55}
.g{color:#98c379}.b{color:#61afef}.m{color:#abb2bf}.p{margin-top:14px}
h1{font-size:42px;line-height:1.2;font-weight:600;margin:6px 0 4px}
.tree{font-size:19px;line-height:1.5;white-space:pre}
.shot{position:absolute;right:76px;top:130px;width:380px;border:2px solid #4a4943;aspect-ratio:16/10;object-fit:cover;object-position:top}
.st{position:absolute;left:48px;right:48px;bottom:36px;height:40px;display:flex;font-size:19px}
.st span{display:flex;align-items:center;padding:0 16px;white-space:nowrap}`;

function page(id) {
  const p = projects.find((x) => x.id === id);
  const { parts } = cases[id];
  const path = `~/projects/${id}`;
  const prompt = (cmd) => `<div class="p"><span class="b">${path}</span><span class="m">$ </span>${cmd}</div>`;
  const shown = parts.slice(0, 5);
  const tree = shown
    .map((x, i) => `<div><span class="m">${i === shown.length - 1 ? "└──" : "├──"}</span> <span class="b">${esc(x.name)}</span></div>`)
    .join("");
  const img = p.image && `data:image/webp;base64,${fs.readFileSync("public" + p.image).toString("base64")}`;
  return `<!DOCTYPE html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${css}</style>
<div class="win"><div class="tb">umedzhan@termez: ${path} — bash<i>─□✕</i></div><div class="body">
${prompt("cat README.md")}<h1>${esc(p.title)}</h1><div class="m" style="max-width:${img ? 600 : 1000}px"># ${esc(en.cases[id].tagline)}</div>
${prompt("tree -L 1")}<div class="tree">${tree}${parts.length > 5 ? `<div class="m">    … ${parts.length - 5} more</div>` : ""}</div>
</div></div>${img ? `<img class="shot" src="${img}">` : ""}
<div class="st"><span style="background:#f53003;color:#21201c;font-weight:700">NORMAL</span><span style="background:#2a2924">${path}</span>
<span class="m" style="flex:1;background:#25241f;overflow:hidden">Karayev Umedjon</span><span style="background:#abb2bf;color:#21201c;font-weight:600">umedzhan.vercel.app</span></div>`;
}

const browser = await chromium.launch();
await Promise.all(
  ids.map(async (id) => {
    const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await tab.setContent(page(id), { waitUntil: "networkidle" });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: out(id) });
    console.log(out(id));
  }),
);
await browser.close();
