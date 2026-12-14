// Batafsil loyiha sahifalari (/projects/:id).
// Matnlar (muammo, rol, afzalliklar, qismlar tavsifi) src/locales/*.json ichida "cases.<id>" kalitida.
// parts: loyiha qismlari — id (tarjima kaliti), name (papka/sayt nomi), stack.

export const cases = {
  agrom24: {
    team: "solo",
    period: "2025 — 2026",
    parts: [
      { id: "id", name: "agrom24.uz", stack: "React · Node.js · PostgreSQL" },
      { id: "market", name: "market.agrom24.uz", stack: "React 19 · Vite · Node.js · PostgreSQL" },
      { id: "export", name: "export.agrom24.uz", stack: "React · Node.js · PostgreSQL" },
      { id: "customs", name: "customs.agrom24.uz", stack: "React · Node.js" },
      { id: "lex", name: "lex.agrom24.uz", stack: "Node.js · AI · e-signature" },
      { id: "agronom", name: "my.agronom-ai.uz", stack: "TypeScript · MongoDB · AI" },
      { id: "bot", name: "@agrom24uz_bot", stack: "Node.js 22 · Telegram Bot API" },
      { id: "ops", name: "ops/", stack: "Nginx · PM2 · bash" },
    ],
  },
  apteka360: {
    team: "lead",
    period: "2026",
    parts: [
      { id: "api", name: "api.apteka360.uz", stack: "TypeScript · PostgreSQL · Docker" },
      { id: "web", name: "web panel", stack: "Next.js · TypeScript" },
      { id: "mobile", name: "android/", stack: "Kotlin 2 · Jetpack Compose · Media3" },
      { id: "desktop", name: "desktop/", stack: "Tauri · Windows / Linux" },
      { id: "bot", name: "telegram bot + mini app", stack: "Telegram Bot API · Web App" },
      { id: "edge", name: "edge/", stack: "Python · Docker · MediaMTX · Edge-AI" },
    ],
  },
  uyimgo: {
    team: "solo",
    period: "2026",
    parts: [
      { id: "web", name: "uyimgo.uz", stack: "React 18 · Vite · Tailwind" },
      { id: "api", name: "server.py", stack: "FastAPI · uvicorn · WebSocket" },
      { id: "android", name: "android/", stack: "Capacitor 7" },
      { id: "courier", name: "courier/", stack: "Expo · React Native · background GPS" },
      { id: "bot", name: "telegram bot + /tg", stack: "Telegram Bot API · Mini App" },
    ],
  },
};

export const caseIds = Object.keys(cases);
