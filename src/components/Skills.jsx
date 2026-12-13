import { useTranslation } from "react-i18next";
import { skills } from "../data/skills";

export default function Skills({ withImage = false }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
      {withImage && (
        <img
          className="hidden lg:block w-[300px] self-center"
          src="/images/skills.svg"
          alt=""
          aria-hidden="true"
        />
      )}
      <div className="grid flex-1 gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {skills.map((group) => (
          <div key={group.id} className="border border-muted">
            <h3 className="border-b border-muted p-2 font-semibold">
              {t(`skills_groups.${group.id}`)}
            </h3>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 p-2 text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
