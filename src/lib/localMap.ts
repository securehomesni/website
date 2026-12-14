/**
 * Shapes for the small local map on location pages: a close-up of one town, the nearby towns
 * that have coordinates in src/data/geo.ts, and our base in Belfast. Rendered by LocalMap.astro.
 */
import { towns, outline, loughs } from '../data/geo';

type Pt = [number, number];
const K = 450;
const COS = Math.cos((54.6 * Math.PI) / 180);
const project = ([lon, lat]: Pt): Pt => [(lon + 8.25) * COS * K, (55.3 - lat) * K];

// Smoothed closed path (Catmull-Rom), matching the big areas map
function toPath(points: Pt[]): string {
  const p = points.map(project);
  const n = p.length;
  const at = (i: number) => p[(i + n) % n];
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}

export interface LocalMarker {
  name: string;
  x: number;
  y: number;
  kind: 'here' | 'nearby' | 'base';
  /** Where the label goes, picked so labels don't overlap each other or the markers */
  label: { x: number; y: number; anchor: 'start' | 'middle' | 'end' };
}

type Box = { x0: number; x1: number; y0: number; y1: number };
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

/** Text size for a marker, given 1% of the map's width */
export const fontSize = (kind: LocalMarker['kind'], u: number) => (kind === 'here' ? u * 4.6 : u * 3.4);
/** Marker radius, given 1% of the map's width */
export const radius = (kind: LocalMarker['kind'], u: number) => (kind === 'here' ? u * 2.4 : kind === 'base' ? u * 2.6 : u * 1.2);

// Place each label beside its marker: right, left, above or below, whichever is free first
function placeLabels(points: { name: string; x: number; y: number; kind: LocalMarker['kind'] }[], u: number) {
  const taken: Box[] = points.map((p) => {
    const r = radius(p.kind, u) + u * 0.6;
    return { x0: p.x - r, x1: p.x + r, y0: p.y - r, y1: p.y + r };
  });
  return points.map((p) => {
    const fs = fontSize(p.kind, u);
    const tw = p.name.length * fs * 0.56;
    const gap = radius(p.kind, u) + (p.kind === 'base' ? u * 2.2 : u * 1.4);
    const options = [
      { x: p.x + gap, y: p.y + fs * 0.35, anchor: 'start' as const, box: { x0: p.x + gap, x1: p.x + gap + tw, y0: p.y - fs * 0.6, y1: p.y + fs * 0.5 } },
      { x: p.x - gap, y: p.y + fs * 0.35, anchor: 'end' as const, box: { x0: p.x - gap - tw, x1: p.x - gap, y0: p.y - fs * 0.6, y1: p.y + fs * 0.5 } },
      { x: p.x, y: p.y - gap - fs * 0.2, anchor: 'middle' as const, box: { x0: p.x - tw / 2, x1: p.x + tw / 2, y0: p.y - gap - fs, y1: p.y - gap } },
      { x: p.x, y: p.y + gap + fs * 0.8, anchor: 'middle' as const, box: { x0: p.x - tw / 2, x1: p.x + tw / 2, y0: p.y + gap, y1: p.y + gap + fs } },
    ];
    const pick = options.find((o) => !taken.some((t) => overlaps(t, o.box))) ?? options[0];
    taken.push(pick.box);
    return { x: +pick.x.toFixed(1), y: +pick.y.toFixed(1), anchor: pick.anchor, box: pick.box };
  });
}

