import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import { Prompt, Window } from "./Terminal";
import { workingOn } from "../data/profile";
import { projects } from "../data/projects";

const line = (i) => ({ "--i": i });

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="pt-6 md:pt-10">
      <Window title="umedzhan@termez: ~ — bash">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[580px] space-y-1.5 text-sm md:text-[15px]">
            <Prompt cmd="whoami" className="term-line" style={line(0)} />
            <h1
              className="term-line pb-3 text-[20px] sm:text-[22px] md:text-[28px] font-semibold leading-snug"
              style={line(1)}
            >
              <Trans i18nKey="hero.title" components={{ accent: <span className="text-accent" /> }} />
            </h1>
            <Prompt cmd="cat about.txt" className="term-line" style={line(2)} />
            <p className="term-line pb-3 text-muted leading-relaxed" style={line(3)}>
              {t("hero.intro")}
            </p>
            <Prompt cmd="cat now.txt" className="term-line" style={line(4)} />
            <p className="term-line flex items-center gap-2 pb-3 text-muted" style={line(5)}>
              <span className="h-2 w-2 shrink-0 bg-term-green" aria-hidden="true" />
              <span>
                <Trans
                  i18nKey="hero.working_on"
                  values={{ project: projects.find((p) => p.id === workingOn)?.title ?? "TestAI" }}
                  components={{ b: <b className="text-white" /> }}
                />
              </span>
            </p>
            <Prompt cmd="./contact.sh" className="term-line" style={line(6)} />
            <div className="term-line flex flex-wrap gap-3 pb-3 pt-1" style={line(7)}>
              <Link to="/contacts" className="btn">
                {t("hero.cta")}
              </Link>
              <Link to="/projects" className="btn-ghost">
                {t("hero.cta_secondary")} {"->"}
              </Link>
            </div>
            <Prompt className="term-line" style={line(8)}>
              <span className="cursor" aria-hidden="true" />
            </Prompt>
          </div>

          <figure className="term-line relative mx-auto w-full max-w-[340px] shrink-0 sm:max-w-[320px] md:mx-0 md:max-w-[280px]" style={line(3)}>
            <figcaption className="mb-2 text-xs text-muted">┌─ ~/umedjon.webp</figcaption>
            <div className="relative">
              <img
                className="absolute left-0 top-10 z-0 w-[38%] opacity-60"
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
            </div>
            <p className="mt-1 text-xs text-muted" aria-hidden="true">
              └─ 800×800 · webp
            </p>
          </figure>
        </div>
      </Window>
    </section>
  );
}
