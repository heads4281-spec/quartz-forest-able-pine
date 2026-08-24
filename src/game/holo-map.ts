import { MAP_LANDMARKS, type MapFrame, worldToMapUV } from "./map-art";
import { drawHoloGrid, drawHoloPolygon, drawHoloScanlines } from "./holographic";

export const GITHUB_PROFILE = "https://github.com/heads4281-spec";
export const GITHUB_REPO = "https://github.com/heads4281-spec/vivid-nova-garden-jade";
export const HOLO_ATLAS_HREF = "/html5/holographic-atlas.html";
export const EXTRA_MAPS_HREF = "/html5/extra-maps.html";
export const SHAPE_ENGINE_HREF = "/html5/shape-engine.html";
export const COLLISION_LAB_HREF = "/html5/collision-lab.html";

export type ExtraMap = {
  id: string;
  x: number;
  z: number;
  label: string;
  epithet: string;
};

/** Extra open-world courts beyond the Six Names cycle. */
export const EXTRA_MAPS: ExtraMap[] = [
  { id: "kaelith", x: 78, z: 68, label: "Kaelith Forge", epithet: "Ember Anvil" },
  { id: "vespera", x: -78, z: 68, label: "Vespera Hollow", epithet: "Whisper Well" },
  { id: "ankh-spire", x: 78, z: -72, label: "Ankh Spire", epithet: "Climb of Law" },
];

const LANDMARK_SIDES: Record<string, number> = {
  threshold: 4,
  spawn: 4,
  vaelith: 5,
  rynara: 6,
  sanguara: 6,
  nyxara: 7,
  palace: 7,
  gate: 8,
  kaelith: 6,
  vespera: 5,
  "ankh-spire": 8,
};

export type Waypoint = { id: string; x: number; z: number; label: string };

const WP_KEY = "crimson-holo-waypoint";
let waypoint: Waypoint | null = null;
let hydrated = false;

function hydrateWaypoint() {
  if (hydrated) return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(WP_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Waypoint;
    if (parsed?.id && typeof parsed.x === "number") waypoint = parsed;
  } catch {
    /* ignore */
  }
}

function persistWaypoint() {
  try {
    if (waypoint) localStorage.setItem(WP_KEY, JSON.stringify(waypoint));
    else localStorage.removeItem(WP_KEY);
  } catch {
    /* quota */
  }
}

export function getWaypoint() {
  hydrateWaypoint();
  return waypoint;
}

export function setWaypoint(next: Waypoint | null) {
  waypoint = next;
  persistWaypoint();
}

export function pickHoloTarget(nx: number, ny: number): Waypoint | null {
  const x = nx * 220 - 110;
  const z = ny * 220 - 110;
  let best: Waypoint | null = null;
  let d0 = 18;
  for (const m of [...MAP_LANDMARKS, ...EXTRA_MAPS]) {
    const d = Math.hypot(m.x - x, m.z - z);
    if (d < d0) {
      d0 = d;
      best = { id: m.id, x: m.x, z: m.z, label: m.label || m.id };
    }
  }
  waypoint = best;
  persistWaypoint();
  return best;
}

export function lockWaypoint(id: string): Waypoint | null {
  const m = [...MAP_LANDMARKS, ...EXTRA_MAPS].find((n) => n.id === id);
  if (!m) {
    waypoint = null;
    persistWaypoint();
    return null;
  }
  waypoint = { id: m.id, x: m.x, z: m.z, label: m.label || m.id };
  persistWaypoint();
  return waypoint;
}

export function toggleFullscreen(el?: HTMLElement | null) {
  const node = el ?? document.documentElement;
  if (!document.fullscreenElement) void node.requestFullscreen?.();
  else void document.exitFullscreen?.();
}

function worldToHolo(x: number, z: number, w: number, h: number) {
  return {
    sx: ((x + 110) / 220) * w,
    sy: ((z + 110) / 220) * h,
  };
}

function holoNoise(x: number, y: number, t: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233 + t * 0.0015) * 43758.5453;
  return n - Math.floor(n);
}

