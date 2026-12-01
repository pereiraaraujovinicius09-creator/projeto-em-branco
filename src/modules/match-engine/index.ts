import type { EntityId } from "@/modules/core";

export interface MatchResult {
  fixtureId: EntityId;
  homeGoals: number;
  awayGoals: number;
}

/** Fronteira para a fase 6; nenhum motor de partidas está ativo nesta entrega. */
export interface MatchEngine {
  simulate(fixtureId: EntityId): Promise<MatchResult>;
}
