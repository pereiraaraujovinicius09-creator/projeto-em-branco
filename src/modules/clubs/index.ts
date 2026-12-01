import type { EntityId } from "@/modules/core";

export interface Club {
  id: EntityId;
  countryId: EntityId;
  name: string;
  shortName: string;
  initials: string;
  city: string;
  stadiumName: string;
  reputation: number;
}

export function findClub(clubs: Club[], clubId: string): Club | undefined {
  return clubs.find((club) => club.id === clubId);
}
