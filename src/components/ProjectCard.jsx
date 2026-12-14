import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cases } from "../data/cases";
import { Bot, Globe, Lock, Package, Smartphone } from "lucide-react";

const categoryIcon = { web: Globe, mobile: Smartphone, bot: Bot, lib: Package };

function Cover({ project }) {
  if (project.image) {
    return (
      <div className="overflow-hidden border-b border-muted/40">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          width={960}
          height={540}
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  const Icon = categoryIcon[project.category] ?? Globe;
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/9] w-full items-center justify-center border-b border-muted/40 bg-surface text-sm"
      style={{
        backgroundImage: "radial-gradient(#abb2bf22 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div className="flex items-center gap-3 border border-muted/50 bg-bg px-4 py-3 transition-transform duration-300 group-hover:-translate-y-1">
        <Icon size={22} className="text-accent" strokeWidth={1.5} />
        <span className="text-muted">
          <span className="text-term-green">$</span> file ./{project.id}
        </span>
      </div>
    </div>
  );
}

/** Kartochka: tepada "ls -la" qatoriga o'xshash meta. */
export default function ProjectCard({ project }) {
  const { t } = useTranslation();
  const { live, github } = project.links;
  const isBot = live?.startsWith("https://t.me/");
  const perms = project.private ? "-rw-------" : "-rw-r--r--";

  return (
    <article className="group flex flex-col border border-muted/50 bg-[#1d1c19] transition-colors hover:border-accent">
      <div className="flex items-center gap-2 border-b border-muted/40 px-3 py-1.5 text-xs text-muted">
        <span
          className={`[font-variant-ligatures:none] ${project.private ? "text-term-yellow" : "text-term-green"}`}
        >
          {perms}
        </span>
        <span className="truncate">@{project.org ?? "umedzhan"}</span>
        <span>{project.year}</span>
        <span className="ml-auto text-term-blue">{project.id}/</span>
      </div>
      <Cover project={project} />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-lg font-medium">{project.title}</h3>
        <p className="prose-text flex-1 !text-[15px] !leading-relaxed text-muted">
          {t(`projects_data.${project.id}`)}
        </p>
        <p className="text-xs text-muted/80">
          {project.tech.map((tech) => (
            <span key={tech} className="mr-2 inline-block">
              <span className="text-accent">--</span>
              {tech.toLowerCase().replace(/\s+/g, "-")}
            </span>
          ))}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1 text-sm">
          {cases[project.id] && (
            <Link to={`/projects/${project.id}`} className="btn py-1">
              {t("project.case")} {"->"}
            </Link>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className={cases[project.id] ? "btn-ghost py-1" : "btn py-1"}
            >
              {isBot ? t("project.open_bot") : t("project.live")} ↗
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost py-1"
            >
              {t("project.github")} ↗
            </a>
          )}
          {project.private && !github && (
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <Lock size={12} /> {t("project.private")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid({ projects }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}
