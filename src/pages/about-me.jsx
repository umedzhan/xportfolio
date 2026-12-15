import { useTranslation } from "react-i18next";
import { PageTitle, Section } from "../components/Terminal";
import About from "../components/About";
import Stats from "../components/Stats";
import Activity from "../components/Activity";
import gh from "../data/github-stats.json" with { type: "json" };
import Neofetch from "../components/Neofetch";
import FunFacts from "../components/FunFacts";
import Experience, { ResumeLink } from "../components/Experience";
import { usePageTitle } from "../hooks/usePageTitle";

export default function AboutMe() {
  const { t } = useTranslation();
  usePageTitle(t("nav.about"));
  return (
    <>
      <PageTitle path="~/about-me" subtitle={t("about.subtitle")} />
      <Section id="readme" path="~/about-me" cmd="cat README.md" className="!mt-0">
        <About />
      </Section>
      <Section
        id="experience"
        path="~/about-me"
        cmd="git log --graph --since=2024"
        comment={t("sections.experience")}
      >
        <Experience />
        <ResumeLink className="mt-8" />
      </Section>
      <Section id="stats" path="~/about-me" cmd="wc -l ~/github/*">
        <Stats />
      </Section>
      <Section
        id="activity"
        path="~/about-me"
        cmd="git log --since=1.year | heatmap"
        comment={t("activity.total", { count: gh.activity?.total ?? 0 })}
      >
        <Activity />
      </Section>
      <Section id="skills" path="~/about-me" cmd="neofetch">
        <Neofetch />
      </Section>
      <Section
        id="fun-facts"
        path="~/about-me"
        cmd="git log --oneline"
        comment={t("sections.fun_facts")}
      >
        <FunFacts />
      </Section>
    </>
  );
}
