import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Hero from "../components/Hero";
import Fortune from "../components/Fortune";
import { Section } from "../components/Terminal";
import ProjectCard, { CompactCard } from "../components/ProjectCard";
import Neofetch from "../components/Neofetch";
import { ResumeLink } from "../components/Experience";
import ContactForm from "../components/ContactForm";
import { ContactJson } from "../components/Contact";
import { homeProjects, projects } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  const { t } = useTranslation();
  usePageTitle();
  return (
    <>
      <Hero />
      <Fortune />

      <Section
        id="work"
        cmd="ls -la ~/projects | head"
        comment={t("projects_page.subtitle")}
        link="/projects"
        linkLabel={t("projects_page.more", { count: projects.length })}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {homeProjects.large.map((p) => (
            <ProjectCard key={p.id} project={p} large />
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {homeProjects.compact.map((p) => (
            <CompactCard key={p.id} project={p} />
          ))}
        </div>
        <Link to="/projects" className="btn-ghost mt-5 sm:hidden">
          {t("projects_page.more", { count: projects.length })} {"->"}
        </Link>
      </Section>

      <Section id="about-me" cmd="neofetch">
        <Neofetch>
          <p className="prose-text max-w-[680px] text-muted md:mt-4">{t("about.p1")}</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link to="/about-me" className="btn">
              less README.md {"->"}
            </Link>
            <ResumeLink />
          </div>
        </Neofetch>
      </Section>

      <Section id="contacts" cmd="./contact.sh --send" comment={t("form.comment")}>
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <ContactForm />
          <ContactJson />
        </div>
      </Section>
    </>
  );
}
