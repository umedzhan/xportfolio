import { useTranslation } from "react-i18next";
import Hero from "../components/Hero";
import Fortune from "../components/Fortune";
import { Prompt, Section } from "../components/Terminal";
import { ProjectGrid } from "../components/ProjectCard";
import Neofetch from "../components/Neofetch";
import About from "../components/About";
import Contact from "../components/Contact";
import { featuredProjects, projects } from "../data/projects";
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
        <ProjectGrid projects={featuredProjects} />
      </Section>

      <Section id="skills" cmd="neofetch">
        <Neofetch />
      </Section>

      <Section id="about-me" cmd="cat ~/README.md">
        <About showMore />
      </Section>

      <Section id="contacts" cmd="cat contacts.json">
        <Contact />
      </Section>

      <Prompt className="mt-20 text-sm">
        <span className="cursor" aria-hidden="true" />
      </Prompt>
    </>
  );
}
