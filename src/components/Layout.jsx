import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "./Header";
import Footer from "./Footer";
import SideMedia from "./SideMedia";

export default function Layout({ children }) {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();

  // Sahifa almashganda tepaga qaytish (#anchor bo'lsa — o'sha joyga)
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-bg text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-accent focus:px-3 focus:py-2"
      >
        {t("nav.skip")}
      </a>
      <SideMedia />
      <div className="mx-auto w-full max-w-[1100px] px-4 md:px-8">
        <Header />
        <main id="main" className="pb-24 md:pb-36">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
