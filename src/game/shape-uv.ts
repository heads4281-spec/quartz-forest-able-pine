/**
 * UV mapping helpers — no duplicate ShapeGraphicsEngine (that was a merge error).
 */

import * as THREE from "three";
import { generatePolygonVertices, applyUVsToShapeGeometry, PictureSizeMapper } from "./shape-graphics-engine";

export { generatePolygonVertices, applyUVsToShapeGeometry, PictureSizeMapper };

export function generatePolygonUVs(sides: number, radius = 1, rotation = 0): THREE.Vector2[] {
  const verts = generatePolygonVertices(sides, radius, rotation);
  return verts.map((v) => new THREE.Vector2((v.x + radius) / (2 * radius), (v.y + radius) / (2 * radius)));
}
