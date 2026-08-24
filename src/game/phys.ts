/** Engine 7 — spatial hash, capsule queries, swept projectiles, SAT depenetration. */

export const ENGINE = 7;

export type AABB = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  id?: string;
};

export class SpatialHash {
  cell: number;
  map = new Map<string, AABB[]>();
  all: AABB[] = [];

  constructor(cell = 8) {
    this.cell = cell;
  }

  clear() {
    this.map.clear();
    this.all = [];
  }

  insert(b: AABB) {
    this.all.push(b);
    const c = this.cell;
    const x0 = Math.floor(b.minX / c);
    const x1 = Math.floor(b.maxX / c);
    const z0 = Math.floor(b.minZ / c);
    const z1 = Math.floor(b.maxZ / c);
    for (let x = x0; x <= x1; x++) {
      for (let z = z0; z <= z1; z++) {
        const k = `${x},${z}`;
        let arr = this.map.get(k);
        if (!arr) {
          arr = [];
          this.map.set(k, arr);
        }
        arr.push(b);
      }
    }
  }

  rebuild(list: AABB[]) {
    this.map.clear();
    this.all = [];
    for (const b of list) this.insert(b);
  }

  query(x: number, z: number, r: number): AABB[] {
    const c = this.cell;
    const x0 = Math.floor((x - r) / c);
    const x1 = Math.floor((x + r) / c);
    const z0 = Math.floor((z - r) / c);
    const z1 = Math.floor((z + r) / c);
    const seen = new Set<AABB>();
    const out: AABB[] = [];
    for (let ix = x0; ix <= x1; ix++) {
      for (let iz = z0; iz <= z1; iz++) {
        const arr = this.map.get(`${ix},${iz}`);
        if (!arr) continue;
        for (const b of arr) {
          if (seen.has(b)) continue;
          seen.add(b);
          out.push(b);
        }
      }
    }
    return out;
  }

  querySegment(x0: number, z0: number, x1: number, z1: number, r: number): AABB[] {
    const mx = (x0 + x1) * 0.5;
    const mz = (z0 + z1) * 0.5;
    const span = Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0)) * 0.5 + r;
    return this.query(mx, mz, span);
  }
}

export function circleHitsAABB(x: number, z: number, r: number, b: AABB) {
  const cx = Math.max(b.minX, Math.min(x, b.maxX));
  const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
  const dx = x - cx;
  const dz = z - cz;
  return dx * dx + dz * dz < r * r;
}

/** Capsule (Y-up) vs AABB — body from y to y+h, radius r on XZ. */
export function capsuleHitsAABB(x: number, y: number, z: number, r: number, h: number, b: AABB) {
  const feet = y + 0.02;
  const head = y + h - 0.02;
  if (head <= b.minY || feet >= b.maxY) return false;
  return circleHitsAABB(x, z, r, b);
}

/** First hit t in [0,1] of a moving sphere vs an AABB, or null. */
export function sweepSphereAABB(
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  r: number,
  b: AABB,
): number | null {
  const minX = b.minX - r;
  const maxX = b.maxX + r;
  const minY = b.minY - r;
  const maxY = b.maxY + r;
  const minZ = b.minZ - r;
  const maxZ = b.maxZ + r;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dz = z1 - z0;
  let tmin = 0;
  let tmax = 1;
  const slabs: [number, number, number, number][] = [
    [minX, maxX, x0, dx],
    [minY, maxY, y0, dy],
    [minZ, maxZ, z0, dz],
  ];
  for (const [mn, mx, p, d] of slabs) {
    if (Math.abs(d) < 1e-8) {
      if (p < mn || p > mx) return null;
      continue;
    }
    let t1 = (mn - p) / d;
    let t2 = (mx - p) / d;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  return tmin;
}

export function earliestSweep(
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
  r: number,
  boxes: AABB[],
  skip?: (b: AABB) => boolean,
): number {
  let tBest = 1;
  for (const b of boxes) {
    if (skip?.(b)) continue;
    const t = sweepSphereAABB(x0, y0, z0, x1, y1, z1, r, b);
    if (t == null) continue;
    if (t < 0.002) continue;
    if (t < tBest) tBest = Math.max(0, t - 0.002);
  }
  return tBest;
}

/** Push a circle out of overlapping AABBs along the axis of least penetration. */
export function depenetrateCircle(x: number, z: number, r: number, boxes: AABB[], skip?: (b: AABB) => boolean) {
  let px = x;
  let pz = z;
  for (const b of boxes) {
    if (skip?.(b)) continue;
    if (!circleHitsAABB(px, pz, r, b)) continue;
    const cx = Math.max(b.minX, Math.min(px, b.maxX));
    const cz = Math.max(b.minZ, Math.min(pz, b.maxZ));
    let dx = px - cx;
    let dz = pz - cz;
    const d = Math.hypot(dx, dz);
    if (d < 1e-6) {
      const left = px - (b.minX - r);
      const right = b.maxX + r - px;
      const near = b.minZ - r - pz;
      const far = b.maxZ + r - pz;
      const m = Math.min(left, right, Math.abs(near), far);
      if (m === left) px = b.minX - r;
      else if (m === right) px = b.maxX + r;
      else if (m === Math.abs(near)) pz = b.minZ - r;
      else pz = b.maxZ + r;
      continue;
    }
    const push = r - d + 0.002;
    px += (dx / d) * push;
    pz += (dz / d) * push;
  }
  return { x: px, z: pz };
}

export function isWallBox(b: AABB) {
  if (b.id === "ground") return false;
  return b.maxY - b.minY > 0.72;
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
