import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, Copy } from "lucide-react";
import { profile, socials } from "../data/profile";

const Key = ({ children }) => (
  <span className="text-term-blue">"{children}"</span>
);

/** "cat contacts.json" natijasi — har bir qiymat bosiladigan havola. */
export function ContactJson() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [user, domain] = profile.email.split("@");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const link =
    "text-term-green underline decoration-dotted underline-offset-4 hover:text-white";

  return (
    <div className="relative border border-muted/50 bg-[#1b1a17] px-2.5 py-3 text-[12px] min-[375px]:px-3 min-[375px]:text-[12.5px] sm:p-4 sm:text-sm md:p-6 md:text-base">
      <button
        type="button"
        onClick={copyEmail}
        aria-label={t("contacts.copy")}
        title={copied ? t("contacts.copied") : t("contacts.copy")}
        className="absolute right-2 top-2 flex items-center gap-1.5 border border-muted/30 px-2 py-1 text-xs text-muted hover:border-muted hover:text-white"
      >
        {copied ? (
          <Check size={13} className="text-term-green" />
        ) : (
          <Copy size={13} />
        )}
        <span className="hidden sm:inline">
          {copied ? t("contacts.copied") : "email"}
        </span>
      </button>
      <p className="text-muted">{"{"}</p>
      <div className="space-y-1 pl-3 sm:pl-4 md:pl-6">
        <p>
          <Key>email</Key>:{" "}
          <a href={`mailto:${profile.email}`} className={link}>
            "{user}
            <wbr />@{domain}"
          </a>
          ,
        </p>
        {socials.map((s) => (
          <p key={s.id}>
            <Key>{s.id}</Key>:{" "}
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              "{s.handle}"
            </a>
            ,
          </p>
        ))}
        <p>
          <Key>status</Key>:{" "}
          <span className="text-term-yellow">"{t("contacts.status")}"</span>
        </p>
      </div>
      <p className="text-muted">{"}"}</p>
      <span role="status" className="sr-only">
        {copied ? t("contacts.copied") : ""}
      </span>
    </div>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-6 md:flex-row md:gap-12">
      <p className="max-w-[460px] text-muted">
        <span className="text-muted/60"># </span>
        <span className="prose-text">{t("contacts.text")}</span>
      </p>
      <div className="min-w-0 flex-1 md:max-w-[520px]">
        <ContactJson />
      </div>
    </div>
  );
}
