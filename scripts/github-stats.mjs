// GitHub'dan statistika yig'ib, src/data/github-stats.json ga yozadi.
//
// Ma'lumot manbai (birinchi ishlagani):
//   1. GITHUB_TOKEN muhit o'zgaruvchisi (Vercel/CI uchun; yopiq repolarni ham ko'rishi uchun
//      token repo va read:org huquqiga ega bo'lishi kerak);
//   2. lokal `gh` CLI (`gh auth login` qilingan bo'lsa).
// Ikkalasi ham bo'lmasa yoki xato bo'lsa — eski JSON o'zgarmaydi va build davom etadi.
//
//   npm run stats   — qo'lda yangilash
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const OUT = new URL("../src/data/github-stats.json", import.meta.url);
const USER = "umedzhan";
// Faqat o'z tashkilotlari. numeric-mode foydalanuvchiniki emas — qo'shilmaydi.
const ORGS = ["agrom24", "apteka360", "uyimgo", "MedCampusApp", "1ZUMDA", "TestAI-Assistent"];
// Tashkilot -> loyiha id (src/data/projects.js), "hozir ishlayapman" uchun.
const ORG_PROJECT = {
  agrom24: "agrom24",
  apteka360: "apteka360",
  uyimgo: "uyimgo",
  MedCampusApp: "medcampus",
  "1ZUMDA": "1zumda",
  "TestAI-Assistent": "testai",
};

const token = process.env.GITHUB_TOKEN;

async function api(path) {
  if (token) {
    const all = [];
    for (let page = 1; ; page++) {
      const sep = path.includes("?") ? "&" : "?";
      const res = await fetch(`https://api.github.com/${path}${sep}per_page=100&page=${page}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data)) return data;
      all.push(...data);
      if (data.length < 100) return all;
    }
  }
  const out = execFileSync("gh", ["api", "--paginate", path], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  // --paginate massivlarni ketma-ket chiqaradi: "][" ni birlashtiramiz
  return JSON.parse(out.replace(/\]\s*\[/g, ","));
}

/** Oxirgi 1 yillik hissalar kalendari (GraphQL). */
async function calendar() {
  const query = `query{user(login:"${USER}"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
  let data;
  if (token) {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error(`graphql: HTTP ${res.status}`);
    data = await res.json();
  } else {
    const out = execFileSync("gh", ["api", "graphql", "-f", `query=${query}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 60000,
    });
    data = JSON.parse(out);
  }
  const cal = data.data.user.contributionsCollection.contributionCalendar;
  return {
    total: cal.totalContributions,
    start: cal.weeks[0].contributionDays[0].date,
    // har hafta — 7 kunlik sonlar (yakshanbadan boshlab); oxirgi hafta to'liq bo'lmasligi mumkin
    weeks: cal.weeks.map((w) => w.contributionDays.map((d) => d.contributionCount)),
  };
}

const floorPlus = (n, step) => (n >= step ? `${Math.floor(n / step) * step}+` : String(n));

try {
  const own = (await api(token ? "user/repos?affiliation=owner" : "user/repos?affiliation=owner")).filter(
    (r) => r.owner.login === USER,
  );
  const orgRepos = [];
  for (const org of ORGS) orgRepos.push(...(await api(`orgs/${org}/repos?type=all`)));
  const repos = [...own, ...orgRepos].filter((r) => !r.fork);

  const bots = repos.filter((r) => /bot/i.test(r.name)).length;
  const since = Math.min(...own.map((r) => new Date(r.created_at).getFullYear()));

  // Eng oxirgi push qilingan tashkilot — o'sha mahsulot "hozir ishlayapman"
  const latest = orgRepos
    .filter((r) => ORG_PROJECT[r.owner.login])
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];

  const stats = {
    updatedAt: new Date().toISOString().slice(0, 10),
    repos: floorPlus(repos.length, 10),
    orgs: String(ORGS.length),
    bots: floorPlus(bots, 5),
    since: String(since),
    workingOn: latest ? ORG_PROJECT[latest.owner.login] : "testai",
    activity: await calendar(),
    raw: { repos: repos.length, bots },
  };
  fs.writeFileSync(OUT, JSON.stringify(stats, null, 2) + "\n");
  console.log("github-stats:", JSON.stringify({ ...stats, activity: { total: stats.activity.total, weeks: stats.activity.weeks.length } }));
} catch (e) {
  console.warn(`github-stats: skipped (${e.message.split("\n")[0]}) — keeping existing file`);
}
