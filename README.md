# umedzhan.vercel.app

Karayev Umedjon's personal portfolio — full-stack & mobile developer from Termez, Uzbekistan.

**Live:** https://umedzhan.vercel.app

## Stack

React 19 · Vite 6 · Tailwind CSS 4 · React Router 7 · i18next (EN / UZ / TJ) · lucide-react · Vercel

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Editing content

All content is data-driven — you don't need to touch components:

| What | Where |
| --- | --- |
| Projects (title, tech, links, category, featured) | `src/data/projects.js` |
| Project descriptions (per language) | `src/locales/*.json` → `projects_data.<id>` |
| Skills | `src/data/skills.js` |
| Email, socials, numbers | `src/data/profile.js` |
| All UI text | `src/locales/en.json`, `uz.json`, `tj.json` |

Adding a project: add an object to `src/data/projects.js` (`featured: true` shows it on the home page,
`private: true` hides the GitHub button), then add its description to each locale file.

The language can be forced with `?lang=uz` / `?lang=tj` / `?lang=en`.

## Structure

```
src/
  components/   Header, Footer, Hero, ProjectCard, Skills, About, Contact, ...
  pages/        home, projects (with category filter), about-me, contacts, 404
  data/         projects, skills, profile
  locales/      en / uz / tj translations
  hooks/        usePageTitle
public/         images (WebP), icons, manifest, robots.txt, sitemap.xml
```
