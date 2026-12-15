import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Prompt } from "../components/Terminal";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  usePageTitle("404");
  return (
    <div className="flex min-h-[60vh] flex-col justify-center gap-3">
      <Prompt cmd={`cd ${pathname}`} />
      <h1 className="text-lg">
        <span className="text-accent-fg">bash: cd: {pathname}:</span> {t("not_found.title")}
      </h1>
      <p className="text-muted"># 404</p>
      <Prompt className="mt-4">
        <Link to="/" className="text-white underline decoration-dotted underline-offset-4 hover:text-accent-fg">
          cd ~
        </Link>{" "}
        <span className="text-muted"># {t("not_found.back")}</span>
      </Prompt>
    </div>
  );
}
