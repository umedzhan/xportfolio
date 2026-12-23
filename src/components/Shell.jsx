import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Prompt } from "./Terminal";
import { profile, socials, stats, workingOn, resumeUrl } from "../data/profile";
import { projects } from "../data/projects";
import { cases } from "../data/cases";
import { languages } from "../i18n";
import { canInstall, promptInstall } from "../pwa";

const PAGES = { "~": "/", projects: "/projects", "about-me": "/about-me", contacts: "/contacts" };
const COMMANDS = [
  "help",
  "ls",
  "cd",
  "open",
  "cat",
  "whoami",
  "neofetch",
  "lang",
  "resume",
  "install",
  "github",
  "telegram",
  "linkedin",
  "date",
  "uname",
  "echo",
  "history",
  "clear",
  "sudo",
  "exit",
];
const FILES = ["about.txt", "now.txt", "contacts.json"];

const Out = ({ children, className = "" }) => (
  <div className={`whitespace-pre-wrap break-words ${className}`}>{children}</div>
);

/** Hero ichidagi interaktiv terminal: buyruq yozing — help, ls, cd projects, ... */
export default function Shell() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [lines, setLines] = useState([]); // {cmd, out}
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [pos, setPos] = useState(-1);
  const inputRef = useRef(null);

  // "/" tugmasi terminalga fokus beradi
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        inputRef.current?.focus({ preventScroll: false });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (path, out) => {
    setTimeout(() => navigate(path), 350);
    return <Out className="text-muted">{out ?? `→ ${path}`}</Out>;
  };
  const openUrl = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
    return <Out className="text-muted">→ {url}</Out>;
  };
  const link = (id) => socials.find((s) => s.id === id);

  function run(raw) {
    const input = raw.trim();
    const [cmd, ...args] = input.split(/\s+/);
    const arg = args.join(" ");
    switch (cmd) {
      case "":
        return null;
      case "help":
        return (
          <Out className="text-muted">
            {[
              ["ls [projects]", "list pages or projects"],
              ["cd <page>", "projects · about-me · contacts · ~"],
              ["open <project>", "open a project, e.g. open agrom24"],
              ["cat <file>", FILES.join(" · ")],
              ["whoami · neofetch", "who I am · my skills"],
              ["lang <code>", languages.map((l) => l.code).join(" · ")],
              ["resume", "download my CV (PDF)"],
              ["install", "install this site as an app"],
              ["github · telegram · linkedin", "open my profiles"],
              ["date · uname -a · history · clear", ""],
            ].map(([c, d]) => (
              <span key={c} className="block sm:grid sm:grid-cols-[18rem_1fr] sm:gap-x-4">
                <span className="block text-term-green">{c}</span>
                {d && <span className="block pl-4 sm:pl-0">{d}</span>}
              </span>
            ))}
            <span className="mt-1 block text-muted/80">
              keys: 1–4 switch pages · / focus terminal · ↑↓ history · Tab complete
            </span>
          </Out>
        );
      case "ls":
        if (arg.replace(/\/$/, "") === "projects")
          return (
            <Out>
              {projects.map((p) => (
                <span key={p.id} className={`mr-4 inline-block ${cases[p.id] ? "text-term-blue" : "text-muted"}`}>
                  {p.id}
                  {cases[p.id] ? "/" : ""}
                </span>
              ))}
            </Out>
          );
        return (
          <Out>
            <span className="text-term-blue">projects/ about-me/ contacts/</span> {FILES.join("  ")} resume.pdf
          </Out>
        );
      case "cd": {
        const target = arg.replace(/^~\/?/, "").replace(/\/$/, "") || "~";
        if (target === "~" || target === "..") return go("/");
        if (PAGES[target]) return go(PAGES[target]);
        const id = target.replace(/^projects\//, "");
        if (cases[id]) return go(`/projects/${id}`);
        return <Out className="text-accent-fg">bash: cd: {arg}: No such file or directory</Out>;
      }
      case "open": {
        const p = projects.find((x) => x.id === arg.toLowerCase());
        if (!p) return <Out className="text-accent-fg">open: {arg || "?"}: no such project. Try: ls projects</Out>;
        if (cases[p.id]) return go(`/projects/${p.id}`);
        const url = p.links.live ?? p.links.github;
        return url ? openUrl(url) : <Out className="text-muted">{p.title}: private project — no public link</Out>;
      }
      case "cat":
        if (arg === "about.txt") return <Out className="text-muted">{t("hero.intro")}</Out>;
        if (arg === "now.txt")
          return <Out className="text-muted">{projects.find((p) => p.id === workingOn)?.title ?? "TestAI"}</Out>;
        if (arg === "contacts.json")
          return (
            <Out className="text-muted">
              {JSON.stringify(
                { email: profile.email, ...Object.fromEntries(socials.map((s) => [s.id, s.handle])) },
                null,
                2,
              )}
            </Out>
          );
        return <Out className="text-accent-fg">cat: {arg || "?"}: No such file or directory</Out>;
      case "whoami":
        return (
          <Out>
            {t("name")} — <span className="text-accent-fg">{t("footer.role")}</span>
            {"\n"}
            <span className="text-muted">
              {profile.location} · {stats.map((s) => `${s.value} ${t(`stats.${s.id}`)}`).join(" · ")}
            </span>
          </Out>
        );
      case "neofetch":
        return go("/about-me#skills");
      case "lang": {
        const l = languages.find((x) => x.code === arg.toLowerCase());
        if (!l) return <Out className="text-muted">usage: lang {languages.map((x) => x.code).join("|")}</Out>;
        i18n.changeLanguage(l.code);
        return <Out className="text-muted">LANG={l.code}</Out>;
      }
      case "resume":
      case "wget": {
        const a = document.createElement("a");
        a.href = resumeUrl(i18n.resolvedLanguage);
        a.download = "Karayev-Umedjon-CV.pdf";
        a.click();
        return <Out className="text-muted">resume.pdf … 100% ✓</Out>;
      }
      case "install":
        if (canInstall()) {
          promptInstall();
          return <Out className="text-muted">installing umedzhan-portfolio …</Out>;
        }
        return <Out className="text-muted">already installed, or use the browser menu: Install app</Out>;
      case "github":
      case "telegram":
      case "linkedin":
        return openUrl(link(cmd).url);
      case "date":
        return (
          <Out className="text-muted">
            {new Intl.DateTimeFormat("en-GB", {
              dateStyle: "full",
              timeStyle: "short",
              timeZone: "Asia/Tashkent",
            }).format(new Date())}{" "}
            (Termez, UTC+5)
          </Out>
        );
      case "uname":
        return <Out className="text-muted">Linux termez 6.12.0 Debian GNU/Linux 13 x86_64</Out>;
      case "echo":
        return <Out>{arg}</Out>;
      case "history":
        return (
          <Out className="text-muted">{history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join("\n")}</Out>
        );
      case "sudo":
        if (arg === "hire-me" || arg === "hire me") return go("/contacts", "🎉 permission granted → ~/contacts");
        return <Out className="text-accent-fg">umedzhan is not in the sudoers file. Try: sudo hire-me</Out>;
      case "rm":
        return <Out className="text-accent-fg">nice try 🙂</Out>;
      case "exit":
        return <Out className="text-muted">there is no exit — but there is: cd contacts</Out>;
      default:
        return <Out className="text-accent-fg">bash: {cmd}: command not found. Type help</Out>;
    }
  }

  function submit(e) {
    e.preventDefault();
    const cmd = value;
    setValue("");
    setPos(-1);
    if (cmd.trim()) setHistory((h) => [...h, cmd.trim()].slice(-50));
    if (cmd.trim() === "clear") return setLines([]);
    setLines((l) => [...l, { id: Date.now() + Math.random(), cmd, out: run(cmd) }].slice(-20));
  }

  function onKeyDown(e) {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const p = pos < 0 ? history.length - 1 : Math.max(0, pos - 1);
      setPos(p);
      setValue(history[p]);
    } else if (e.key === "ArrowDown" && pos >= 0) {
      e.preventDefault();
      const p = pos + 1;
      if (p >= history.length) {
        setPos(-1);
        setValue("");
      } else {
        setPos(p);
        setValue(history[p]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const parts = value.split(" ");
      const last = parts.at(-1);
      const pool =
        parts.length === 1
          ? COMMANDS
          : parts[0] === "cd"
            ? [...Object.keys(PAGES), ...Object.keys(cases).map((c) => `projects/${c}`)]
            : parts[0] === "open"
              ? projects.map((p) => p.id)
              : parts[0] === "cat"
                ? FILES
                : parts[0] === "lang"
                  ? languages.map((l) => l.code)
                  : [];
      const hits = pool.filter((c) => c.startsWith(last));
      if (hits.length === 1) {
        parts[parts.length - 1] = hits[0];
        setValue(parts.join(" ") + (parts.length === 1 ? " " : ""));
      } else if (hits.length > 1) {
        setLines((l) => [
          ...l,
          { id: Date.now(), cmd: value, out: <Out className="text-muted">{hits.join("  ")}</Out> },
        ]);
      }
    }
  }

  return (
    <div onClick={() => inputRef.current?.focus()} className="cursor-text">
      {lines.map((l) => (
        <div key={l.id} className="pb-2">
          <Prompt cmd={l.cmd} />
          {l.out}
        </div>
      ))}
      <form onSubmit={submit}>
        <label className="flex items-center">
          <span className="sr-only">{t("shell.label")}</span>
          <Prompt as="span" className="shrink-0 whitespace-pre" />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            enterKeyHint="go"
            placeholder={t("shell.hint")}
            className="min-w-0 flex-1 bg-transparent text-[16px] text-white caret-accent outline-none placeholder:text-muted/45 md:text-[15px]"
          />
        </label>
      </form>
    </div>
  );
}
