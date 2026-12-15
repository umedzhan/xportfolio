import { useTranslation } from "react-i18next";
import gh from "../data/github-stats.json" with { type: "json" };

// Hissa soniga qarab rang darajasi (0 — bo'sh katak)
const LEVELS = ["bg-[#2c2b26]", "bg-accent/30", "bg-accent/55", "bg-accent/80", "bg-accent"];
const level = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);

const addDays = (iso, days) => {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** GitHub hissalari xaritasi: ustun — hafta, qator — hafta kuni. */
export default function Activity() {
  const { t } = useTranslation();
  const a = gh.activity;
  if (!a?.weeks?.length) return null;
  const days = a.weeks.reduce((n, w) => n + w.length, 0);
  const end = addDays(a.start, days - 1);

  return (
    <div className="max-w-[760px]">
      <div
        role="img"
        aria-label={t("activity.total", { count: a.total })}
        className="grid gap-[2px] sm:gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${a.weeks.length}, minmax(0, 1fr))` }}
      >
        {a.weeks.map((week, w) => (
          <div key={w} className="grid grid-rows-7 gap-[2px] sm:gap-[3px]">
            {week.map((n, d) => (
              <span
                key={d}
                title={`${addDays(a.start, w * 7 + d)}: ${n}`}
                className={`aspect-square ${LEVELS[level(n)]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-muted">
        <span>
          {a.start} → {end}
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {t("activity.less")}
          {LEVELS.map((c) => (
            <span key={c} className={`h-2.5 w-2.5 ${c}`} />
          ))}
          {t("activity.more")}
        </span>
      </div>
    </div>
  );
}
