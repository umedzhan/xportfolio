import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/** Sahifa sarlavhasini tilga mos ravishda yangilaydi. */
export function usePageTitle(title) {
  const { t } = useTranslation();
  const name = t("name");
  useEffect(() => {
    document.title = title ? `${title} | ${name}` : `${name} — Full-stack & Mobile Developer`;
  }, [title, name]);
}
