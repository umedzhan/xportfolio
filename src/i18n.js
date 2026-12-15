import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import resourcesToBackend from "i18next-resources-to-backend";

// Inglizcha (zaxira til) bundle ichida; qolgan tillar faqat tanlanganda alohida fayl bo'lib yuklanadi
import en from "./locales/en.json";

export const languages = [
  { code: "en", label: "EN", htmlLang: "en" },
  { code: "uz", label: "UZ", htmlLang: "uz" },
  { code: "tj", label: "TJ", htmlLang: "tg" },
  { code: "ru", label: "RU", htmlLang: "ru" },
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .use(resourcesToBackend((lng) => import(`./locales/${lng}.json`)))
  .init({
    resources: { en: { translation: en } },
    partialBundledLanguages: true,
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
// til fayli kechroq yuklansa, meta tavsifni qayta yangilash
i18n.on("loaded", () => syncHtmlLang(i18n.resolvedLanguage));

export default i18n;
