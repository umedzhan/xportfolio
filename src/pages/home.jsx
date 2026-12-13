import { useTranslation } from "react-i18next";
import Hero from "../components/Hero";
import Quote from "../components/Quote";
import SectionTitle from "../components/SectionTitle";
import { ProjectGrid } from "../components/ProjectCard";
import Skills from "../components/Skills";
import About from "../components/About";
import Contact from "../components/Contact";
import { featuredProjects } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  const { t } = useTranslation();
  usePageTitle();
  return (
    <>
      <Hero />
      <Quote />

      <section aria-labelledby="work">
        <SectionTitle id="work" link="/projects" linkLabel={t("project.view_all")}>
          {t("sections.projects")}
        </SectionTitle>
        <ProjectGrid projects={featuredProjects} />
      </section>

      <section aria-labelledby="skills" className="mt-24 md:mt-28">
        <SectionTitle id="skills">{t("sections.skills")}</SectionTitle>
        <Skills withImage />
      </section>

      <section aria-labelledby="about-me" className="mt-24 md:mt-28">
        <SectionTitle id="about-me">{t("sections.about")}</SectionTitle>
        <About showMore />
      </section>

      <section aria-labelledby="contacts" className="mt-24 md:mt-28">
        <SectionTitle id="contacts">{t("sections.contacts")}</SectionTitle>
        <Contact />
      </section>
    </>
  );
}
