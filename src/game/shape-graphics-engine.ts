/**
 * CRIMSON SOVEREIGN — Shape Graphics Engine v7
 * Polygon-table solids, holographic materials, UV mapping, collision AABBs.
 * Auto-update pulses emissive — never scales collider meshes (human-error fix).
 */

import * as THREE from "three";
import {
  getPolygonMath,
  polygonXY,
  MapRatioEngine,
  PictureSizeMapper,
  type PolygonDef,
} from "./shape-math";
import { createHoloMaterial, createHoloAdd } from "./holographic";
import type { AABB } from "./phys";

export { getPolygonMath, MapRatioEngine, PictureSizeMapper };
export type { PolygonDef };

export function generatePolygonVertices(sides: number, radius = 1, rotationRad = 0): THREE.Vector2[] {
  return polygonXY(sides, radius, rotationRad).map((v) => new THREE.Vector2(v.x, v.y));
}

export function applyUVsToShapeGeometry(geometry: THREE.BufferGeometry, radius: number) {
  const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
  const uvs = new Float32Array(pos.count * 2);
  const span = Math.max(1e-4, radius * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + radius) / span;
    uvs[i * 2 + 1] = (pos.getY(i) + radius) / span;
  }
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
}

function extrudedGeo(sides: number, radius: number, height: number, bevel = true) {
  const shape = new THREE.Shape(generatePolygonVertices(sides, radius));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: bevel,
    bevelThickness: Math.min(0.07, height * 0.045),
    bevelSize: Math.min(0.05, radius * 0.06),
    bevelSegments: 1,
    curveSegments: Math.max(sides, 5),
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  applyUVsToShapeGeometry(geo, radius);
  return geo;
}

