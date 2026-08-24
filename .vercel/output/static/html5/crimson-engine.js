/**
 * CRIMSON SOVEREIGN — HTML5 Shape + Holographic Engine
 * Canvas 2D, rAF, polygon table, map ratio, spatial hash, swept circle vs AABB.
 * Shared by holographic-atlas, shape-engine, collision-lab.
 */
(function (root) {
  "use strict";

  const NAMES = {
    3: "Triangle", 4: "Quad", 5: "Pentagon", 6: "Hexagon",
    7: "Heptagon", 8: "Octagon", 9: "Nonagon", 10: "Decagon", 12: "Dodecagon",
  };

  function polygonMath(sides) {
    const n = Math.max(3, sides | 0);
    const triangles = n - 2;
    return { sides: n, triangles, angleSumDeg: triangles * 180, interiorAngleDeg: (triangles * 180) / n, name: NAMES[n] || n + "-gon" };
  }

  function verts(sides, r, rot) {
    const n = Math.max(3, Math.floor(sides));
    const out = [];
    const step = (Math.PI * 2) / n;
    for (let i = 0; i < n; i++) {
      const a = i * step + (rot || 0) - Math.PI / 2;
      out.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
    }
    return out;
  }

  function morph(sidesF, r, rot) {
    const a = Math.max(3, Math.floor(sidesF));
    const t = Math.min(1, Math.max(0, sidesF - a));
    if (t < 1e-4) return verts(a, r, rot);
    const va = verts(a, r, rot);
    const vb = verts(a + 1, r, rot);
    const samples = Math.max(va.length, vb.length) * 3;
    const out = [];
    const samp = (arr, u) => {
      const n = arr.length;
      const f = (((u % 1) + 1) % 1) * n;
      const i = f | 0;
      const k = f - i;
      const p = arr[i];
      const q = arr[(i + 1) % n];
      return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k };
    };
    for (let i = 0; i < samples; i++) {
      const u = i / samples;
      const p = samp(va, u);
      const q = samp(vb, u);
      out.push({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t });
    }
    return out;
  }

  class SpatialHash {
    constructor(cell) {
      this.cell = cell || 16;
      this.map = new Map();
      this.all = [];
    }
    rebuild(list) {
      this.map.clear();
      this.all = list;
      const c = this.cell;
      for (const b of list) {
        const x0 = Math.floor(b.minX / c);
        const x1 = Math.floor(b.maxX / c);
        const z0 = Math.floor(b.minZ / c);
        const z1 = Math.floor(b.maxZ / c);
        for (let x = x0; x <= x1; x++) {
          for (let z = z0; z <= z1; z++) {
            const k = x + "," + z;
            let arr = this.map.get(k);
            if (!arr) { arr = []; this.map.set(k, arr); }
            arr.push(b);
          }
        }
      }
    }
    query(x, z, r) {
      const c = this.cell;
      const seen = new Set();
      const out = [];
      const x0 = Math.floor((x - r) / c);
      const x1 = Math.floor((x + r) / c);
      const z0 = Math.floor((z - r) / c);
      const z1 = Math.floor((z + r) / c);
      for (let ix = x0; ix <= x1; ix++) {
        for (let iz = z0; iz <= z1; iz++) {
          const arr = this.map.get(ix + "," + iz);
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
  }

  function circleHitsAABB(x, z, r, b) {
    const cx = Math.max(b.minX, Math.min(x, b.maxX));
    const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
    const dx = x - cx;
    const dz = z - cz;
    return dx * dx + dz * dz < r * r;
  }

  function depenetrate(x, z, r, boxes) {
    let px = x, pz = z;
    for (const b of boxes) {
      if (!circleHitsAABB(px, pz, r, b)) continue;
      const cx = Math.max(b.minX, Math.min(px, b.maxX));
      const cz = Math.max(b.minZ, Math.min(pz, b.maxZ));
      let dx = px - cx, dz = pz - cz;
      const d = Math.hypot(dx, dz);
      if (d < 1e-6) {
        px = b.maxX + r + 0.01;
        continue;
      }
      const push = r - d + 0.01;
      px += (dx / d) * push;
      pz += (dz / d) * push;
    }
    return { x: px, z: pz };
  }

  function sweepAABB(x0, z0, x1, z1, r, b) {
    const minX = b.minX - r, maxX = b.maxX + r, minZ = b.minZ - r, maxZ = b.maxZ + r;
    const dx = x1 - x0, dz = z1 - z0;
    let tmin = 0, tmax = 1;
    const slabs = [[minX, maxX, x0, dx], [minZ, maxZ, z0, dz]];
    for (const [mn, mx, p, d] of slabs) {
      if (Math.abs(d) < 1e-8) {
        if (p < mn || p > mx) return null;
        continue;
      }
      let t1 = (mn - p) / d, t2 = (mx - p) / d;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
    return tmin;
  }

  const ZONES = [
    { id: "threshold", x: 0, z: 68, r: 10, label: "Threshold", extra: false, sides: 4 },
    { id: "vaelith", x: 0, z: -82, r: 12, label: "Vaelith", extra: false, sides: 5 },
    { id: "rynara", x: -78, z: 0, r: 11, label: "Rynara", extra: false, sides: 6 },
    { id: "sanguara", x: 80, z: 4, r: 11, label: "Sanguara", extra: false, sides: 6 },
    { id: "nyxara", x: -52, z: -52, r: 10, label: "Nyxara", extra: false, sides: 7 },
    { id: "palace", x: 0, z: -8, r: 14, label: "Palace", extra: false, sides: 7 },
    { id: "gate", x: 0, z: 22, r: 8, label: "Gate", extra: false, sides: 8 },
    { id: "kaelith", x: 78, z: 68, r: 10, label: "Kaelith Forge", extra: true, sides: 6 },
    { id: "vespera", x: -78, z: 68, r: 10, label: "Vespera Hollow", extra: true, sides: 5 },
    { id: "ankh-spire", x: 78, z: -72, r: 10, label: "Ankh Spire", extra: true, sides: 8 },
  ];

  class CrimsonEngine {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.opts = opts || {};
      this.scale = 1;
      this.ox = 0;
      this.oy = 0;
      this.drag = false;
      this.lx = 0;
      this.ly = 0;
      this.sel = null;
      this.t0 = 0;
      this.running = true;
      this.mode = this.opts.mode || "atlas";
      this.shapes = [];
      this.actors = [];
      this.hash = new SpatialHash(24);
      this.percent = 100;
      this.offset = 0;
      this.ratio = 1;
      this.onPick = this.opts.onPick || null;
      this._bind();
      this.resize();
      this._seedShapes();
      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    _bind() {
      const c = this.canvas;
      window.addEventListener("resize", () => this.resize());
      c.addEventListener("pointerdown", (e) => {
        this.drag = true;
        this.lx = e.clientX;
        this.ly = e.clientY;
        c.setPointerCapture(e.pointerId);
        const hit = this.hitAt(e.clientX, e.clientY);
        if (hit) {
          this.sel = hit.id;
          if (this.onPick) this.onPick(hit);
        }
      });
      c.addEventListener("pointermove", (e) => {
        if (!this.drag) return;
        this.ox += e.clientX - this.lx;
        this.oy += e.clientY - this.ly;
        this.lx = e.clientX;
        this.ly = e.clientY;
      });
      c.addEventListener("pointerup", () => { this.drag = false; });
      c.addEventListener("wheel", (e) => {
        e.preventDefault();
        const next = Math.min(3.2, Math.max(0.35, this.scale * (e.deltaY < 0 ? 1.08 : 0.92)));
        this.scale = next;
      }, { passive: false });
    }

    resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      this.W = this.canvas.width = Math.max(1, window.innerWidth * dpr);
      this.H = this.canvas.height = Math.max(1, window.innerHeight * dpr);
    }

    worldToScreen(x, z) {
      const nx = (x + 110) / 220;
      const ny = (z + 110) / 220;
      return {
        x: this.W * 0.5 + (nx - 0.5) * 900 * this.scale + this.ox,
        y: this.H * 0.55 + (ny - 0.5) * 700 * this.scale * 0.62 + this.oy,
      };
    }

    hitAt(clientX, clientY) {
      const r = this.canvas.getBoundingClientRect();
      const sx = ((clientX - r.left) / r.width) * this.W;
      const sy = ((clientY - r.top) / r.height) * this.H;
      let best = null;
      let d0 = 48 * (this.canvas.width / Math.max(1, r.width));
      for (const z of ZONES) {
        const p = this.worldToScreen(z.x, z.z);
        const d = Math.hypot(p.x - sx, p.y - sy);
        if (d < d0) { d0 = d; best = z; }
      }
      return best;
    }

    _seedShapes() {
      this.shapes = ZONES.map((z, i) => ({
        id: z.id,
        sides: z.sides,
        sidesF: z.sides,
        worldX: z.x,
        worldZ: z.z,
        radius: 18 + (z.extra ? 4 : 0),
        extra: z.extra,
        label: z.label,
        phase: i * 0.7,
      }));
      this.actors = [];
      if (this.mode === "collision") {
        for (let i = 0; i < 7; i++) {
          this.actors.push({
            x: (Math.random() - 0.5) * 160,
            z: (Math.random() - 0.5) * 160,
            vx: (Math.random() - 0.5) * 38,
            vz: (Math.random() - 0.5) * 38,
            r: 3.2,
          });
        }
      }
    }

    setPercent(p) { this.percent = p; }
    setOffset(o) { this.offset = o; }

    reset() {
      this.scale = 1;
      this.ox = 0;
      this.oy = 0;
      this.sel = null;
    }

    _boxes() {
      const boxes = [];
      for (const s of this.shapes) {
        const rad = (s.radius * this.percent) / 100 + this.offset;
        const wr = rad * 0.22;
        boxes.push({
          id: s.id,
          minX: s.worldX - wr,
          maxX: s.worldX + wr,
          minY: 0,
          maxY: 2,
          minZ: s.worldZ - wr,
          maxZ: s.worldZ + wr,
        });
      }
      this.hash.rebuild(boxes);
      return boxes;
    }

    loop(now) {
      if (!this.running) return;
      const t = now;
      const dt = Math.min(0.05, this.t0 ? (now - this.t0) / 1000 : 0.016);
      this.t0 = now;
      this.update(dt, t);
      this.draw(t);
      requestAnimationFrame(this.loop);
    }

    update(dt, t) {
      for (const s of this.shapes) {
        s.sidesF = s.sides + 0.5 + Math.sin(t * 0.0007 + s.phase) * 0.5;
      }
      if (this.mode !== "collision") return;
      const boxes = this._boxes();
      for (const a of this.actors) {
        let nx = a.x + a.vx * dt;
        let nz = a.z + a.vz * dt;
        const near = this.hash.query((a.x + nx) * 0.5, (a.z + nz) * 0.5, a.r + 12);
        let tBest = 1;
        for (const b of near) {
          const hit = sweepAABB(a.x, a.z, nx, nz, a.r, b);
          if (hit != null && hit < tBest && hit > 0.002) tBest = hit;
        }
        if (tBest < 1) {
          nx = a.x + (nx - a.x) * tBest;
          nz = a.z + (nz - a.z) * tBest;
          a.vx *= -1;
          a.vz *= -1;
        }
        const p = depenetrate(nx, nz, a.r, this.hash.query(nx, nz, a.r + 8));
        a.x = p.x;
        a.z = p.z;
        if (a.x < -110 || a.x > 110) a.vx *= -1;
        if (a.z < -110 || a.z > 110) a.vz *= -1;
      }
    }

    draw(t) {
      const ctx = this.ctx;
      const W = this.W, H = this.H;
      ctx.fillStyle = "#050010";
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(W * 0.5, H * 0.58);
      ctx.scale(1, 0.62);
      ctx.rotate((-8 * Math.PI) / 180);
      ctx.translate(-W * 0.5, -H * 0.5);

      ctx.strokeStyle = "rgba(255,0,51,0.12)";
      ctx.lineWidth = 1;
      const step = Math.max(18, (W / 22) | 0);
      for (let x = 0; x <= W; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y <= H; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(196,30,58,0.85)";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#ff0033";
      ctx.shadowBlur = 14;
      ctx.strokeRect(W * 0.04, H * 0.04, W * 0.92, H * 0.92);
      ctx.shadowBlur = 0;

      const pulse = 0.45 + Math.sin(t * 0.004) * 0.12;
      for (const s of this.shapes) {
        const p = this.worldToScreen(s.worldX, s.worldZ);
        const rad = ((s.radius * this.percent) / 100 + this.offset) * this.scale * 0.9;
        const v = morph(s.sidesF, rad, t * 0.0004 + s.phase);
        ctx.beginPath();
        ctx.moveTo(p.x + v[0].x, p.y + v[0].y);
        for (let i = 1; i < v.length; i++) ctx.lineTo(p.x + v[i].x, p.y + v[i].y);
        ctx.closePath();
        const extra = s.extra;
        ctx.fillStyle = extra
          ? `rgba(255,68,0,${0.28 + pulse})`
          : this.sel === s.id
            ? `rgba(125,249,255,${0.35 + pulse})`
            : `rgba(196,30,58,${0.22 + pulse})`;
        ctx.fill();
        ctx.strokeStyle = extra ? "#ff8844" : this.sel === s.id ? "#7df9ff" : "#ff6688";
        ctx.lineWidth = this.sel === s.id ? 2.4 : 1.4;
        ctx.stroke();
        if (this.mode === "shapes" || this.sel === s.id) {
          ctx.fillStyle = "rgba(232,213,196,0.9)";
          ctx.font = `${Math.max(10, 11 * this.scale)}px ui-monospace, SF Mono, Menlo, monospace`;
          ctx.fillText(s.label + " · " + polygonMath(Math.round(s.sidesF)).name, p.x + 10, p.y - 8);
        }
      }

      if (this.mode === "collision") {
        ctx.strokeStyle = "rgba(125,249,255,0.25)";
        for (const b of this.hash.all) {
          const a = this.worldToScreen(b.minX, b.minZ);
          const c = this.worldToScreen(b.maxX, b.maxZ);
          ctx.strokeRect(a.x, a.y, c.x - a.x, c.y - a.y);
        }
        for (const a of this.actors) {
          const p = this.worldToScreen(a.x, a.z);
          ctx.fillStyle = "#7df9ff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6 * this.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      const scanY = ((t * 0.08) % (H + 40)) - 20;
      const grad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
      grad.addColorStop(0, "rgba(0,229,255,0)");
      grad.addColorStop(0.5, "rgba(0,229,255,0.18)");
      grad.addColorStop(1, "rgba(255,0,51,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 18, W, 36);
      ctx.globalAlpha = 0.08;
      for (let y = 0; y < H; y += 3) {
        ctx.fillStyle = y % 6 === 0 ? "#00e5ff" : "#ff0033";
        ctx.fillRect(0, y, W, 1);
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = "rgba(232,213,196,0.88)";
      ctx.font = "12px ui-monospace, SF Mono, Menlo, Consolas, monospace";
      const title = this.mode === "shapes"
        ? "SHAPE ENGINE · AUTO POLYGONS"
        : this.mode === "collision"
          ? "COLLISION LAB · SWEPT CIRCLE / HASH"
          : "HOLO ATLAS · TYPE VII GROUNDS";
      ctx.fillText(title, 16, 22);
      ctx.fillStyle = "rgba(125,249,255,0.8)";
      ctx.fillText("scale " + this.scale.toFixed(2) + "×  ·  % " + this.percent + "  ·  offset " + this.offset, 16, 40);
    }
  }

  function fullscreen(el) {
    const node = el || document.documentElement;
    if (!document.fullscreenElement) node.requestFullscreen?.();
    else document.exitFullscreen?.();
  }

  root.CrimsonHTML5 = {
    CrimsonEngine,
    SpatialHash,
    polygonMath,
    verts,
    morph,
    circleHitsAABB,
    depenetrate,
    sweepAABB,
    ZONES,
    fullscreen,
  };
})(typeof window !== "undefined" ? window : globalThis);
