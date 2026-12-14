import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelect from "./LanguageSelect";

const links = [
  { to: "/", key: "home" },
  { to: "/projects", key: "work" },
  { to: "/about-me", key: "about" },
  { to: "/contacts", key: "contacts" },
];

/** Termiz vaqti (UTC+5) — tmux holat panelidagi soat. */
function Clock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Tashkent",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hidden sm:inline text-muted" title="Termez, UTC+5">
      {time} UZT
    </span>
  );
}

/** tmux uslubidagi yuqori panel: [sessiya] 1:home* 2:work ... */
export default function Header() {
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-50 border-b border-muted/30 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-11 max-w-[1100px] items-center gap-2 sm:gap-3 px-3 sm:px-4 md:px-8 text-xs sm:text-sm">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 bg-accent px-2 py-0.5 font-bold text-bg"
          aria-label={t("name")}
        >
          <img src="/icons/logo.svg" alt="" width={14} height={14} className="brightness-0" />
          <span className="hidden sm:inline">umedzhan</span>
        </Link>
        <nav aria-label="Main" className="no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `whitespace-nowrap px-1.5 sm:px-2 py-0.5 transition-colors ${
                  isActive ? "bg-white/10 text-white" : "text-muted hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="text-accent">{i + 1}:</span>
                  {t(`nav.${l.key}`)}
                  {isActive ? "*" : " "}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <LanguageSelect />
          <Clock />
        </div>
      </div>
    </header>
  );
}
