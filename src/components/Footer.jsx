import { useTranslation } from "react-i18next";
import { profile, socials } from "../data/profile";
import { promptInstall, useCanInstall } from "../pwa";

/** vim holat qatori uslubidagi footer. */
export default function Footer() {
  const { t } = useTranslation();
  const installable = useCanInstall();
  return (
    <footer className="mt-auto border-t border-muted/30">
      <div className="mx-auto max-w-[1100px] px-4 md:px-8 py-6 text-sm">
        <div className="flex flex-wrap items-stretch">
          <span className="bg-accent-fg px-2 py-1 font-bold text-bg">NORMAL</span>
          <span className="bg-surface px-3 py-1 text-white">~/portfolio</span>
          <span className="min-w-0 flex-1 truncate bg-surface/50 px-3 py-1 text-muted">
            <span className="hidden sm:inline">{t("footer.role")}</span>
          </span>
          <span className="hidden bg-surface px-3 py-1 text-muted sm:inline">
            utf-8
          </span>
          <span className="bg-muted/80 px-2 py-1 text-bg font-medium">
            en:uz:tj:ru
          </span>
        </div>
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted">
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-white">
                [mail]
              </a>
            </li>
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <img src={s.icon} alt="" width={16} height={16} />
                  {s.id}
                </a>
              </li>
            ))}
            {installable && (
              <li>
                <button type="button" onClick={promptInstall} className="cursor-pointer hover:text-white">
                  [install]
                </button>
              </li>
            )}
          </ul>
          <p className="text-muted/80">
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  );
}
