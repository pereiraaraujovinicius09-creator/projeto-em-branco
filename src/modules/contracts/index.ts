import type { EntityId, ISODate } from "@/modules/core";

export interface Contract {
  id: EntityId;
  personId: EntityId;
  clubId: EntityId;
  startsAt: ISODate;
  endsAt: ISODate;
  weeklyWage: number;
}
