import { useTranslation } from "react-i18next";
import { skills } from "../data/skills";
import { profile } from "../data/profile";

// [-] logosi 16x16 to'rda; har 2 qator bitta katak qatoriga (neofetch'dagi ASCII logo o'rnida).
function logoCell(x, y) {
  if (x >= 5 && x < 11 && y >= 7 && y < 9) return "w";
  if ((x >= 1 && x < 7 && (y < 3 || y >= 13)) || (x >= 1 && x < 3 && y >= 1 && y < 15)) return "w";
  if ((x >= 9 && x < 15 && (y < 3 || y >= 13)) || (x >= 13 && x < 15 && y >= 1 && y < 15)) return "r";
  return null;
}
const ROWS = [1, 3, 5, 7, 9, 11, 13];

function AsciiLogo() {
  return (
    <div
      aria-hidden="true"
      className="grid w-fit shrink-0 grid-cols-[repeat(16,6px)] auto-rows-[12px] sm:grid-cols-[repeat(16,10px)] sm:auto-rows-[20px] md:grid-cols-[repeat(16,13px)] md:auto-rows-[26px]"
    >
      {ROWS.flatMap((y) =>
        Array.from({ length: 16 }, (_, x) => {
          const c = logoCell(x, y);
          return <span key={`${x}-${y}`} className={c === "r" ? "bg-accent" : c === "w" ? "bg-white" : ""} />;
        })
      )}
    </div>
  );
}

const palette = ["#21201c", "#e06c75", "#98c379", "#e5c07b", "#61afef", "#c678dd", "#56b6c2", "#abb2bf"];

export default function Neofetch() {
  const { t } = useTranslation();
  const rows = [
    ["OS", "Debian GNU/Linux 13 x86_64"],
    ["Shell", "bash"],
    ["Location", profile.location],
    ...skills.map((g) => [t(`skills_groups.${g.id}`), g.items.join(", ")]),
  ];
  return (
    <div className="flex flex-col gap-6 md:flex-row md:gap-12">
      <AsciiLogo />
      <div className="min-w-0 text-sm md:text-base">
        <p>
          <span className="font-semibold text-accent">umedzhan</span>
          <span className="text-muted">@</span>
          <span className="font-semibold text-accent">termez</span>
        </p>
        <p className="text-muted" aria-hidden="true">
          ───────────────
        </p>
        <dl className="mt-1 space-y-2 sm:space-y-1">
          {rows.map(([k, v]) => (
            <div key={k} className="sm:flex sm:gap-2">
              <dt className="inline font-semibold text-term-yellow sm:shrink-0">{k}: </dt>
              <dd className="inline text-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex" aria-hidden="true">
          {palette.map((c) => (
            <span key={c} className="h-4 w-7" style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}
