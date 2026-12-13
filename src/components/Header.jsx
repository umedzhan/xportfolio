import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import LanguageSelect from "./LanguageSelect";

const links = [
  { to: "/", key: "home" },
  { to: "/projects", key: "work" },
  { to: "/about-me", key: "about" },
  { to: "/contacts", key: "contacts" },
];

export default function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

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

  const linkClass = ({ isActive }) =>
    `transition-colors ${isActive ? "text-white font-medium" : "text-muted hover:text-white"}`;

  return (
    <>
      <header className="sticky top-0 z-50 -mx-4 md:-mx-8 px-4 md:px-8 bg-bg/90 backdrop-blur">
        <div className="flex items-center justify-between py-4 md:pt-8 md:pb-2">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <img src="/icons/logo.png" alt="" width={16} height={16} />
            {t("name")}
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkClass}>
                <span className="text-accent">#</span>
                {t(`nav.${l.key}`)}
              </NavLink>
            ))}
            <LanguageSelect />
          </nav>

          <button
            type="button"
            className="md:hidden p-1"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.menu_close") : t("nav.menu_open")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="md:hidden fixed inset-x-0 top-14 bottom-0 z-50 bg-bg flex flex-col items-start gap-8 px-4 pt-10 text-3xl animate-fade-up"
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              <span className="text-accent">#</span>
              {t(`nav.${l.key}`)}
            </NavLink>
          ))}
          <LanguageSelect className="text-2xl" />
        </nav>
      )}
    </>
  );
}
