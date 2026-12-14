import { useTranslation } from "react-i18next";

const hashes = ["a3f9c1e", "7b21d04", "e98c3fa", "1c4d7b2", "5f0e9a8", "9d2b6c1", "3e7a1f5", "c6b8d20"];

/** "git log --oneline" ko'rinishidagi qiziqarli faktlar. */
export default function FunFacts() {
  const { t } = useTranslation();
  const facts = t("fun_facts", { returnObjects: true });
  if (!Array.isArray(facts)) return null;
  return (
    <ul className="space-y-1.5">
      {facts.map((fact, i) => (
        <li key={fact} className="flex gap-3 text-sm sm:text-base">
          <span className="shrink-0 text-term-yellow">{hashes[i % hashes.length]}</span>
          <span className="text-muted">
            {i === 0 && (
              <span className="mr-2 hidden sm:inline">
                (<span className="text-term-cyan">HEAD</span> -&gt;{" "}
                <span className="text-term-green">main</span>)
              </span>
            )}
            {fact}
          </span>
        </li>
      ))}
    </ul>
  );
}
