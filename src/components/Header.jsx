import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelect from "./LanguageSelect";
import { languages } from "../i18n";

const links = [
  { to: "/", key: "home", path: "~" },
  { to: "/projects", key: "work", path: "~/projects" },
  { to: "/about-me", key: "about", path: "~/about-me" },
  { to: "/contacts", key: "contacts", path: "~/contacts" },
];

/** Termiz vaqti (UTC+5). */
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
    <span className="hidden lg:inline text-muted/70" title="Termez, UTC+5">
      {time} UZT
    </span>
  );
}

export default function Header() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const current = links.find((l) => l.to === pathname)?.path ?? `~${pathname}`;

  // Sahifa almashsa menyu yopiladi
  useEffect(() => setOpen(false), [pathname]);

  // Menyu ochiq paytda scroll bloklanadi, Esc bilan yopiladi
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-muted/20 bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 px-4 md:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 text-sm" aria-label={t("name")}>
            <img src="/icons/logo.svg" alt="" width={20} height={20} className="shrink-0" />
            <span className="truncate">
              <span className="text-term-green">umedzhan</span>
              <span className="text-muted/70">@termez:</span>
              <span className="text-term-blue">{current}</span>
              <span className="text-muted/70">$</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 text-sm md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                className={({ isActive }) =>
                  `border-b-2 px-3 py-1.5 transition-colors ${
                    isActive
                      ? "border-accent text-white"
                      : "border-transparent text-muted hover:text-white"
                  }`
                }
              >
                {t(`nav.${l.key}`)}
              </NavLink>
            ))}
            <span className="mx-2 h-4 w-px bg-muted/30" aria-hidden="true" />
            <LanguageSelect />
            <span className="ml-3">
              <Clock />
            </span>
          </nav>

          <button
            type="button"
            className="shrink-0 border border-muted/40 px-2.5 py-1 text-sm text-muted hover:text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.menu_close") : t("nav.menu_open")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "[x]" : "[≡]"}
          </button>
        </div>
      </header>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 top-14 bottom-0 z-50 overflow-y-auto bg-bg px-4 pt-6 animate-fade-up md:hidden"
        >
          <p className="mb-4 text-sm text-muted">
            <span className="text-term-green">$</span> ls ~
          </p>
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end
                  className={({ isActive }) =>
                    `flex items-baseline justify-between border-l-2 py-3 pl-4 pr-2 ${
                      isActive ? "border-accent bg-white/5 text-white" : "border-transparent text-muted"
                    }`
                  }
                >
                  <span className="text-xl">{t(`nav.${l.key}`)}</span>
                  <span className="text-xs text-term-blue">{l.path}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="mt-8 mb-3 text-sm text-muted">
            <span className="text-term-green">$</span> export LANG=
          </p>
          <div className="flex gap-2">
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => i18n.changeLanguage(l.code)}
                aria-pressed={i18n.resolvedLanguage === l.code}
                className={`border px-4 py-2 text-sm ${
                  i18n.resolvedLanguage === l.code
                    ? "border-accent bg-accent-soft text-white"
                    : "border-muted/40 text-muted"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
