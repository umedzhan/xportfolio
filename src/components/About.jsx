import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function About({ showMore = false }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col md:flex-row gap-10 md:gap-14 justify-between">
      <div className="flex flex-col gap-5 max-w-[600px] leading-relaxed text-muted">
        <p className="text-white">{t("about.hello")}</p>
        <p>{t("about.p1")}</p>
        <p>{t("about.p2")}</p>
        {showMore && (
          <Link to="/about-me" className="btn self-start text-white">
            {t("about.read_more")} {"->"}
          </Link>
        )}
      </div>
      <div className="flex flex-col items-center shrink-0">
        <div className="relative">
          <img
            className="w-full max-w-[320px] md:h-[460px] md:w-auto object-contain"
            src="/images/iam2.webp"
            alt={t("hero.photo_alt")}
            loading="lazy"
            width={700}
            height={1145}
          />
          <img className="absolute top-14 left-0" src="/icons/Dots.svg" alt="" aria-hidden="true" />
          <img
            className="absolute bottom-40 right-4"
            src="/icons/Dots.svg"
            alt=""
            aria-hidden="true"
          />
        </div>
        <div className="h-px w-[270px] bg-accent" />
      </div>
    </div>
  );
}
