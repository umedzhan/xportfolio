import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  const { t } = useTranslation();
  usePageTitle("404");
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-6xl font-bold text-accent">404</h1>
      <p className="text-lg">{t("not_found.title")}</p>
      <Link to="/" className="btn mt-4">
        {"<~"} {t("not_found.back")}
      </Link>
    </div>
  );
}
