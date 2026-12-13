import { useTranslation } from "react-i18next";
import { Bot, ExternalLink, Globe, Lock, Package, Smartphone } from "lucide-react";

const categoryIcon = { web: Globe, mobile: Smartphone, bot: Bot, lib: Package };

function OrgBadge({ org }) {
  if (!org) return null;
  return (
    <span className="absolute right-2 top-2 z-10 border border-muted bg-bg/90 px-1.5 py-0.5 text-xs text-muted">
      @{org}
    </span>
  );
}

function Cover({ project }) {
  if (project.image) {
    return (
      <div className="relative overflow-hidden border-b border-muted">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          width={960}
          height={540}
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <OrgBadge org={project.org} />
      </div>
    );
  }
  const Icon = categoryIcon[project.category] ?? Globe;
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/9] w-full overflow-hidden border-b border-muted bg-surface"
      style={{
        backgroundImage: "radial-gradient(#abb2bf33 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border border-accent bg-bg p-4 transition-transform duration-300 group-hover:-translate-y-1">
          <Icon size={36} className="text-accent" strokeWidth={1.5} />
        </div>
      </div>
      <span className="absolute left-3 top-2 text-xs text-muted">{project.year}</span>
      <OrgBadge org={project.org} />
    </div>
  );
}

export default function ProjectCard({ project }) {
  const { t } = useTranslation();
  const { live, github } = project.links;
  const isBot = live?.startsWith("https://t.me/");

  return (
    <article className="group flex flex-col border border-muted transition-colors hover:border-white">
      <Cover project={project} />
      <ul className="flex flex-wrap gap-x-2 gap-y-1 border-b border-muted p-2 text-sm text-muted">
        {project.tech.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h3 className="text-xl font-medium">{project.title}</h3>
        <p className="text-muted text-sm leading-relaxed flex-1">
          {t(`projects_data.${project.id}`)}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="btn">
              {isBot ? t("project.open_bot") : t("project.live")} {"<~>"}
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {t("project.github")} <ExternalLink size={14} />
            </a>
          )}
          {project.private && !github && (
            <span className="inline-flex items-center gap-1 text-sm text-muted">
              <Lock size={14} /> {t("project.private")}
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
