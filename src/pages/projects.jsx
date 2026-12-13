import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageTitle } from "../components/SectionTitle";
import { ProjectGrid } from "../components/ProjectCard";
import { categories, projects } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Projects() {
  const { t } = useTranslation();
  usePageTitle(t("nav.work"));
  const [params, setParams] = useSearchParams();
  const active = categories.includes(params.get("type")) ? params.get("type") : "all";
  const list = active === "all" ? projects : projects.filter((p) => p.category === active);

  const count = (c) => (c === "all" ? projects.length : projects.filter((p) => p.category === c).length);

  return (
    <>
      <PageTitle title={t("sections.projects")} subtitle={t("projects_page.subtitle")} />

      <div role="tablist" aria-label={t("sections.projects")} className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setParams(c === "all" ? {} : { type: c }, { replace: true })}
            className={`border px-3 py-1.5 transition-colors ${
              active === c
                ? "border-accent bg-accent-soft text-white"
                : "border-muted text-muted hover:text-white"
            }`}
          >
            <span className="text-accent">#</span>
            {t(`categories.${c}`)} <span className="text-xs opacity-70">{count(c)}</span>
          </button>
        ))}
      </div>

      {list.length ? (
        <ProjectGrid projects={list} />
      ) : (
        <p className="text-muted">{t("projects_page.empty")}</p>
      )}
    </>
  );
}
