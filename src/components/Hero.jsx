import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 pt-6 md:pt-16">
      <div className="max-w-[540px] animate-fade-up">
        <h1 className="text-[28px] md:text-[32px] font-semibold leading-snug">
          <Trans i18nKey="hero.title" components={{ accent: <span className="text-accent" /> }} />
        </h1>
        <p className="text-muted mt-6 md:mt-8 leading-relaxed">{t("hero.intro")}</p>
        <div className="flex flex-wrap gap-4 mt-6">
          <Link to="/contacts" className="btn">
            {t("hero.cta")}
          </Link>
          <Link to="/projects" className="btn-ghost">
            {t("hero.cta_secondary")} {"~~>"}
          </Link>
        </div>
      </div>

      <div className="relative mx-auto md:mx-0 w-full max-w-[420px] shrink-0">
        <img
          className="absolute left-0 top-20 z-0 w-[40%]"
          src="/icons/logo-outline.svg"
          alt=""
          aria-hidden="true"
        />
        <img
          className="relative z-10 w-full aspect-square object-cover"
          src="/images/iam.webp"
          alt={t("hero.photo_alt")}
          width={800}
          height={800}
          fetchPriority="high"
        />
        <img
          className="absolute right-4 bottom-20 z-20"
          src="/icons/Dots.svg"
          alt=""
          aria-hidden="true"
        />
        <div className="relative z-20 flex items-center gap-2 border border-muted bg-bg p-2 font-medium md:mx-6">
          <span className="relative flex h-4 w-4 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-50" />
            <span className="relative inline-flex h-4 w-4 bg-accent" />
          </span>
          <span className="text-muted">
            <Trans i18nKey="hero.working_on" components={{ b: <b className="text-white" /> }} />
          </span>
        </div>
      </div>
    </section>
  );
}
