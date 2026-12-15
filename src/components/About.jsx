import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/** "cat ~/README.md" natijasi: markdown ko'rinishidagi matn + surat. */
export default function About({ showMore = false }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-14">
      <div className="flex max-w-[620px] flex-col gap-5 leading-relaxed text-muted">
        <p className="text-xl font-semibold text-white">
          <span className="text-accent-fg"># </span>
          {t("about.hello")}
        </p>
        <p className="prose-text">{t("about.p1")}</p>
        <p className="prose-text">{t("about.p2")}</p>
        {showMore && (
          <Link to="/about-me" className="btn self-start text-white">
            less README.md {"->"}
          </Link>
        )}
      </div>
      <figure className="mx-auto shrink-0 border-b border-muted/30 md:mx-0">
        <figcaption className="mb-2 text-xs text-muted">┌─ ~/photos/me.webp</figcaption>
        <img
          className="w-full max-w-[220px] md:max-w-[300px] md:h-[440px] md:w-auto object-contain"
          src="/images/iam2-420.webp"
          srcSet="/images/iam2-420.webp 420w, /images/iam2.webp 700w"
          sizes="(min-width: 768px) 270px, 220px"
          alt={t("hero.photo_alt")}
          loading="lazy"
          width={700}
          height={1145}
        />
      </figure>
    </div>
  );
}
