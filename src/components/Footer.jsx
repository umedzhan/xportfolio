import { useTranslation } from "react-i18next";
import { profile, socials } from "../data/profile";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-muted/60">
      <div className="mx-auto max-w-[1100px] px-4 md:px-8 pt-8 pb-6">
        <div className="flex flex-col md:flex-row md:justify-between gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2 font-medium">
                <img src="/icons/logo.svg" alt="" width={18} height={18} />
                {t("name")}
              </span>
              <a href={`mailto:${profile.email}`} className="text-muted hover:text-white">
                {profile.email}
              </a>
            </div>
            <p>{t("footer.role")}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-medium">{t("footer.media")}</h2>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="opacity-80 hover:opacity-100"
                >
                  <img src={s.icon} alt="" width={32} height={32} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-12 text-center text-muted">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
