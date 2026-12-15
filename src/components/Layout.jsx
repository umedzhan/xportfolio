import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Klaviatura: 1–4 sahifalar (matn yozilayotganda ishlamaydi)
  useEffect(() => {
    const pages = ["/", "/projects", "/about-me", "/contacts"];
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable)) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < pages.length) navigate(pages[i]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  // Sahifa almashganda tepaga qaytish (#anchor bo'lsa — o'sha joyga)
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-accent focus:px-3 focus:py-2"
      >
        {t("nav.skip")}
      </a>
      <Header />
      <main id="main" className="mx-auto min-h-screen w-full max-w-[1100px] px-4 md:px-8 pb-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}
