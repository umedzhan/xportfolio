import { useTranslation } from "react-i18next";
import { resumeUrl } from "../data/profile";

/** "git log --graph" ko'rinishidagi tajriba (yangisidan eskisiga). */
export default function Experience() {
  const { t } = useTranslation();
  const items = t("experience", { returnObjects: true });
  if (!Array.isArray(items)) return null;
  return (
    <ol className="max-w-[820px]">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={item.period + item.title} className="grid grid-cols-[1.25rem_1fr] gap-x-2">
            <div className="flex flex-col items-center" aria-hidden="true">
              <span className={i === 0 ? "text-accent-fg" : "text-term-yellow"}>*</span>
              {!last && <span className="w-px flex-1 bg-muted/30" />}
            </div>
            <div className={last ? "" : "pb-8"}>
              <p className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-sm text-term-yellow">{item.period}</span>
                <span className="font-medium text-white">{item.title}</span>
              </p>
              <p className="prose-text mt-1.5 text-muted">{item.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Rezyumeni yuklab olish tugmasi (tanlangan tilda). */
export function ResumeLink({ className = "" }) {
  const { t, i18n } = useTranslation();
  return (
    <a href={resumeUrl(i18n.resolvedLanguage)} download="Karayev-Umedjon-CV.pdf" className={`btn inline-flex ${className}`}>
      <span className="text-muted">$ wget</span>&nbsp;{t("resume.download")} ↓
    </a>
  );
}
