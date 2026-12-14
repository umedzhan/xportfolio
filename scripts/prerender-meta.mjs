// Build'dan keyin har bir sahifa uchun alohida HTML yaratadi.
// Telegram, LinkedIn, X kabi havola ko'rinishini (preview) chizadigan botlar
// JavaScript'ni ishga tushirmaydi — ular faqat shu fayldagi meta teglarni o'qiydi.
import fs from "node:fs";
import path from "node:path";

const SITE = "https://umedzhan.vercel.app";
const NAME = "Karayev Umedjon";
const dist = path.resolve("dist");
const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const pages = [
  {
    route: "/projects",
    title: `Projects — ${NAME}`,
    description:
      "25 projects: agricultural ecosystem AgroM24, Apteka 360, Uyim Go delivery, MedCampus, 1ZUMDA, TestAI, Telegram bots and libraries.",
    image: "og-projects.png",
  },
  {
    route: "/about-me",
    title: `About me — ${NAME}`,
    description:
      "Full-stack developer from Termez, Uzbekistan: Laravel, Node.js, FastAPI, React, Flutter and Kotlin. 90+ repositories, 6 GitHub organizations.",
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

/** Teg ichidagi content="..." qiymatini almashtiradi; teg topilmasa build to'xtaydi. */
function setAttr(html, selector, value) {
  const re = new RegExp(`(<meta\\s+${selector}\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`meta not found: ${selector}`);
  return html.replace(re, `$1${esc(value)}$2`);
}

for (const p of pages) {
  const url = SITE + p.route;
  const img = `${SITE}/images/${p.image}?v=5`;
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = setAttr(html, 'name="description"', p.description);
  html = setAttr(html, 'property="og:url"', url);
  html = setAttr(html, 'property="og:title"', p.title);
  html = setAttr(html, 'property="og:description"', p.description);
  html = setAttr(html, 'property="og:image"', img);
  html = setAttr(html, 'property="og:image:alt"', p.title);
  html = setAttr(html, 'name="twitter:title"', p.title);
  html = setAttr(html, 'name="twitter:description"', p.description);
  html = setAttr(html, 'name="twitter:image"', img);

  const dir = path.join(dist, p.route.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`prerendered ${p.route}`);
}
