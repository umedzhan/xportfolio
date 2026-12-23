import gh from "./github-stats.json" with { type: "json" };

export const profile = {
  name: "Karayev Umedjon",
  email: "karayev.umedjon@gmail.com",
  location: "Termez, Uzbekistan",
  site: "https://umedzhan.vercel.app",
};

export const socials = [
  {
    id: "github",
    label: "GitHub",
    handle: "@umedzhan",
    url: "https://github.com/umedzhan",
    icon: "/icons/github.svg",
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@umezhon",
    url: "https://t.me/umezhon",
    icon: "/icons/telegram.svg",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "umedzhan",
    url: "https://www.linkedin.com/in/umedzhan",
    icon: "/icons/linkedin.svg",
  },
];

// npm run stats (yoki build) — scripts/github-stats.mjs GitHub'dan yangilaydi
/** Tanlangan tildagi rezyume (npm run resume yaratadi). */
export const resumeUrl = (lang) => (["uz", "tj", "ru"].includes(lang) ? `/resume-${lang}.pdf` : "/resume.pdf");

export const stats = [
  { id: "repos", value: gh.repos },
  { id: "orgs", value: gh.orgs },
  { id: "bots", value: gh.bots },
  { id: "since", value: gh.since },
];

/** Hozir ustida ishlanayotgan loyiha id'si (eng oxirgi push qilingan tashkilot). */
export const workingOn = gh.workingOn;
