export const PHILOSOPHIES = ["ofensivo", "equilibrado", "defensivo"] as const;
export type Philosophy = (typeof PHILOSOPHIES)[number];

export const FORMATIONS = ["4-3-3", "4-2-3-1", "5-3-2"] as const;
export const PRESSING_LEVELS = ["alto", "medio", "baixo"] as const;

export const FORMATION_POSITIONS = {
  "4-3-3": ["GOL", "DEF", "DEF", "DEF", "DEF", "MEI", "MEI", "MEI", "ATA", "ATA", "ATA"],
  "4-2-3-1": ["GOL", "DEF", "DEF", "DEF", "DEF", "MEI", "MEI", "MEI", "MEI", "MEI", "ATA"],
  "5-3-2": ["GOL", "DEF", "DEF", "DEF", "DEF", "DEF", "MEI", "MEI", "MEI", "ATA", "ATA"],
} as const;

export interface TacticalSetup {
  philosophy: Philosophy;
  formation: "4-3-3" | "4-2-3-1" | "5-3-2";
  pressing: "alto" | "medio" | "baixo";
  lineup?: string[];
  cohesion?: number;
}
