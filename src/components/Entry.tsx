import type { Entry as Item } from "../digest.ts";

// One item in a day: how many places it was seen in (a green pill above the title), the title, then the site and
// the discussion threads. A title already opened turns grey through :visited.
export default function Entry({ entry: e }: { entry: Item }) {
  return (
    <li className="entry">
      {e.places > 1 && <span className="pill accent places">{e.places}곳에서 화제</span>}
      <a className="entry-title" href={e.url} target="_blank" rel="noopener">
        {e.title}
      </a>
      <p className="entry-meta">
        <span className="site">{e.site}</span>
        {e.mentions.map((m) =>
          m.url ? <a key={m.name} className="thread" href={m.url} target="_blank" rel="noopener">{m.name}</a> : <span key={m.name} className="thread">{m.name}</span>,
        )}
      </p>
    </li>
  );
}
