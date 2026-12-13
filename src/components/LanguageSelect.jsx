import { useTranslation } from "react-i18next";
import { languages } from "../i18n";

export default function LanguageSelect({ className = "" }) {
  const { t, i18n } = useTranslation();
  return (
    <select
      aria-label={t("nav.language")}
      className={`cursor-pointer bg-bg text-muted hover:text-white outline-none ${className}`}
      value={i18n.resolvedLanguage}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
    >
      {languages.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
}
