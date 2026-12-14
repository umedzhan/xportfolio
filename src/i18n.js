import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import uz from "./locales/uz.json";
import tj from "./locales/tj.json";
import ru from "./locales/ru.json";

export const languages = [
  { code: "en", label: "EN", htmlLang: "en" },
  { code: "uz", label: "UZ", htmlLang: "uz" },
  { code: "tj", label: "TJ", htmlLang: "tg" },
  { code: "ru", label: "RU", htmlLang: "ru" },
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      uz: { translation: uz },
      tj: { translation: tj },
      ru: { translation: ru },
    },
    supportedLngs: languages.map((l) => l.code),
    // "en-US" -> "en", "uz-Latn-UZ" -> "uz"
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["querystring", "localStorage", "navigator"],
      lookupQuerystring: "lang",
      caches: ["localStorage"],
    },
  });

const syncHtmlLang = (lng) => {
  const lang = languages.find((l) => lng?.startsWith(l.code));
  document.documentElement.lang = lang?.htmlLang ?? "en";
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", i18n.t("meta.description"));
};

syncHtmlLang(i18n.resolvedLanguage);
i18n.on("languageChanged", syncHtmlLang);

export default i18n;
