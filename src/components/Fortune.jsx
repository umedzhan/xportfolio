import { useTranslation } from "react-i18next";
import { Prompt } from "./Terminal";

export default function Fortune() {
  const { t } = useTranslation();
  return (
    <figure className="mt-16 md:mt-20">
      <Prompt cmd="fortune" className="text-sm" />
      <blockquote className="mt-3 border-l-2 border-accent pl-4 text-xl md:text-2xl font-medium">
        “{t("quote.text")}”
      </blockquote>
      <figcaption className="mt-2 pl-4 text-muted">— {t("quote.author")}</figcaption>
    </figure>
  );
}
