import { useTranslation } from "react-i18next";

export default function Quote() {
  const { t } = useTranslation();
  return (
    <figure className="flex justify-center my-24 md:my-28">
      <div className="flex flex-col">
        <blockquote className="relative border border-muted p-6 md:p-8 text-lg md:text-2xl font-medium">
          {t("quote.text")}
          <img className="absolute -top-3.5 left-3 bg-bg px-2 py-1" src="/icons/quote.svg" alt="" />
          <img className="absolute -bottom-3.5 right-3 bg-bg px-2 py-1" src="/icons/quote.svg" alt="" />
        </blockquote>
        <figcaption className="self-end border border-t-0 border-muted p-4">
          - {t("quote.author")}
        </figcaption>
      </div>
    </figure>
  );
}
