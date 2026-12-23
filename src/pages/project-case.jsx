import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Prompt, Section } from "../components/Terminal";
import { cases, caseIds } from "../data/cases";
import { projects } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";
import NotFound from "./404";
import { projectSrcSet } from "../utils/srcset";

/** Batafsil loyiha sahifasi: README, tree, NOTES va stack — terminal buyruqlari ko'rinishida. */
export default function ProjectCase() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const data = cases[id];
  if (!project || !data) return <NotFound />;
  return <CaseView project={project} data={data} />;
}

function CaseView({ project, data }) {
  const { t } = useTranslation();
  usePageTitle(project.title);
  const id = project.id;
  const path = `~/projects/${id}`;
  const highlights = t(`cases.${id}.highlights`, { returnObjects: true });
  const nextId = caseIds[(caseIds.indexOf(id) + 1) % caseIds.length];
  const next = projects.find((p) => p.id === nextId);

  return (
    <article>
      <header className="mt-8 mb-10 flex flex-col gap-3 md:mt-14">
        <Prompt cmd={`cd ${path}`} compact className="term-line text-sm" />
        <h1 className="term-line text-3xl font-semibold md:text-5xl" style={{ "--i": 1 }}>
          {project.title}
        </h1>
        <p className="term-line text-muted" style={{ "--i": 2 }}>
          # {t(`cases.${id}.tagline`)}
        </p>
        <p className="term-line flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted sm:text-sm" style={{ "--i": 3 }}>
          <span className={`[font-variant-ligatures:none] ${project.private ? "text-term-yellow" : "text-term-green"}`}>
            {project.private ? "-rw-------" : "-rw-r--r--"}
          </span>
          <span>@{project.org ?? "umedzhan"}</span>
          <span>
            {t("case_ui.period")}: <span className="text-white">{data.period}</span>
          </span>
          <span>
            {t("case_ui.role")}: <span className="text-white">{t(`case_ui.team.${data.team}`)}</span>
          </span>
        </p>
        <div className="term-line flex flex-wrap gap-3 pt-2" style={{ "--i": 4 }}>
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn max-w-full [overflow-wrap:anywhere]"
            >
              {project.links.live.replace(/^https?:\/\//, "")} ↗
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn">
              {t("project.github")} ↗
            </a>
          )}
          <Link to="/projects" className="btn-ghost">
            cd .. <span className="text-muted"># {t("case_ui.back")}</span>
          </Link>
        </div>
      </header>

      {project.image && (
        <figure className="border border-muted/40">
          <img
            src={project.image}
            srcSet={projectSrcSet(project.image)}
            sizes="(min-width: 1100px) 1036px, 100vw"
            alt={project.title}
            width={960}
            height={540}
            className="aspect-[16/9] w-full object-cover object-top"
          />
        </figure>
      )}

      <Section id="readme" path={path} cmd="cat README.md" comment={t("case_ui.readme")} className="!mt-14">
        <div className="max-w-[760px] space-y-5 leading-relaxed text-muted">
          <p className="prose-text">{t(`cases.${id}.problem`)}</p>
          <p className="border-l-2 border-accent pl-4 text-white">
            <span className="text-accent-fg">## </span>
            {t("case_ui.role")}
            <br />
            <span className="prose-text text-muted">{t(`cases.${id}.role`)}</span>
          </p>
        </div>
      </Section>

      <Section id="tree" path={path} cmd="tree -L 1" comment={t("case_ui.tree")}>
        <p className="text-term-blue">{id}/</p>
        <ul>
          {data.parts.map((part, i) => {
            const last = i === data.parts.length - 1;
            return (
              <li key={part.id} className="grid grid-cols-[auto_1fr] gap-x-3">
                <span aria-hidden="true" className="select-none text-muted/80">
                  {last ? "└──" : "├──"}
                </span>
                <div className="pb-3">
                  <span className="font-medium text-term-blue">{part.name}</span>{" "}
                  <span className="text-xs text-muted/80 sm:text-sm">[{part.stack}]</span>
                  <p className="text-sm text-muted"># {t(`cases.${id}.parts.${part.id}`)}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-1 text-sm text-muted">{data.parts.length} parts</p>
      </Section>

      <Section id="notes" path={path} cmd="cat NOTES.md" comment={t("case_ui.highlights")}>
        {Array.isArray(highlights) && (
          <ul className="max-w-[820px] space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed">
                <span className="shrink-0 text-term-green">-</span>
                <span className="prose-text text-muted">{h}</span>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id="stack" path={path} cmd="cat stack.txt" comment={t("case_ui.stack")}>
        <p className="flex flex-wrap gap-2 text-sm">
          {project.tech.map((tech) => (
            <span key={tech} className="border border-muted/40 px-2.5 py-1 text-muted">
              <span className="text-accent-fg">--</span>
              {tech.toLowerCase().replace(/\s+/g, "-")}
            </span>
          ))}
        </p>
      </Section>

      <nav className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-muted/30 pt-6 text-sm">
        <Link to="/projects" className="text-muted hover:text-white">
          <span className="text-term-green">$</span> cd .. <span className="text-muted/80"># {t("case_ui.back")}</span>
        </Link>
        {next && next.id !== id && (
          <Link to={`/projects/${next.id}`} className="text-muted hover:text-white">
            <span className="text-term-green">$</span> cd ../{next.id}{" "}
            <span className="text-muted/80"># {t("case_ui.next")}:</span> <span className="text-white">{next.title}</span> {"->"}
          </Link>
        )}
      </nav>
    </article>
  );
}
