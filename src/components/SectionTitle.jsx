import { Link } from "react-router-dom";

/** "#sarlavha ———— ko'proq ~~>" ko'rinishidagi bo'lim sarlavhasi. */
export default function SectionTitle({ id, children, line = true, link, linkLabel }) {
  return (
    <div className="flex items-center gap-4 mb-8 md:mb-12">
      <h2 id={id} className="scroll-mt-24 text-2xl md:text-[32px] font-medium whitespace-nowrap">
        <span className="text-accent">#</span>
        {children}
      </h2>
      {line && <div className="h-px w-full bg-accent" />}
      {link && (
        <Link to={link} className="whitespace-nowrap font-medium hover:text-accent">
          {linkLabel} {"~~>"}
        </Link>
      )}
    </div>
  );
}

/** Ichki sahifalar tepasidagi "/sarlavha" bloki. */
export function PageTitle({ title, subtitle }) {
  return (
    <div className="mt-8 md:mt-14 mb-12 md:mb-16 flex flex-col gap-3 animate-fade-up">
      <h1 className="text-[32px] font-semibold">
        <span className="text-accent">/</span>
        {title}
      </h1>
      {subtitle && <p className="text-muted">{subtitle}</p>}
    </div>
  );
}