function flatGeo(sides: number, radius: number) {
  const shape = new THREE.Shape(generatePolygonVertices(sides, radius));
  const geo = new THREE.ShapeGeometry(shape);
  applyUVsToShapeGeometry(geo, radius);
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

type Kind = "solid" | "extrude" | "holo" | "disc";

export class ShapeGraphicsEngine {
  private scene: THREE.Scene;
  private mapRatio: MapRatioEngine;
  private mapper: PictureSizeMapper;
  private shapes = new Map<string, THREE.Mesh>();
  private autoUpdate = true;
  private shapeNumbers: Record<string, number> = {};
  private boxes: AABB[] = [];
  private matCache = new Map<string, THREE.Material>();

  constructor(scene: THREE.Scene, mapRatio = 1) {
    this.scene = scene;
    this.mapRatio = new MapRatioEngine(mapRatio);
    this.mapper = new PictureSizeMapper(mapRatio);
  }

  colliders(): AABB[] {
    return this.boxes;
  }

  private registerCollider(id: string, mesh: THREE.Mesh, radius: number, height: number, collide: boolean) {
    if (!collide) return;
    const p = mesh.position;
    this.boxes = this.boxes.filter((b) => b.id !== id);
    this.boxes.push({
      id,
      minX: p.x - radius,
      maxX: p.x + radius,
      minY: p.y,
      maxY: p.y + height,
      minZ: p.z - radius,
      maxZ: p.z + radius,
    });
  }

  createSolidPolygon(
    id: string,
    sides: number,
    radius: number,
    color = 0xff2244,
    y = 0,
    texture?: THREE.Texture,
  ): THREE.Mesh {
    return this.spawn(id, "disc", sides, radius, 0.04, color, y, false, texture);
  }

  createExtrudedPolygon(
    id: string,
    sides: number,
    radius: number,
    height: number,
    color = 0xcc1133,
  ): THREE.Mesh {
    return this.spawn(id, "extrude", sides, radius, height, color, 0, true);
  }

  createHoloPolygon(
    id: string,
    sides: number,
    radius: number,
    height: number,
    color = 0xff2244,
    collide = true,
  ): THREE.Mesh {
    return this.spawn(id, "holo", sides, radius, height, color, 0, collide);
  }

  createTexturedShape(
    id: string,
    sides: number,
    pictureWidth: number,
    pictureHeight: number,
    texture: THREE.Texture,
    percent = 100,
    offset = 0,
    y = 0,
  ): THREE.Mesh {
    const radius = this.mapper.pictureToWorldRadius(pictureWidth, pictureHeight, percent, offset);
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.colorSpace = THREE.SRGBColorSpace;
    return this.spawn(id, "disc", sides, radius, 0.04, 0xffffff, y, false, texture);
  }

  private material(kind: Kind, color: number, texture?: THREE.Texture) {
    if (texture) {
      return new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.4,
        metalness: 0.2,
      });
    }
    const key = `${kind}:${color}`;
    const hit = this.matCache.get(key);
    if (hit) return hit;
    const mat =
      kind === "holo" || kind === "disc"
        ? createHoloMaterial(color, { opacity: kind === "disc" ? 0.88 : 0.94, emissive: kind === "disc" ? 0.55 : 0.8 })
        : createHoloMaterial(color);
    this.matCache.set(key, mat);
    return mat;
  }

  private spawn(
    id: string,
    kind: Kind,
    sides: number,
    radius: number,
    height: number,
    color: number,
    y: number,
    collide: boolean,
    texture?: THREE.Texture,
  ): THREE.Mesh {
    this.remove(id);
    const math = getPolygonMath(sides);
    const geometry = kind === "disc" || kind === "solid" ? flatGeo(sides, radius) : extrudedGeo(sides, radius, height);
    const material = this.material(kind, color, texture);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = y;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.userData = { id, sides, math, radius, height, kind, collide };
    this.shapes.set(id, mesh);
    this.shapeNumbers[id] = sides;
    this.scene.add(mesh);
    this.registerCollider(id, mesh, radius, Math.max(height, 0.08), collide);
    return mesh;
  }

  /** Call after moving a mesh so AABBs stay true. */
  syncCollider(id: string) {
    const mesh = this.shapes.get(id);
    if (!mesh) return;
    const { radius, height, collide } = mesh.userData as {
      radius: number;
      height: number;
      collide: boolean;
    };
    this.registerCollider(id, mesh, radius, height, collide);
  }

  updateAllGraphics(dt: number) {
    if (!this.autoUpdate) return;
    const t = performance.now() * 0.001;
    for (const [id, mesh] of this.shapes) {
      const num = this.shapeNumbers[id] ?? 4;
      const math = getPolygonMath(num);
      const kind = mesh.userData.kind as Kind;
      if (kind === "disc" || kind === "solid") {
        mesh.rotation.y += (math.interiorAngleDeg / 14000) * dt;
      }
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && "emissiveIntensity" in mat) {
        mat.emissiveIntensity = 0.55 + Math.sin(t * 2.1 + num) * 0.18 + math.triangles / 40;
      }
    }
  }

  setShapeNumber(id: string, newSides: number) {
    const mesh = this.shapes.get(id);
    if (!mesh) {
      this.shapeNumbers[id] = Math.max(3, Math.floor(newSides));
      return;
    }
    const data = mesh.userData as {
      radius: number;
      height: number;
      kind: Kind;
      collide: boolean;
    };
    const color = (mesh.material as THREE.MeshStandardMaterial).color?.getHex?.() ?? 0xff2244;
    const { x, y, z } = mesh.position;
    const next = this.spawn(id, data.kind, newSides, data.radius, data.height, color, y, data.collide);
    next.position.set(x, y, z);
    this.syncCollider(id);
  }

  placeOnMap(id: string, mapX: number, mapZ: number, percent = 100, offsetX = 0, offsetZ = 0) {
    const mesh = this.shapes.get(id);
    if (!mesh) return;
    mesh.position.x = this.mapRatio.transform(mapX, percent, offsetX);
    mesh.position.z = this.mapRatio.transform(mapZ, percent, offsetZ);
    this.syncCollider(id);
  }

  drawSolidShapeOnCanvas(
    ctx: CanvasRenderingContext2D,
    sides: number,
    cx: number,
    cy: number,
    radius: number,
    color: string,
    rotation = 0,
  ) {
    const verts = generatePolygonVertices(sides, radius, rotation);
    ctx.beginPath();
    ctx.moveTo(cx + verts[0].x, cy + verts[0].y);
    for (let i = 1; i < verts.length; i++) ctx.lineTo(cx + verts[i].x, cy + verts[i].y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(125,249,255,0.4)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  setAutoUpdate(enabled: boolean) {
    this.autoUpdate = enabled;
  }

  getShape(id: string) {
    return this.shapes.get(id);
  }

  getAllShapeNumbers() {
    return { ...this.shapeNumbers };
  }

  remove(id: string) {
    const mesh = this.shapes.get(id);
    if (!mesh) return;
    this.scene.remove(mesh);
    mesh.geometry.dispose();
    this.shapes.delete(id);
    this.boxes = this.boxes.filter((b) => b.id !== id);
  }

  dispose() {
    for (const id of [...this.shapes.keys()]) this.remove(id);
    for (const m of this.matCache.values()) m.dispose();
    this.matCache.clear();
  }

  /** Palace ornaments: heptagon nave, rune discs, throne knot, crystal beacons. */
  dressPalace(ember: number, checkpoints: { id: string; x: number; z: number }[]) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const mesh = this.createHoloPolygon(`nave-${i}`, 7, 1.15, 2.4, ember, true);
      mesh.position.set(Math.sin(a) * 18, 0, -12 + Math.cos(a) * 18);
      this.syncCollider(`nave-${i}`);
    }
    for (let i = 0; i < 5; i++) {
      const mesh = this.createSolidPolygon(`rune-disc-${i}`, 5 + (i % 3), 1.6 + i * 0.15, ember, 0.04);
      mesh.position.set((i - 2) * 11, 0.04, 42);
    }
    const throne = this.createHoloPolygon("throne-knot", 8, 2.8, 1.1, 0xaa1122, true);
    throne.position.set(0, 0, -10);
    this.syncCollider("throne-knot");
    for (const cp of checkpoints) {
      const ox = cp.id === "threshold" ? 1.8 : 0;
      const mesh = this.createHoloPolygon(`crystal-${cp.id}`, 6, 0.42, 1.8, ember, true);
      mesh.position.set(cp.x + ox, 0, cp.z);
      this.syncCollider(`crystal-${cp.id}`);
      const lamp = new THREE.PointLight(ember, 1.4, 9, 1.6);
      lamp.position.set(cp.x + ox, 1.8, cp.z);
      this.scene.add(lamp);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 24), createHoloAdd(ember, 0.55));
      halo.rotation.x = -Math.PI / 2;
      halo.position.set(cp.x + ox, 0.06, cp.z);
      this.scene.add(halo);
    }
  }
}
