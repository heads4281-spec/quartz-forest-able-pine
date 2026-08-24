import type { AABB } from "./phys";

const CELL = 4;
const ORIGIN = -128;
const SIZE = 64;

function ix(x: number) {
  return Math.max(0, Math.min(SIZE - 1, Math.floor((x - ORIGIN) / CELL)));
}

function iz(z: number) {
  return Math.max(0, Math.min(SIZE - 1, Math.floor((z - ORIGIN) / CELL)));
}

function key(x: number, z: number) {
  return z * SIZE + x;
}

/** Flow-field nav: one BFS from the player, all enemies follow the gradient. */
export class FlowNav {
  blocked = new Uint8Array(SIZE * SIZE);
  dist = new Int16Array(SIZE * SIZE);
  dirX = new Float32Array(SIZE * SIZE);
  dirZ = new Float32Array(SIZE * SIZE);
  private dirty = true;
  private lastPx = 9999;
  private lastPz = 9999;
  private cool = 0;

  rebuild(colliders: AABB[]) {
    this.blocked.fill(0);
    for (const b of colliders) {
      if (b.maxY < 0.8 || b.minY > 2.2) continue;
      const x0 = ix(b.minX);
      const x1 = ix(b.maxX);
      const z0 = iz(b.minZ);
      const z1 = iz(b.maxZ);
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) this.blocked[key(x, z)] = 1;
      }
    }
    this.dirty = true;
  }

  tick(dt: number, px: number, pz: number) {
    this.cool -= dt;
    if (this.cool > 0 && Math.hypot(px - this.lastPx, pz - this.lastPz) < 3 && !this.dirty) return;
    this.cool = 0.45;
    this.lastPx = px;
    this.lastPz = pz;
    this.dirty = false;
    this.bake(px, pz);
  }

  private bake(px: number, pz: number) {
    const dist = this.dist;
    dist.fill(32767);
    const gx = ix(px);
    const gz = iz(pz);
    const q = new Int32Array(SIZE * SIZE);
    let head = 0;
    let tail = 0;
    const start = key(gx, gz);
    dist[start] = 0;
    q[tail++] = start;
    const blocked = this.blocked;
    while (head < tail) {
      const cur = q[head++];
      const d = dist[cur] + 1;
      const cx = cur % SIZE;
      const cz = (cur / SIZE) | 0;
      for (let i = 0; i < 8; i++) {
        const ox = i === 0 || i === 4 || i === 5 ? -1 : i === 1 || i === 6 || i === 7 ? 1 : 0;
        const oz = i === 2 || i === 4 || i === 7 ? -1 : i === 3 || i === 5 || i === 6 ? 1 : 0;
        const nx = cx + ox;
        const nz = cz + oz;
        if (nx < 0 || nz < 0 || nx >= SIZE || nz >= SIZE) continue;
        if (ox !== 0 && oz !== 0) {
          if (blocked[key(cx + ox, cz)] || blocked[key(cx, cz + oz)]) continue;
        }
        const nk = key(nx, nz);
        if (blocked[nk] && nk !== start) continue;
        if (dist[nk] <= d) continue;
        dist[nk] = d;
        q[tail++] = nk;
      }
    }
    const dirX = this.dirX;
    const dirZ = this.dirZ;
    dirX.fill(0);
    dirZ.fill(0);
    for (let z = 0; z < SIZE; z++) {
      for (let x = 0; x < SIZE; x++) {
        const k = key(x, z);
        if (blocked[k]) continue;
        let best = dist[k];
        let bx = 0;
        let bz = 0;
        for (let i = 0; i < 8; i++) {
          const ox = i === 0 || i === 4 || i === 5 ? -1 : i === 1 || i === 6 || i === 7 ? 1 : 0;
          const oz = i === 2 || i === 4 || i === 7 ? -1 : i === 3 || i === 5 || i === 6 ? 1 : 0;
          const nx = x + ox;
          const nz = z + oz;
          if (nx < 0 || nz < 0 || nx >= SIZE || nz >= SIZE) continue;
          const nd = dist[key(nx, nz)];
          if (nd < best) {
            best = nd;
            bx = ox;
            bz = oz;
          }
        }
        const len = Math.hypot(bx, bz) || 1;
        dirX[k] = bx / len;
        dirZ[k] = bz / len;
      }
    }
  }

  dir(x: number, z: number): { x: number; z: number } {
    const k = key(ix(x), iz(z));
    return { x: this.dirX[k] ?? 0, z: this.dirZ[k] ?? 0 };
  }

  blockedAt(x: number, z: number) {
    return this.blocked[key(ix(x), iz(z))] === 1;
  }
}
