import { socials } from "../data/profile";

/** Chap tomonda qotirilgan ijtimoiy tarmoqlar (faqat keng ekranlarda). */
export default function SideMedia() {
  return (
    <aside className="fixed top-0 left-4 z-40 hidden xl:flex flex-col items-center gap-2 w-8">
      <div className="w-px h-48 bg-muted" />
      {socials.map((s) => (
        <a
          key={s.id}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="opacity-70 hover:opacity-100 transition-opacity"
        >
          <img src={s.icon} alt="" width={32} height={32} />
        </a>
      ))}
    </aside>
  );
}
