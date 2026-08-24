/** Pity-backed loot tables from the Type VII Goddess pack. */

export type DropKind = "ammo" | "health" | "stone";

export type Drop = {
  kind: DropKind;
  label: string;
};

type Row = {
  kind: DropKind;
  chance: number;
  pityId?: string;
  pityAt?: number;
};

const TABLES: Record<string, Row[]> = {
  wraith: [
    { kind: "ammo", chance: 0.42 },
    { kind: "health", chance: 0.18 },
    { kind: "stone", chance: 0.04, pityId: "stone-common", pityAt: 18 },
  ],
  shade: [
    { kind: "ammo", chance: 0.35 },
    { kind: "health", chance: 0.22 },
    { kind: "stone", chance: 0.06, pityId: "stone-common", pityAt: 16 },
  ],
  sentinel: [
    { kind: "ammo", chance: 0.55 },
    { kind: "health", chance: 0.28 },
    { kind: "stone", chance: 0.1, pityId: "stone-elite", pityAt: 8 },
  ],
  construct: [
    { kind: "ammo", chance: 0.7 },
    { kind: "health", chance: 0.45 },
    { kind: "stone", chance: 0.18, pityId: "stone-elite", pityAt: 6 },
  ],
  boss: [
    { kind: "health", chance: 1 },
    { kind: "stone", chance: 1, pityId: "stone-boss", pityAt: 1 },
  ],
};

const LABELS: Record<DropKind, string> = {
  ammo: "Reserves of the Blood Crown",
  health: "Vital ichor",
  stone: "A Sovereign Stone",
};

export function rollLoot(kind: string, pity: Record<string, number>, rng = Math.random): Drop[] {
  const rows = TABLES[kind] ?? TABLES.wraith ?? [];
  const out: Drop[] = [];
  for (const row of rows) {
    let hit = rng() < row.chance;
    if (row.pityId) {
      const n = (pity[row.pityId] ?? 0) + 1;
      if (row.pityAt && n >= row.pityAt) hit = true;
      pity[row.pityId] = hit ? 0 : n;
    }
    if (hit) out.push({ kind: row.kind, label: LABELS[row.kind] });
  }
  return out;
}
