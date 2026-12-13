import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, Copy } from "lucide-react";
import { profile, socials } from "../data/profile";

export function ContactCard() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="flex flex-col gap-4 border border-muted p-4 self-start w-full md:w-auto">
      <h3 className="font-semibold">{t("contacts.message_me")}</h3>
      <ul className="flex flex-col gap-3 text-muted">
        <li className="flex items-center gap-2">
          <img src="/icons/email.svg" alt="" width={32} height={32} className="shrink-0 p-1" />
          <a
            href={`mailto:${profile.email}`}
            className="min-w-0 text-[13px] sm:text-base hover:text-white"
          >
            {/* Tor ekranda faqat "@" oldidan bo'linadi: karayev.umedjon / @gmail.com */}
            {profile.email.split("@")[0]}
            <wbr />@{profile.email.split("@")[1]}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label={t("contacts.copy")}
            title={copied ? t("contacts.copied") : t("contacts.copy")}
            className="ml-auto shrink-0 p-1 hover:text-white"
          >
            {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
          </button>
        </li>
        {socials.map((s) => (
          <li key={s.id}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white"
            >
              <img src={s.icon} alt="" width={32} height={32} className="shrink-0" />
              <span>
                {s.label}: {s.handle}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <span role="status" className="sr-only">
        {copied ? t("contacts.copied") : ""}
      </span>
    </div>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-14 justify-between">
      <p className="max-w-[600px] leading-relaxed text-muted">{t("contacts.text")}</p>
      <ContactCard />
    </div>
  );
}
