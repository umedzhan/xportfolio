import { Link } from "react-router-dom";

/** umedzhan@termez:~/path$ cmd — terminal taklif qatori. */
export function Prompt({ path = "~", cmd, as = "p", id, className = "", children, style, compact = false }) {
  const Tag = as;
  return (
    <Tag id={id} className={`scroll-mt-20 break-words ${className}`} style={style}>
      <span className={compact ? "hidden sm:inline" : ""}>
        <span className="text-term-green">umedzhan@termez</span>
        <span className="text-muted">:</span>
      </span>
      <span className="text-term-blue">{path}</span>
      <span className="text-muted">$ </span>
      {cmd && <span className="text-white">{cmd}</span>}
      {children}
    </Tag>
  );
}

/** Bo'lim: sarlavha o'rnida buyruq, ostida natija. */
export function Section({ id, path, cmd, comment, link, linkLabel, children, className = "" }) {
  return (
    <section aria-labelledby={id} className={`mt-16 md:mt-24 ${className}`}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <Prompt as="h2" id={id} path={path} cmd={cmd} compact className="text-[15px] md:text-lg font-medium" />
        {link && (
          <Link to={link} className="text-sm text-muted hover:text-accent-fg whitespace-nowrap">
            {linkLabel} {"->"}
          </Link>
        )}
      </div>
      {comment && <p className="-mt-3 mb-6 text-sm text-muted/80"># {comment}</p>}
      {children}
    </section>
  );
}

/** Ichki sahifa sarlavhasi: "$ cd ~/projects" + katta "~/projects". */
export function PageTitle({ path, subtitle }) {
  return (
    <div className="mt-8 md:mt-14 mb-10 md:mb-14 flex flex-col gap-2">
      <Prompt cmd={`cd ${path}`} compact className="term-line text-sm" />
      <h1 className="term-line text-3xl md:text-5xl font-semibold" style={{ "--i": 1 }}>
        <span className="text-accent-fg">~/</span>
        {path.replace(/^~\//, "")}
      </h1>
      {subtitle && (
        <p className="term-line text-muted" style={{ "--i": 2 }}>
          # {subtitle}
        </p>
      )}
    </div>
  );
}

/** GNOME uslubidagi terminal oynasi. */
export function Window({ title, children, className = "" }) {
  return (
    <div className={`md:border md:border-muted/30 md:bg-[#1d1c19] ${className}`}>
      <div className="hidden items-center border-b border-muted/20 px-3 py-1.5 text-xs text-muted/80 md:flex">
        <span className="flex-1" />
        <span className="truncate">{title}</span>
        <span className="flex flex-1 justify-end gap-3" aria-hidden="true">
          <span>─</span>
          <span>□</span>
          <span className="hover:text-accent-fg">✕</span>
        </span>
      </div>
      <div className="md:p-6">{children}</div>
    </div>
  );
}
