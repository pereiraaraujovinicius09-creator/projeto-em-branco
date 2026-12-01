export const PHILOSOPHIES = ["ofensivo", "equilibrado", "defensivo"] as const;
export type Philosophy = (typeof PHILOSOPHIES)[number];

export interface TacticalSetup {
  philosophy: Philosophy;
  formation: "4-3-3" | "4-2-3-1" | "5-3-2";
  pressing: "alto" | "medio" | "baixo";
}
