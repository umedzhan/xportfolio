import { useState } from "react";
import { useTranslation } from "react-i18next";
import { socials } from "../data/profile";

const telegram = socials.find((s) => s.id === "telegram");

/** "./contact.sh --send": xabarni /api/contact orqali Telegram'ga yuboradi. */
export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang: i18n.resolvedLanguage }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setState("sent");
        form.reset();
      } else {
        setState("error");
        setError(json.error ?? "unknown");
      }
    } catch {
      setState("error");
      setError("network");
    }
  }

  const field =
    "w-full border border-muted/40 bg-[#1b1a17] px-3 py-2 text-white outline-none placeholder:text-muted/50 focus:border-accent";

  return (
    <form onSubmit={onSubmit} className="max-w-[620px] space-y-4 text-sm sm:text-base" noValidate={false}>
      <label className="block">
        <span className="mb-1 block text-term-blue">name:</span>
        <input name="name" required maxLength={80} autoComplete="name" className={field} placeholder={t("form.name_ph")} />
      </label>
      <label className="block">
        <span className="mb-1 block text-term-blue">reply_to:</span>
        <input
          name="contact"
          required
          maxLength={120}
          autoComplete="email"
          className={field}
          placeholder={t("form.contact_ph")}
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-term-blue">message:</span>
        <textarea
          name="message"
          required
          minLength={2}
          maxLength={2000}
          rows={5}
          className={`${field} prose-text resize-y`}
          placeholder={t("form.message_ph")}
        />
      </label>
      {/* botlar uchun tuzoq — odamlarga ko'rinmaydi */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn disabled:opacity-60">
          {state === "sending" ? t("form.sending") : t("form.send")} ↵
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {state === "sent" && <span className="text-term-green">✓ {t("form.sent")}</span>}
          {state === "error" && (
            <span className="text-accent-fg">
              ✗ {t(`form.errors.${error}`, { defaultValue: t("form.errors.unknown") })}{" "}
              <a href={telegram?.url} target="_blank" rel="noopener noreferrer" className="underline">
                {telegram?.handle}
              </a>
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
