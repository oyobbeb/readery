// When the work behind a post happened, as written in its front matter: "2026-07" or "2026-07~2026-09".
// The publish date stays the real one; this is shown next to it as "2026년 7~9월의 작업".
export type Period = { start: string; end: string };

const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/;

export function parsePeriod(text: string | undefined | null): Period | undefined {
  if (!text) return undefined;
  const [start, end = start] = text.split("~").map((s) => s.trim());
  if (!MONTH.test(start) || !MONTH.test(end) || end < start) throw new Error(`period must be YYYY-MM or YYYY-MM~YYYY-MM: ${text}`);
  return { start, end };
}

export function periodLabel({ start, end }: Period): string {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);
  if (start === end) return `${sy}년 ${sm}월`;
  if (sy === ey) return `${sy}년 ${sm}~${em}월`;
  return `${sy}년 ${sm}월~${ey}년 ${em}월`;
}
