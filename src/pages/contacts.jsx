import { useTranslation } from "react-i18next";
import { PageTitle, Section } from "../components/Terminal";
import Contact from "../components/Contact";
import ContactForm from "../components/ContactForm";
import { socials } from "../data/profile";
import { ResumeLink } from "../components/Experience";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Contacts() {
  const { t } = useTranslation();
  usePageTitle(t("nav.contacts"));
  return (
    <>
      <PageTitle path="~/contacts" subtitle={t("contacts.subtitle")} />
      <Section id="contacts-json" path="~/contacts" cmd="cat contacts.json" className="!mt-0">
        <Contact />
      </Section>
      <Section id="send" path="~/contacts" cmd="./contact.sh --send" comment={t("form.comment")}>
        <ContactForm />
      </Section>
      <Section id="all-media" path="~/contacts" cmd="ls ~/links">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-term-blue hover:text-white"
              >
                <img src={s.icon} alt="" width={24} height={24} />
                {s.id}/
              </a>
            </li>
          ))}
        </ul>
        <ResumeLink className="mt-8" />
      </Section>
    </>
  );
}
