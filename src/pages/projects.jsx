import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageTitle, Prompt } from "../components/Terminal";
import { ProjectGrid, ProjectRow } from "../components/ProjectCard";
import { cases } from "../data/cases";
import { categories, projects } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Projects() {
  const { t } = useTranslation();
  usePageTitle(t("nav.work"));
  const [params, setParams] = useSearchParams();
  const active = categories.includes(params.get("type")) ? params.get("type") : "all";
  const list = active === "all" ? projects : projects.filter((p) => p.category === active);
  const main = list.filter((p) => cases[p.id]);
  const rest = list.filter((p) => !cases[p.id]);
  const count = (c) => (c === "all" ? projects.length : projects.filter((p) => p.category === c).length);

  return (
    <>
      <PageTitle path="~/projects" subtitle={t("projects_page.subtitle")} />

      <Prompt
        cmd={`ls -la${active === "all" ? "" : ` --type=${active}`}`}
        className="mb-3 text-sm"
      />
      <div role="tablist" aria-label={t("nav.work")} className="mb-3 flex flex-wrap gap-2 text-sm">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setParams(c === "all" ? {} : { type: c }, { replace: true })}
            className={`border px-2.5 py-1 transition-colors ${
              active === c
                ? "border-accent bg-accent-soft text-white"
                : "border-muted/50 text-muted hover:text-white"
            }`}
          >
            --{t(`categories.${c}`)} <span className="text-xs opacity-80">{count(c)}</span>
          </button>
        ))}
      </div>
      <p className="mb-6 text-sm text-muted">total {list.length}</p>

      {list.length ? (
        <>
          {main.length > 0 && <ProjectGrid projects={main} headingLevel={2} eagerCount={3} />}
          {rest.length > 0 && (
            <>
              {main.length > 0 && <Prompt path="~/projects" cmd="ls -l ./more" compact className="mt-14 text-sm" />}
              <ul className="mt-2 border-t border-muted/25">
                {rest.map((p) => (
                  <ProjectRow key={p.id} project={p} />
                ))}
              </ul>
            </>
          )}
        </>
      ) : (
        <p className="text-muted">{t("projects_page.empty")}</p>
      )}
    </>
  );
}
