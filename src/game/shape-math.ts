/**
 * Shared polygon table + map-ratio math.
 * Used by the 3D shape engine, UV mapper, holographic HUD, and HTML5 labs.
 */

export type PolygonDef = {
  sides: number;
  triangles: number;
  angleSumDeg: number;
  interiorAngleDeg: number;
  name: string;
};

export const POLYGON_NAMES: Record<number, string> = {
  3: "Triangle",
  4: "Quad",
  5: "Pentagon",
  6: "Hexagon",
  7: "Heptagon",
  8: "Octagon",
  9: "Nonagon",
  10: "Decagon",
  12: "Dodecagon",
};

export function getPolygonMath(sides: number): PolygonDef {
  const n = Math.max(3, Math.floor(sides));
  const triangles = n - 2;
  const angleSumDeg = triangles * 180;
  return {
    sides: n,
    triangles,
    angleSumDeg,
    interiorAngleDeg: angleSumDeg / n,
    name: POLYGON_NAMES[n] ?? `${n}-gon`,
  };
}

/** Unit polygon, point-up, XY. */
export function polygonXY(sides: number, radius = 1, rotationRad = 0): { x: number; y: number }[] {
  const n = Math.max(3, Math.floor(sides));
  const step = (Math.PI * 2) / n;
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const a = i * step + rotationRad - Math.PI / 2;
    out.push({ x: Math.cos(a) * radius, y: Math.sin(a) * radius });
  }
  return out;
}

/** Morph between two regular polygons (automatic graphics). */
export function morphPolygonXY(sidesF: number, radius = 1, rotationRad = 0): { x: number; y: number }[] {
  const a = Math.max(3, Math.floor(sidesF));
  const t = Math.min(1, Math.max(0, sidesF - a));
  if (t < 1e-4) return polygonXY(a, radius, rotationRad);
  const b = a + 1;
  const samples = Math.max(a, b) * 4;
  const va = polygonXY(a, radius, rotationRad);
  const vb = polygonXY(b, radius, rotationRad);
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const u = i / samples;
    const pa = sampleLoop(va, u);
    const pb = sampleLoop(vb, u);
    out.push({ x: pa.x + (pb.x - pa.x) * t, y: pa.y + (pb.y - pa.y) * t });
  }
  return out;
}

function sampleLoop(verts: { x: number; y: number }[], u: number) {
  const n = verts.length;
  const f = ((u % 1) + 1) % 1 * n;
  const i = Math.floor(f);
  const t = f - i;
  const a = verts[i];
  const b = verts[(i + 1) % n];
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

export class MapRatioEngine {
  scaleFactor: number;
  constructor(mapRatio = 1) {
    this.scaleFactor = mapRatio < 1 && mapRatio > 0 ? 1 / mapRatio : mapRatio || 1;
  }
  worldToMap(dist: number) {
    return dist / this.scaleFactor;
  }
  mapToWorld(dist: number) {
    return dist * this.scaleFactor;
  }
  scaleByPercent(value: number, percent: number) {
    return value * (percent / 100);
  }
  offset(value: number, delta: number) {
    return value + delta;
  }
  transform(value: number, percent = 100, offset = 0) {
    return this.offset(this.scaleByPercent(value, percent), offset);
  }
}

/** Picture pixels → world radius, with % / + / −. */
export class PictureSizeMapper {
  ratio: MapRatioEngine;
  constructor(mapRatio = 1) {
    this.ratio = new MapRatioEngine(mapRatio);
  }
  pictureToWorldRadius(width: number, height: number, percent = 100, offset = 0) {
    const px = Math.max(1, Math.min(width, height));
    const base = px / 512;
    return this.ratio.transform(base, percent, offset);
  }
}

/** Circle vs convex polygon (SAT). Polygon in world XZ. */
export function circleHitsConvex(x: number, z: number, r: number, verts: { x: number; z: number }[]) {
  if (verts.length < 3) return false;
  let nearest = Infinity;
  for (let i = 0; i < verts.length; i++) {
    const a = verts[i];
    const b = verts[(i + 1) % verts.length];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const len = Math.hypot(ex, ez) || 1;
    const nx = -ez / len;
    const nz = ex / len;
    let minP = Infinity;
    let maxP = -Infinity;
    for (const v of verts) {
      const p = v.x * nx + v.z * nz;
      if (p < minP) minP = p;
      if (p > maxP) maxP = p;
    }
    const c = x * nx + z * nz;
    if (c + r < minP || c - r > maxP) return false;
    const d = Math.min(Math.abs(c - minP), Math.abs(c - maxP));
    if (d < nearest) nearest = d;
  }
  return true;
}

export function convexToAABB(
  verts: { x: number; z: number }[],
  y: number,
  h: number,
  id?: string,
) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const v of verts) {
    if (v.x < minX) minX = v.x;
    if (v.x > maxX) maxX = v.x;
    if (v.z < minZ) minZ = v.z;
    if (v.z > maxZ) maxZ = v.z;
  }
  return { minX, maxX, minY: y, maxY: y + h, minZ, maxZ, id };
}