export function localMap(town: string, nearby: string[], base = 'Belfast') {
  if (!towns[town]) return null;
  const here = project(towns[town]);
  // The town first, then the others nearest first, so the closest get the best label spots
  const names = [town, ...nearby, base]
    .filter((n, i, all) => towns[n] && all.indexOf(n) === i)
    .sort((a, b) => (a === town ? -1 : b === town ? 1 : 0) || dist(a) - dist(b));
  function dist(n: string) {
    const [x, y] = project(towns[n]);
    return Math.hypot(x - here[0], y - here[1]);
  }
  const points = names.map((name) => {
    const [x, y] = project(towns[name]);
    const kind: LocalMarker['kind'] = name === town ? 'here' : name === base ? 'base' : 'nearby';
    return { name, x: +x.toFixed(1), y: +y.toFixed(1), kind };
  });

  // Frame the towns and their labels in a 4:3 box. Text size depends on the box, so settle it in a few passes.
  const xs = points.map((m) => m.x);
  const ys = points.map((m) => m.y);
  let w = Math.max(Math.max(...xs) - Math.min(...xs), ((Math.max(...ys) - Math.min(...ys)) * 4) / 3, 60) * 1.5;
  let labels = placeLabels(points, w / 100);
  let box: Box = { x0: 0, x1: 0, y0: 0, y1: 0 };
  for (let pass = 0; pass < 5; pass++) {
    labels = placeLabels(points, w / 100);
    const boxes = [...labels.map((l) => l.box), ...points.map((p) => ({ x0: p.x - w / 20, x1: p.x + w / 20, y0: p.y - w / 20, y1: p.y + w / 20 }))];
    box = {
      x0: Math.min(...boxes.map((b) => b.x0)),
      x1: Math.max(...boxes.map((b) => b.x1)),
      y0: Math.min(...boxes.map((b) => b.y0)),
      y1: Math.max(...boxes.map((b) => b.y1)),
    };
    w = Math.max(box.x1 - box.x0, ((box.y1 - box.y0) * 4) / 3) * 1.08;
  }
  labels = placeLabels(points, w / 100);
  const markers: LocalMarker[] = points.map((p, i) => ({ ...p, label: { x: labels[i].x, y: labels[i].y, anchor: labels[i].anchor } }));
  const h = (w * 3) / 4;
  const cx = (box.x0 + box.x1) / 2;
  const cy = (box.y0 + box.y1) / 2;

  return {
    viewBox: `${(cx - w / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`,
    unit: w / 100, // 1% of the map's width, for sizing markers and text
    land: toPath(outline),
    water: loughs.map(toPath),
    markers,
  };
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/**
 * The local map as an SVG string: a navy map with the town highlighted in green, rings around it,
 * a dashed route from our base and the nearby towns we cover. Used by LocalMap.astro.
 */
export function localMapSvg(town: string, nearby: string[], base = 'Belfast'): string | null {
  const map = localMap(town, nearby, base);
  if (!map) return null;
  const u = map.unit;
  const f = (n: number) => +n.toFixed(2);
  const here = map.markers.find((m) => m.kind === 'here')!;
  const home = map.markers.find((m) => m.kind === 'base');
  const others = map.markers.filter((m) => m.kind !== 'here').map((m) => m.name);
  const description = `Map of ${town}${others.length ? ` and nearby areas we cover: ${others.join(', ')}` : ''}.${home ? ` We're based in ${base}.` : ''}`;

  const out: string[] = [];
  out.push(`<svg viewBox="${map.viewBox}" class="block h-auto w-full" role="img" aria-label="${esc(description)}">`);
  // Sea, land and loughs
  out.push(`<rect x="-5000" y="-5000" width="10000" height="10000" fill="#0c1825"/>`);
  out.push(`<path d="${map.land}" fill="#183049" stroke="#2f4d6c" stroke-width="${f(u * 0.45)}" stroke-linejoin="round"/>`);
  for (const d of map.water) out.push(`<path d="${d}" fill="#0c1825" stroke="#2f4d6c" stroke-width="${f(u * 0.4)}" stroke-linejoin="round"/>`);

  // Rings around the town
  for (const [r, o] of [[14, 0.5], [26, 0.3], [38, 0.18]] as const) {
    out.push(`<circle cx="${here.x}" cy="${here.y}" r="${f(u * r)}" fill="none" stroke="#6fd9aa" stroke-opacity="${o}" stroke-width="${f(u * 0.35)}" stroke-dasharray="${f(u * 1.2)} ${f(u * 1)}"/>`);
  }

  // Dashed route from our base to the town, gently curved
  if (home) {
    const mx = (home.x + here.x) / 2;
    const my = (home.y + here.y) / 2;
    const dx = here.x - home.x;
    const dy = here.y - home.y;
    const cx = mx - dy * 0.18;
    const cy = my + dx * 0.18;
    out.push(`<path d="M${home.x} ${home.y}Q${f(cx)} ${f(cy)} ${here.x} ${here.y}" fill="none" stroke="#6fd9aa" stroke-width="${f(u * 0.55)}" stroke-dasharray="${f(u * 1.4)} ${f(u * 1.1)}" stroke-linecap="round"/>`);
  }

  for (const m of map.markers) {
    if (m.kind === 'here') {
      out.push(`<circle cx="${m.x}" cy="${m.y}" r="${f(u * 5)}" fill="#16835d" fill-opacity="0.3"/>`);
      out.push(`<circle cx="${m.x}" cy="${m.y}" r="${f(radius('here', u))}" fill="#16835d" stroke="#ffffff" stroke-width="${f(u * 0.6)}"/>`);
    } else if (m.kind === 'base') {
      // Our base: a small house badge
      const s = u * 2.6;
      out.push(`<rect x="${f(m.x - s)}" y="${f(m.y - s)}" width="${f(s * 2)}" height="${f(s * 2)}" rx="${f(u * 0.7)}" fill="#6fd9aa"/>`);
      out.push(`<path d="M${f(m.x - s * 0.55)} ${f(m.y + s * 0.5)}V${f(m.y - s * 0.05)}L${f(m.x)} ${f(m.y - s * 0.55)}L${f(m.x + s * 0.55)} ${f(m.y - s * 0.05)}V${f(m.y + s * 0.5)}Z" fill="#0c1825"/>`);
    } else {
      out.push(`<circle cx="${m.x}" cy="${m.y}" r="${f(radius('nearby', u))}" fill="#f5f6f2"/>`);
    }
    const weight = m.kind === 'here' ? 700 : 600;
    const fill = m.kind === 'nearby' ? '#d9dfe5' : '#ffffff';
    out.push(
      `<text x="${m.label.x}" y="${m.label.y}" text-anchor="${m.label.anchor}" font-size="${f(fontSize(m.kind, u))}" font-weight="${weight}" fill="${fill}" paint-order="stroke" stroke="#0c1825" stroke-width="${f(u * 0.9)}" stroke-linejoin="round">${esc(m.name)}</text>`,
    );
  }
  out.push('</svg>');
  return out.join('');
}
