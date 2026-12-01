import type { EntityId } from "@/modules/core";

export interface StaffMember {
  id: EntityId;
  clubId: EntityId;
  name: string;
  role: "auxiliar" | "preparador" | "analista" | "observador";
  rating: number;
}
