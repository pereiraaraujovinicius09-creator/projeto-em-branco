import type { EntityId } from "@/modules/core";

export const PLAYER_POSITIONS = ["GOL", "DEF", "MEI", "ATA"] as const;
export type PlayerPosition = (typeof PLAYER_POSITIONS)[number];

export interface Player {
  id: EntityId;
  clubId: EntityId;
  name: string;
  shirtNumber: number;
  position: PlayerPosition;
  age: number;
  rating: number;
  form: number;
  status: "disponivel" | "lesionado";
  condition?: number;
  morale?: number;
  technical?: { finishing: number; passing: number; defending: number };
}