/** Crimson holographic atlas — scanlines, morphing polygons, extra maps, live player. */
export function drawHoloAtlas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frame: MapFrame | null | undefined,
  t: number,
) {
  hydrateWaypoint();
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#050010";
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.58);
  ctx.scale(1, 0.62);
  ctx.rotate((-8 * Math.PI) / 180);
  ctx.translate(-w * 0.5, -h * 0.5);

  drawHoloGrid(ctx, w, h, Math.max(18, Math.floor(w / 22)));

  ctx.strokeStyle = "rgba(196,30,58,0.85)";
  ctx.lineWidth = 2;
  ctx.shadowColor = "#ff0033";
  ctx.shadowBlur = 14;
  ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
  ctx.shadowBlur = 0;

  const pulse = 0.45 + Math.sin(t * 0.004) * 0.12;
  for (const m of MAP_LANDMARKS) {
    if (m.kind === "extra") continue;
    const p = worldToHolo(m.x, m.z, w, h);
    const claimed = Boolean(frame?.runes?.includes(m.id));
    const sides = LANDMARK_SIDES[m.id] ?? (m.kind === "palace" ? 7 : 5);
    const r = m.kind === "palace" ? 16 : m.kind === "gate" ? 11 : 12;
    drawHoloPolygon(
      ctx,
      p.sx,
      p.sy,
      sides + Math.sin(t * 0.001 + sides) * 0.25,
      r,
      claimed ? `rgba(196,30,58,${0.45 + pulse})` : "rgba(232,197,112,0.38)",
      t * 0.0003,
    );
  }

  for (const m of EXTRA_MAPS) {
    const p = worldToHolo(m.x, m.z, w, h);
    const sides = LANDMARK_SIDES[m.id] ?? 6;
    drawHoloPolygon(ctx, p.sx, p.sy, sides + 0.2, 11, `rgba(255,68,0,${0.35 + pulse})`, t * 0.0004);
  }

  if (frame) {
    const you = worldToHolo(frame.x, frame.z, w, h);
    ctx.save();
    ctx.translate(you.sx, you.sy);
    ctx.rotate(frame.yaw);
    ctx.fillStyle = "#ff4466";
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(6, 8);
    ctx.lineTo(0, 4);
    ctx.lineTo(-6, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    for (const mark of frame.marks || []) {
      if (mark.kind !== "foe") continue;
      const p = worldToHolo(mark.x, mark.z, w, h);
      ctx.fillStyle = "rgba(255,51,85,0.85)";
      ctx.fillRect(p.sx - 2, p.sy - 2, 4, 4);
    }
  }

  const wp = waypoint;
  if (wp) {
    const p = worldToHolo(wp.x, wp.z, w, h);
    const ring = 10 + Math.sin(t * 0.006) * 4;
    ctx.strokeStyle = "#7df9ff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(p.sx, p.sy, ring, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();

  drawHoloScanlines(ctx, w, h, t);

  ctx.fillStyle = "rgba(232,213,196,0.88)";
  ctx.font = "11px ui-monospace, SF Mono, Menlo, monospace";
  ctx.fillText("HOLO ATLAS · TYPE VII GROUNDS · ENGINE 7", 14, 20);
  ctx.fillStyle = "rgba(125,249,255,0.8)";
  ctx.fillText("Kaelith · Vespera · Ankh Spire · morphing courts", 14, 36);

  if (frame) {
    const uv = worldToMapUV(frame.x, frame.z);
    ctx.fillStyle = "rgba(196,30,58,0.9)";
    ctx.fillText(`FIX ${uv.u.toFixed(2)} / ${uv.v.toFixed(2)}`, 14, h - 16);
  }
}

export function paintHoloNoise(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const img = ctx.getImageData(0, 0, Math.min(w, 64), 1);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = holoNoise(i, t, t);
    d[i] = 255;
    d[i + 1] = 0;
    d[i + 2] = 40 + n * 40;
    d[i + 3] = 18;
  }
  ctx.putImageData(img, 0, 0);
}
