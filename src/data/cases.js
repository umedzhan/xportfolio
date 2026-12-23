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
  medcampus: {
    team: "solo",
    period: "2026",
    parts: [
      { id: "web", name: "medcampus-web", stack: "React · Vite · Tailwind · TanStack Query" },
      { id: "api", name: "medcampus-api", stack: "Node.js · Hono · Supabase Postgres · SSE" },
      { id: "mobile", name: "medcampus-mobile", stack: "Expo · React Native" },
      { id: "shared", name: "@medcampusapp/shared", stack: "TypeScript · GitHub Packages" },
      { id: "worker", name: "worker", stack: "Node.js · AI generation jobs" },
    ],
  },
  testai: {
    team: "solo",
    period: "2026",
    parts: [
      { id: "app", name: "mobile/", stack: "Expo · React Native · Android / iOS / web" },
      { id: "api", name: "backend/", stack: "Express · Prisma · Neon Postgres · Vercel" },
      { id: "ai", name: "services/ai", stack: "Gemini" },
      { id: "jobs", name: "services/testJobs", stack: "background jobs" },
    ],
  },
  "1zumda": {
    team: "solo",
    period: "2026",
    parts: [
      { id: "app", name: "1zumda-app", stack: "Expo Router · TypeScript · SecureStore" },
      { id: "domain", name: "src/domain", stack: "TypeScript · unit tests" },
      { id: "server", name: "1zumda-server", stack: "Node.js · Claude API" },
      { id: "site", name: "1zumda.github.io", stack: "HTML · APK download" },
    ],
  },
  lex: {
    team: "solo",
    period: "2026",
    parts: [
      { id: "contracts", name: "contracts", stack: "Node.js · Express · SQLite · Claude API" },
      { id: "legal", name: "legal", stack: "Node.js · Claude API" },
      { id: "meetings", name: "meetings", stack: "WebRTC · WebSocket" },
      { id: "verify", name: "/verify/:token", stack: "SHA-256 · QR" },
      { id: "android", name: "android/", stack: "Kotlin" },
    ],
  },
  "voice-agent": {
    team: "solo",
    period: "2026",
    parts: [
      { id: "backend", name: "backend/", stack: "Python 3.13 · FastAPI · Pydantic" },
      { id: "session", name: "ConversationSessionManager", stack: "WebSocket · ElevenLabs" },
      { id: "frontend", name: "frontend/", stack: "React 19 · TypeScript · Zustand" },
      { id: "db", name: "mongo", stack: "MongoDB · Motor" },
    ],
  },
  "tutash-hududlar": {
    team: "solo",
    period: "2026",
    parts: [
      { id: "backend", name: "backend/", stack: "Express · MongoDB · Turf.js · PDFKit" },
      { id: "frontend", name: "frontend/", stack: "React 19 · TypeScript · Leaflet" },
      { id: "telegrambot", name: "telegrambot/", stack: "Telegram Bot API" },
    ],
  },
};

export const caseIds = Object.keys(cases);
