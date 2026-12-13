import { useTranslation } from "react-i18next";

export default function FunFacts() {
  const { t } = useTranslation();
  const facts = t("fun_facts", { returnObjects: true });
  return (
    <ul className="flex flex-wrap gap-3">
      {Array.isArray(facts) &&
        facts.map((fact) => (
          <li key={fact} className="border border-muted p-2 text-muted">
            {fact}
          </li>
        ))}
    </ul>
  );
}
