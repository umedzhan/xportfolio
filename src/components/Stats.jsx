import { useTranslation } from "react-i18next";
import { stats } from "../data/profile";

/** "wc -l" natijasiga o'xshash: o'ngga tekislangan sonlar + izoh. */
export default function Stats() {
  const { t } = useTranslation();
  return (
    <dl className="grid w-fit grid-cols-[auto_1fr] gap-x-5 gap-y-2">
      {stats.map((s) => (
        <div key={s.id} className="contents">
          <dd className="text-right text-xl md:text-3xl font-semibold text-accent-fg tabular-nums">{s.value}</dd>
          <dt className="self-center text-sm sm:text-base text-muted">{t(`stats.${s.id}`)}</dt>
        </div>
      ))}
    </dl>
  );
}
