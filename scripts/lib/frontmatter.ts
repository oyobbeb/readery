// The front matter of a draft file: a `---` block of `key: value` lines, then the Markdown body.
// ponytail: flat string values only; a YAML parser comes when a field needs more.
export type FrontMatter = { data: Record<string, string>; body: string };

export function parse(text: string): FrontMatter {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!m) return { data: {}, body: text };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return { data, body: m[2] };
}

export const stringify = (data: Record<string, string>, body: string) =>
  `---\n${Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n")}\n---\n${body}`;
