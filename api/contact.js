/* global process */
// Vercel funksiyasi: kontakt formasidagi xabarni Telegram'ga yuboradi.
// Vercel → Settings → Environment Variables:
//   TELEGRAM_BOT_TOKEN — @BotFather bergan token
//   TELEGRAM_CHAT_ID   — xabar keladigan chat (o'zingizning Telegram ID'ingiz)
// Ikkalasi yo'q bo'lsa 503 qaytaradi va sayt Telegram/email havolasini taklif qiladi.

const LIMITS = { name: 80, contact: 120, message: 2000 };
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map(); // IP -> [vaqtlar]; bitta instansiya ichida, oddiy himoya

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(503).json({ ok: false, error: "not_configured" });

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "invalid" });
    }
  }
  const field = (k) => (typeof body?.[k] === "string" ? body[k].trim() : "");
  const name = field("name");
  const contact = field("contact");
  const message = field("message");

  // Botlar uchun tuzoq: yashirin "website" maydoni to'ldirilgan bo'lsa — jim qabul qilamiz
  if (field("website")) return res.status(200).json({ ok: true });

  if (!name || !contact || message.length < 2) return res.status(400).json({ ok: false, error: "invalid" });
  if (name.length > LIMITS.name || contact.length > LIMITS.contact || message.length > LIMITS.message) {
    return res.status(400).json({ ok: false, error: "too_long" });
  }

  const ip = (req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return res.status(429).json({ ok: false, error: "rate_limited" });

  const text = [
    "📬 <b>umedzhan.vercel.app</b>",
    `<b>Ism:</b> ${escapeHtml(name)}`,
    `<b>Aloqa:</b> ${escapeHtml(contact)}`,
    `<b>Til:</b> ${escapeHtml(field("lang").slice(0, 5) || "-")}`,
    "",
    escapeHtml(message),
  ].join("\n");

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
    });
    if (!tg.ok) return res.status(502).json({ ok: false, error: "telegram" });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false, error: "telegram" });
  }
}
