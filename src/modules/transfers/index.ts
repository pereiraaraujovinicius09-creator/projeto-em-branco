import type { EntityId } from "@/modules/core";

export interface TransferOffer {
  id: EntityId;
  playerId: EntityId;
  fromClubId: EntityId;
  toClubId: EntityId;
  fee: number;
  status: "proposta" | "aceita" | "recusada";
}
