/**
 * Holographic renderer — Three.js materials + Canvas 2D scanlines.
 * Cheap: no PMREM, no ReadPixels. Scan + fresnel via onBeforeCompile.
 */

import * as THREE from "three";
import { morphPolygonXY } from "./shape-math";

const HOLO_CYAN = 0x7df9ff;
const HOLO_RED = 0xff1144;

const holoMats = new Set<THREE.Material>();

function patchHolo(shader: { uniforms: Record<string, { value: number }>; fragmentShader: string }, mat: THREE.Material) {
  shader.uniforms.uHoloTime = { value: 0 };
  shader.fragmentShader =
    "uniform float uHoloTime;\n" +
    shader.fragmentShader.replace(
      "#include <dithering_fragment>",
      `
      float hScan = 0.84 + 0.16 * sin(gl_FragCoord.y * 0.38 + uHoloTime * 7.4);
      float hBand = 0.92 + 0.08 * sin(uHoloTime * 1.7 + gl_FragCoord.x * 0.01);
      gl_FragColor.rgb *= hScan * hBand;
      gl_FragColor.rgb += vec3(0.04, 0.38, 0.44) * (0.18 + 0.12 * sin(uHoloTime * 3.1));
      #include <dithering_fragment>
      `,
    );
  (mat.userData as { uHoloTime?: { value: number } }).uHoloTime = shader.uniforms.uHoloTime;
}

export function createHoloMaterial(hex: number, opts?: {
  opacity?: number;
  metalness?: number;
  roughness?: number;
  emissive?: number;
}) {
  const color = new THREE.Color(hex);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color.clone().multiplyScalar(0.42),
    emissiveIntensity: opts?.emissive ?? 0.72,
    roughness: opts?.roughness ?? 0.26,
    metalness: opts?.metalness ?? 0.48,
    transparent: true,
    opacity: opts?.opacity ?? 0.93,
    side: THREE.DoubleSide,
    envMapIntensity: 0.35,
  });
  mat.onBeforeCompile = (shader) => patchHolo(shader as { uniforms: Record<string, { value: number }>; fragmentShader: string }, mat);
  mat.customProgramCacheKey = () => "crimson-holo-std-v7";
  holoMats.add(mat);
  return mat;
}

export function createHoloAdd(hex = HOLO_CYAN, opacity = 0.42) {
  const mat = new THREE.MeshBasicMaterial({
    color: hex,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  mat.onBeforeCompile = (shader) => patchHolo(shader as { uniforms: Record<string, { value: number }>; fragmentShader: string }, mat);
  mat.customProgramCacheKey = () => "crimson-holo-add-v7";
  holoMats.add(mat);
  return mat;
}

export function tickHolo(time: number) {
  for (const m of holoMats) {
    const u = (m.userData as { uHoloTime?: { value: number } }).uHoloTime;
    if (u) u.value = time;
  }
}

export function disposeHoloMaterial(mat: THREE.Material) {
  holoMats.delete(mat);
  mat.dispose();
}

/** Vertical holographic beacon at a world XZ. */
export function createHoloBeam(hex = HOLO_CYAN) {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.22, 22, 8, 1, true),
    createHoloAdd(hex, 0.38),
  );
  shaft.position.y = 11;
  g.add(shaft);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.04, 8, 24), createHoloAdd(hex, 0.7));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.12;
  g.add(ring);
  g.userData.holoBeam = true;
  return g;
}

export function holoCss(hex: number, a = 1) {
  const r = (hex >> 16) & 255;
  const g = (hex >> 8) & 255;
  const b = hex & 255;
  return `rgba(${r},${g},${b},${a})`;
}

export function drawHoloScanlines(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const scanY = ((t * 0.09) % (h + 48)) - 24;
  const grad = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
  grad.addColorStop(0, "rgba(0,229,255,0)");
  grad.addColorStop(0.5, "rgba(0,229,255,0.2)");
  grad.addColorStop(1, "rgba(255,0,51,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, scanY - 20, w, 40);
  ctx.globalAlpha = 0.07;
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "#00e5ff" : "#ff0033";
    ctx.fillRect(0, y, w, 1);
  }
  ctx.globalAlpha = 1;
}

export function drawHoloGrid(ctx: CanvasRenderingContext2D, w: number, h: number, step = 28) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,0,51,0.12)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHoloPolygon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sidesF: number,
  radius: number,
  color: string,
  rotation = 0,
) {
  const verts = morphPolygonXY(sidesF, radius, rotation);
  ctx.beginPath();
  ctx.moveTo(cx + verts[0].x, cy + verts[0].y);
  for (let i = 1; i < verts.length; i++) ctx.lineTo(cx + verts[i].x, cy + verts[i].y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = "rgba(125,249,255,0.55)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

export { HOLO_CYAN, HOLO_RED };
