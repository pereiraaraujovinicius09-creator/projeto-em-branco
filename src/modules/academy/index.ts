import type { EntityId } from "@/modules/core";
import type { PlayerPosition } from "@/modules/players";

export interface AcademyProspect {
  id: EntityId;
  name: string;
  age: number;
  position: PlayerPosition;
  potential: number;
}
