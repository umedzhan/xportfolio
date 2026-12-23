import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cases } from "../data/cases";
import { projectSrcSet } from "../utils/srcset";
import { Bot, Globe, Lock, Package, Smartphone } from "lucide-react";

const categoryIcon = { web: Globe, mobile: Smartphone, bot: Bot, lib: Package };

function Cover({ project, eager = false, sizes = "(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" }) {
  if (project.image) {
    return (
      <div className="overflow-hidden border-b border-muted/40">
        <img
          src={project.image}
          srcSet={projectSrcSet(project.image)}
          sizes={sizes}
          alt=""
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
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
        <Icon size={22} className="text-accent-fg" strokeWidth={1.5} />
        <span className="text-muted">
          <span className="text-term-green">$</span> file ./{project.id}
        </span>
      </div>
    </div>
  );
}

/** Batafsil / Ochish / GitHub tugmalari. */
function ProjectLinks({ project }) {
  const { t } = useTranslation();
  const { live, github } = project.links;
  const isBot = live?.startsWith("https://t.me/");
  return (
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
  );
}

/** Kartochka: tepada "ls -la" qatoriga o'xshash meta. large — bosh sahifadagi katta ko'rinish. */
export default function ProjectCard({ project, eager = false, headingLevel = 3, large = false }) {
  const Heading = `h${headingLevel}`;
  const { t } = useTranslation();
  const hasCase = Boolean(cases[project.id]);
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
      <Cover project={project} eager={eager} sizes={large ? "(min-width: 768px) 520px, 100vw" : undefined} />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Heading className={large ? "text-xl font-semibold md:text-2xl" : "text-lg font-medium"}>{project.title}</Heading>
        {hasCase && <p className="prose-text !text-[15px] !leading-relaxed">{t(`cases.${project.id}.tagline`)}</p>}
        <p
          className={`prose-text !text-[15px] !leading-relaxed text-muted ${
            large ? "line-clamp-3 sm:line-clamp-none" : hasCase ? "hidden sm:line-clamp-3" : ""
          }`}
        >
          {t(`projects_data.${project.id}`)}
        </p>
        {/* mt-auto: qisqa matnli kartochkada ham teglar va tugmalar pastda tekis turadi */}
        <p className="mt-auto text-xs text-muted/80">
          {project.tech.map((tech) => (
            <span key={tech} className="mr-2 inline-block">
              <span className="text-accent-fg">--</span>
              {tech.toLowerCase().replace(/\s+/g, "-")}
            </span>
          ))}
        </p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/** eagerCount — birinchi nechta rasm darhol yuklanadi (ekranning tepasidagilar). */
export function ProjectGrid({ projects, headingLevel = 3, eagerCount = 0 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} headingLevel={headingLevel} eager={i < eagerCount} />
      ))}
    </div>
  );
}

/** Ixcham kartochka: rasm, nom va bitta gap; butun kartochka batafsil sahifaga olib boradi. */
export function CompactCard({ project }) {
  const { t } = useTranslation();
  return (
    <article className="border border-muted/50 bg-[#1d1c19] transition-colors focus-within:border-accent hover:border-accent">
      <Link to={`/projects/${project.id}`} className="flex h-full sm:flex-col">
        <img
          src={project.image}
          srcSet={projectSrcSet(project.image)}
          sizes="(min-width: 1024px) 250px, (min-width: 640px) 50vw, 220px"
          alt=""
          loading="lazy"
          width={960}
          height={540}
          className="w-[112px] shrink-0 border-r border-muted/40 object-cover object-top sm:aspect-[16/9] sm:w-full sm:border-r-0 sm:border-b"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
          <h3 className="font-medium">
            {project.title} <span className="text-accent-fg">{"->"}</span>
          </h3>
          <p className="prose-text !text-[14px] !leading-snug text-muted">{t(`cases.${project.id}.tagline`)}</p>
        </div>
      </Link>
    </article>
  );
}

/** "ls -l" qatori: batafsil sahifasi yo'q kichikroq loyihalar uchun. */
export function ProjectRow({ project }) {
  const { t } = useTranslation();
  const Icon = categoryIcon[project.category] ?? Globe;
  return (
    <li className="grid gap-x-6 gap-y-2 border-b border-muted/25 py-4 md:grid-cols-[1fr_auto] md:items-center">
      <div className="min-w-0">
        <h2 className="flex flex-wrap items-baseline gap-x-3 font-medium">
          <span className="inline-flex items-center gap-2">
            <Icon size={15} strokeWidth={1.5} className="shrink-0 text-accent-fg" aria-hidden="true" />
            {project.title}
          </span>
          <span className="text-xs font-normal text-muted/80">
            @{project.org ?? "umedzhan"} {project.year}
          </span>
        </h2>
        <p className="prose-text mt-1 max-w-[680px] !text-[15px] !leading-snug text-muted">
          {t(`projects_data.${project.id}`)}
        </p>
      </div>
      <ProjectLinks project={project} />
    </li>
  );
}
