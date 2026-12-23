// Build'dan keyin ishlaydi (npm run build):
//  1. Har bir sahifa uchun dist/<route>/index.html — o'z sarlavhasi, tavsifi va OG rasmi bilan.
//     Telegram, LinkedIn, X va qidiruv botlari JavaScript'ni ishlatmaydi, faqat shu teglarni o'qiydi.
//  2. dist/404.html — Vercel noma'lum manzillarga uni 404 holat kodi bilan beradi.
//  4. dist/sw.js — offline kesh ro'yxati.
//  3. dist/sitemap.xml — barcha sahifalar va til variantlari (hreflang).
// Yangi sahifa qo'shsangiz, pages ro'yxatiga ham qo'shing.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { projects } from "../src/data/projects.js";
import { cases } from "../src/data/cases.js";

const SITE = "https://umedzhan.vercel.app";
const NAME = "Karayev Umedjon";
const V = "v=7";
const dist = path.resolve("dist");
const en = JSON.parse(fs.readFileSync("src/locales/en.json", "utf8"));
const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// ?lang= qiymati -> hreflang kodi
const LANGS = { en: "en", uz: "uz", tj: "tg", ru: "ru" };

const firstSentence = (s) => s.split(/(?<=\.)\s/)[0];

const pages = [
  {
    route: "/",
    title: `${NAME} — Full-stack & Mobile Developer`,
    description:
      "Web platforms, Telegram bots and Android apps — from the database to the last pixel. 25 projects across 6 GitHub organizations.",
    image: "og.png",
  },
  {
    route: "/projects",
    title: `Projects — ${NAME}`,
    description:
      "25 projects: agricultural ecosystem AgroM24, Apteka 360, Uyim Go delivery, MedCampus, 1ZUMDA, TestAI, Telegram bots and libraries.",
    image: "og-projects.png",
  },
  ...Object.keys(cases).map((id) => {
    const p = projects.find((x) => x.id === id);
    return {
      route: `/projects/${id}`,
      title: `${p.title}: ${en.cases[id].tagline} — ${NAME}`,
      description: firstSentence(en.cases[id].problem) + " " + en.cases[id].role,
      image: `og-case-${id}.png`,
      type: "article",
    };
  }),
  {
    route: "/about-me",
    title: `About me — ${NAME}`,
    description:
      "Full-stack developer from Termez, Uzbekistan: Laravel, Node.js, FastAPI, React, Flutter and Kotlin. Experience, CV, 90+ repositories, 6 GitHub organizations.",
    image: "og-about.png",
  },
  {
    route: "/contacts",
    title: `Contacts — ${NAME}`,
    description: "Open to freelance projects and full-time work. Write via Telegram @umezhon, email or LinkedIn.",
    image: "og-contacts.png",
  },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** content="..." qiymatini almashtiradi; teg topilmasa build to'xtaydi. */
function setAttr(html, selector, value) {
  const re = new RegExp(`(<meta\\s+${selector}\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`meta not found: ${selector}`);
  return html.replace(re, `$1${esc(value)}$2`);
}

const urlOf = (route) => SITE + (route === "/" ? "/" : route);

function alternates(route) {
  const url = urlOf(route);
  return [
    ...Object.entries(LANGS).map(([q, h]) => `    <link rel="alternate" hreflang="${h}" href="${url}?lang=${q}" />`),
    `    <link rel="alternate" hreflang="x-default" href="${url}" />`,
  ].join("\n");
}

function render(p) {
  const url = urlOf(p.route);
  const img = `${SITE}/images/${p.image}?${V}`;
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${alternates(p.route)}`);
  html = setAttr(html, 'name="description"', p.description);
  html = setAttr(html, 'property="og:type"', p.type ?? "website");
  html = setAttr(html, 'property="og:url"', url);
  html = setAttr(html, 'property="og:title"', p.title);
  html = setAttr(html, 'property="og:description"', p.description);
  html = setAttr(html, 'property="og:image"', img);
  html = setAttr(html, 'property="og:image:alt"', p.title);
  html = setAttr(html, 'name="twitter:title"', p.title);
  html = setAttr(html, 'name="twitter:description"', p.description);
  html = setAttr(html, 'name="twitter:image"', img);
  return html;
}

for (const p of pages) {
  if (!fs.existsSync(path.join("public/images", p.image))) throw new Error(`missing OG image ${p.image}`);
  const dir = path.join(dist, p.route.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), render(p));
}

// 404: qidiruv botlari indeksga olmasin
const notFound = render({ ...pages[0], route: "/", title: `404 — ${NAME}` }).replace(
  '<meta name="author"',
  '<meta name="robots" content="noindex" />\n    <meta name="author"',
);
fs.writeFileSync(path.join(dist, "404.html"), notFound);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map((p) => {
    const url = urlOf(p.route);
    const alt = Object.entries(LANGS)
      .map(([q, h]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${url}?lang=${q}"/>`)
      .join("\n");
    return `  <url>\n    <loc>${url}</loc>\n    <lastmod>${today}</lastmod>\n${alt}\n  </url>`;
  })
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
// Service worker: JS/CSS va lotin (ş, ğ uchun latin-ext ham) shriftlari ro'yxatini qo'yamiz, versiya — ro'yxat xeshi
const assets = fs
  .readdirSync(path.join(dist, "assets"))
  .filter((f) => /\.(js|css)$/.test(f) || /-latin(-ext)?-(wght|400|500)-normal-.*\.woff2$/.test(f))
  .map((f) => `/assets/${f}`);
// Rasmlar nomida xesh yo'q, shuning uchun ularning mazmuni ham versiyaga kiradi: rasm almashsa, kesh yangilanadi
const hash = createHash("sha256").update(assets.join() + base);
for (const dir of ["images", "icons"]) {
  for (const f of fs.readdirSync(path.join(dist, dir), { recursive: true }).sort()) {
    const file = path.join(dist, dir, f);
    if (fs.statSync(file).isFile()) hash.update(f).update(fs.readFileSync(file));
  }
}
const version = hash.digest("hex").slice(0, 10);
const swPath = path.join(dist, "sw.js");
fs.writeFileSync(
  swPath,
  fs.readFileSync(swPath, "utf8").replace('"__VERSION__"', JSON.stringify(version)).replace("[/* __ASSETS__ */]", JSON.stringify(assets)),
);
console.log(`prerendered ${pages.length} pages + 404.html + sitemap.xml`);
