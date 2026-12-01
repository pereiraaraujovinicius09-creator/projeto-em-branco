import type { EntityId } from "@/modules/core";

export interface Country {
  id: EntityId;
  name: string;
  code: string;
  demonym: string;
}
