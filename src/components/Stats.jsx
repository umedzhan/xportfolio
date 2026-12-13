import { useTranslation } from "react-i18next";
import { stats } from "../data/profile";

export default function Stats() {
  const { t } = useTranslation();
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 border border-muted">
      {stats.map((s, i) => (
        <div
          key={s.id}
          className={`flex flex-col gap-1 p-4 md:p-6 border-muted ${i % 2 ? "" : "border-r"} ${
            i < 2 ? "border-b md:border-b-0" : ""
          } md:border-r md:last:border-r-0`}
        >
          <dt className="order-2 text-sm text-muted">{t(`stats.${s.id}`)}</dt>
          <dd className="order-1 text-3xl md:text-4xl font-semibold text-accent">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
