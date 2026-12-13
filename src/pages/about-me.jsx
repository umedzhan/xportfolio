import { useTranslation } from "react-i18next";
import SectionTitle, { PageTitle } from "../components/SectionTitle";
import About from "../components/About";
import Stats from "../components/Stats";
import Skills from "../components/Skills";
import FunFacts from "../components/FunFacts";
import { usePageTitle } from "../hooks/usePageTitle";

export default function AboutMe() {
  const { t } = useTranslation();
  usePageTitle(t("nav.about"));
  return (
    <>
      <PageTitle title={t("sections.about")} subtitle={t("about.subtitle")} />
      <About />

      <section aria-labelledby="stats" className="mt-20">
        <SectionTitle id="stats" line={false}>
          {t("sections.stats")}
        </SectionTitle>
        <Stats />
      </section>

      <section aria-labelledby="skills" className="mt-20">
        <SectionTitle id="skills" line={false}>
          {t("sections.skills")}
        </SectionTitle>
        <Skills />
      </section>

      <section aria-labelledby="fun-facts" className="mt-20">
        <SectionTitle id="fun-facts" line={false}>
          {t("sections.fun_facts")}
        </SectionTitle>
        <FunFacts />
      </section>
    </>
  );
}
