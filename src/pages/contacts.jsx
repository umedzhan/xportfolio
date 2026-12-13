import { useTranslation } from "react-i18next";
import SectionTitle, { PageTitle } from "../components/SectionTitle";
import Contact from "../components/Contact";
import { socials } from "../data/profile";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Contacts() {
  const { t } = useTranslation();
  usePageTitle(t("nav.contacts"));
  return (
    <>
      <PageTitle title={t("sections.contacts")} subtitle={t("contacts.subtitle")} />
      <Contact />

      <section aria-labelledby="all-media" className="mt-20">
        <SectionTitle id="all-media" line={false}>
          {t("sections.all_media")}
        </SectionTitle>
        <ul className="flex flex-wrap gap-6 text-muted">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <img src={s.icon} alt="" width={32} height={32} />
                {s.handle}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
