import type { Entry as Item } from "../digest.ts";

// One item in a day: how many places it was seen in (a clay pill, solid from three), the title, then the site and
// the discussion threads. The read mark lives inside the title link so :visited can show it.
export default function Entry({ entry: e }: { entry: Item }) {
  return (
    <li className="entry">
      {e.places > 1 && (
        <span className={e.places >= 3 ? "pill hot places" : "pill clay places"}>
          {e.places}곳에서 화제
        </span>
      )}
      <a className="entry-title" href={e.url} target="_blank" rel="noopener">
        {e.title}
        <span className="read-mark" aria-hidden="true">읽음</span>
      </a>
      <p className="entry-meta">
        <span className="site">{e.site}</span>
        {e.mentions.map((m) =>
          m.url ? <a key={m.name} className="pill" href={m.url} target="_blank" rel="noopener">{m.name}</a> : <span key={m.name} className="plain">{m.name}</span>,
        )}
      </p>
    </li>
  );
}
