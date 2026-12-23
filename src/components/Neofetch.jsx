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
      className="grid w-fit shrink-0 grid-cols-[repeat(16,5px)] auto-rows-[10px] sm:grid-cols-[repeat(16,10px)] sm:auto-rows-[20px] md:grid-cols-[repeat(16,13px)] md:auto-rows-[26px]"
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

const palette = ["#3e3d37", "#e06c75", "#98c379", "#e5c07b", "#61afef", "#c678dd", "#56b6c2", "#abb2bf"];

/** children berilsa (bosh sahifa) — to'liq ko'nikmalar o'rnida qisqa stek va shu matn chiqadi. */
export default function Neofetch({ children }) {
  const { t } = useTranslation();
  const system = [
    ["OS", "Debian GNU/Linux 13 x86_64"],
    ["Shell", "bash"],
    ["Location", profile.location],
    ...(children ? [["Stack", "TypeScript, React, Node.js, FastAPI, Flutter, Kotlin, PostgreSQL"]] : []),
  ];
  const groups = skills.map((g) => [t(`skills_groups.${g.id}`), g.items.join(", ")]);

  const Row = ([k, v]) => (
    <div key={k} className="sm:flex sm:gap-2">
      <dt className="inline font-semibold text-term-yellow sm:shrink-0">{k}: </dt>
      <dd className="inline text-muted">{v}</dd>
    </div>
  );

  // Telefonda: logo + tizim ma'lumoti yonma-yon (haqiqiy neofetch kabi), ko'nikmalar pastda.
  // Kompyuterda: logo chapda, hamma ma'lumot o'ngda bitta ustunda.
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5 md:items-start md:gap-x-12 md:gap-y-1">
      <div className="md:row-span-2">
        <AsciiLogo />
      </div>
      <div className="min-w-0 text-[12px] sm:text-sm md:text-base">
        <p>
          <span className="font-semibold text-accent-fg">umedzhan</span>
          <span className="text-muted">@</span>
          <span className="font-semibold text-accent-fg">termez</span>
        </p>
        <p className="text-muted" aria-hidden="true">
          ───────────────
        </p>
        <dl className="mt-1 space-y-0.5 sm:space-y-1">{system.map(Row)}</dl>
      </div>
      <div className="col-span-2 min-w-0 text-[13px] sm:text-sm md:col-span-1 md:col-start-2 md:text-base">
        {children ?? <dl className="space-y-2 sm:space-y-1">{groups.map(Row)}</dl>}
        <div className={children ? "hidden" : "mt-4 flex"} aria-hidden="true">
          {palette.map((c) => (
            <span key={c} className="h-4 w-7" style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}
