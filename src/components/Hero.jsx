import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import { Prompt, Window } from "./Terminal";
import Shell from "./Shell";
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
            {/* Telefonda: "whoami --photo" — kichik surat sarlavha yonida */}
            <Prompt
              cmd="whoami --photo"
              className="term-line md:hidden"
              style={line(0)}
            />
            <Prompt
              cmd="whoami"
              className="term-line hidden md:block"
              style={line(0)}
            />
            <div
              className="term-line flex items-center gap-4 pb-3 md:block md:gap-0"
              style={line(1)}
            >
              <figure className="relative shrink-0 md:hidden">
                <div className="h-[104px] w-[104px] overflow-hidden border border-muted/40 bg-surface">
                  <img
                    className="h-full w-full scale-[1.45] object-cover [transform-origin:58%_18%]"
                    src="/images/iam-320.webp"
                    alt={t("hero.photo_alt")}
                    width={800}
                    height={800}
                    fetchPriority="high"
                  />
                </div>
                <span
                  className="absolute -bottom-1 -right-1 h-3 w-3 bg-term-green ring-2 ring-bg"
                  aria-hidden="true"
                />
              </figure>
              <h1 className="min-w-0 text-[19px] sm:text-[22px] md:text-[28px] font-semibold leading-snug">
                <Trans
                  i18nKey="hero.title"
                  components={{ accent: <span className="text-accent-fg" /> }}
                />
              </h1>
            </div>
            <Prompt cmd="cat about.txt" className="term-line" style={line(2)} />
            <p
              className="term-line pb-3 text-muted leading-relaxed"
              style={line(3)}
            >
              {t("hero.intro")}
            </p>
            <Prompt cmd="cat now.txt" className="term-line" style={line(4)} />
            <p
              className="term-line flex items-center gap-2 pb-3 text-muted"
              style={line(5)}
            >
              <span
                className="h-2 w-2 shrink-0 bg-term-green"
                aria-hidden="true"
              />
              <span>
                <Trans
                  i18nKey="hero.working_on"
                  values={{
                    project:
                      projects.find((p) => p.id === workingOn)?.title ??
                      "TestAI",
                  }}
                  components={{ b: <b className="text-white" /> }}
                />
              </span>
            </p>
            <Prompt cmd="./contact.sh" className="term-line" style={line(6)} />
            <div
              className="term-line flex flex-wrap gap-3 pb-3 pt-1"
              style={line(7)}
            >
              <Link to="/contacts" className="btn">
                {t("hero.cta")}
              </Link>
              <Link to="/projects" className="btn-ghost">
                {t("hero.cta_secondary")} {"->"}
              </Link>
            </div>
            <div className="term-line" style={line(8)}>
              <Shell />
            </div>
          </div>

          <figure
            className="term-line relative hidden w-[280px] shrink-0 md:block"
            style={line(3)}
          >
            <figcaption className="mb-2 text-xs text-muted">
              ┌─ ~/umedjon.webp
            </figcaption>
            <div className="relative">
              <img
                className="absolute left-0 top-10 z-0 w-[38%] opacity-60"
                src="/icons/logo-outline.svg"
                alt=""
                aria-hidden="true"
              />
              <img
                className="relative z-10 w-full aspect-square object-cover"
                src="/images/iam-600.webp"
                srcSet="/images/iam-600.webp 600w, /images/iam.webp 800w"
                sizes="280px"
                alt=""
                width={800}
                height={800}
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
