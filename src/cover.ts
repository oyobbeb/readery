// A post's cover: a small still life of industrial objects (blocks, cylinders, spheres, cones) standing on a tinted
// tile, drawn as SVG at build time. Everything comes from the post's slug, so a post always gets the same picture and
// no image file or generator service is involved.

type Palette = { ground: string; floor: string; objects: [string, string, string] };

// Warm neutrals and soft field colours (Anthropic's clay, cactus, iris, oat, fig; Toss's pale sky), one per cover.
const PALETTES: Palette[] = [
  { ground: "#f3e4dc", floor: "#ead3c7", objects: ["#d97757", "#e3dacc", "#3d3d3a"] },
  { ground: "#e3ede8", floor: "#d2e1da", objects: ["#7fa79a", "#f0eee6", "#d97757"] },
  { ground: "#e9e7fb", floor: "#dbd7f6", objects: ["#6f61c8", "#faf9f5", "#d97757"] },
  { ground: "#ece6dc", floor: "#e0d7c9", objects: ["#b0aea5", "#d97757", "#3d3d3a"] },
  { ground: "#f4e4ea", floor: "#ead2db", objects: ["#c46686", "#f0eee6", "#5e5d59"] },
  { ground: "#e5effd", floor: "#d3e3fb", objects: ["#4b8df0", "#faf9f5", "#d97757"] },
];

type Kind = "box" | "cylinder" | "sphere" | "cone";
const KINDS: Kind[] = ["box", "cylinder", "sphere", "cone"];

// FNV-1a over the slug, then mulberry32: small, stable across Node versions, and plenty for picking shapes.
function seeded(text: string) {
  let h = 0x811c9dc5;
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0)!, 0x01000193);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mix(hex: string, toward: "#ffffff" | "#000000", amount: number) {
  const a = parseInt(hex.slice(1), 16);
  const b = parseInt(toward.slice(1), 16);
  const ch = (shift: number) => Math.round(((a >> shift) & 255) * (1 - amount) + ((b >> shift) & 255) * amount);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, "0")}`;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

// Each shape stands on the floor line at (cx, base) with width w; it returns its SVG and `rest`, the y of the middle
// of its top face, where another object can sit.
function shape(kind: Kind, cx: number, base: number, w: number, color: string, id: string, rand: () => number) {
  const light = mix(color, "#ffffff", 0.35);
  const dark = mix(color, "#000000", 0.28);
  const grad = `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${light}"/><stop offset="0.55" stop-color="${color}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`;
  if (kind === "box") {
    const h = w * (0.55 + rand() * 0.6);
    const d = w * 0.28; // the top face's depth on screen
    const x0 = cx - w / 2;
    const top = base - h;
    const left = `M${r1(x0)} ${r1(top)}h${r1(w * 0.6)}v${r1(h)}h${r1(-w * 0.6)}z`;
    const right = `M${r1(x0 + w * 0.6)} ${r1(top)}l${r1(w * 0.4)} ${r1(-d * 0.6)}v${r1(h)}l${r1(-w * 0.4)} ${r1(d * 0.6)}z`;
    const lid = `M${r1(x0)} ${r1(top)}l${r1(w * 0.4)} ${r1(-d * 0.6)}h${r1(w * 0.6)}l${r1(-w * 0.4)} ${r1(d * 0.6)}z`;
    return {
      svg: `<path d="${left}" fill="${color}"/><path d="${right}" fill="${dark}"/><path d="${lid}" fill="${light}"/>`,
      rest: top - d * 0.3,
      defs: "",
    };
  }
  if (kind === "cylinder") {
    const h = w * (0.4 + rand() * 0.9);
    const ry = w * 0.16;
    const x0 = cx - w / 2;
    const top = base - h;
    return {
      svg:
        `<path d="M${r1(x0)} ${r1(top)}v${r1(h)}a${r1(w / 2)} ${r1(ry)} 0 0 0 ${r1(w)} 0v${r1(-h)}z" fill="url(#${id})"/>` +
        `<ellipse cx="${r1(cx)}" cy="${r1(top)}" rx="${r1(w / 2)}" ry="${r1(ry)}" fill="${light}"/>`,
      rest: top,
      defs: grad,
    };
  }
  if (kind === "sphere") {
    const r = w / 2;
    const cy = base - r;
    return {
      svg: `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="url(#${id})"/>`,
      rest: cy - r,
      defs: `<radialGradient id="${id}" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="${mix(color, "#ffffff", 0.55)}"/><stop offset="0.5" stop-color="${color}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`,
    };
  }
  const h = w * (0.8 + rand() * 0.5);
  const ry = w * 0.14;
  return {
    svg: `<path d="M${r1(cx - w / 2)} ${r1(base)}L${r1(cx)} ${r1(base - h)}L${r1(cx + w / 2)} ${r1(base)}a${r1(w / 2)} ${r1(ry)} 0 0 1 ${r1(-w)} 0z" fill="url(#${id})"/>`,
    rest: base - h,
    defs: grad,
  };
}

/** The cover for a slug as an SVG string. `id` keeps gradient ids unique when several covers share a page. */
export function coverSvg(slug: string, { width = 800, height = 450, id = slug } = {}): string {
  const rand = seeded(slug);
  const pick = <T,>(xs: readonly T[]) => xs[Math.floor(rand() * xs.length)];
  const palette = pick(PALETTES);
  const key = id.replace(/[^a-z0-9]/gi, "").slice(0, 24) || "c";

  const floor = height * (0.7 + rand() * 0.06);
  const count = 2 + Math.floor(rand() * 2);
  const unit = width / (count + 1.6);
  const defs: string[] = [];
  const shadows: string[] = [];
  const bodies: string[] = [];

  for (let i = 0; i < count; i++) {
    const kind = pick(KINDS);
    const w = unit * (0.55 + rand() * 0.5);
    const cx = width / 2 + (i - (count - 1) / 2) * unit * (0.95 + rand() * 0.2);
    const color = palette.objects[i % 3];
    const s = shape(kind, cx, floor, w, color, `${key}${i}`, rand);
    defs.push(s.defs);
    shadows.push(`<ellipse cx="${r1(cx + w * 0.12)}" cy="${r1(floor + 2)}" rx="${r1(w * 0.62)}" ry="${r1(w * 0.12)}"/>`);
    bodies.push(s.svg);
    // Sometimes a small sphere rests on a block or a cylinder, the way objects get stacked on a desk.
    if ((kind === "box" || kind === "cylinder") && rand() < 0.45) {
      const small = w * 0.42;
      const top = shape("sphere", cx, s.rest + small * 0.1, small, palette.objects[(i + 1) % 3], `${key}${i}s`, rand);
      defs.push(top.defs);
      bodies.push(top.svg);
    }
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">` +
    `<defs>${defs.join("")}<filter id="${key}blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="${r1(width / 160)}"/></filter></defs>` +
    `<rect width="${width}" height="${height}" fill="${palette.ground}"/>` +
    `<rect y="${r1(floor)}" width="${width}" height="${r1(height - floor)}" fill="${palette.floor}"/>` +
    `<g fill="#000" opacity="0.14" filter="url(#${key}blur)">${shadows.join("")}</g>` +
    bodies.join("") +
    `</svg>`
  );
}
