import type { Player } from "@/modules/players";
import type { TacticalSetup } from "@/modules/tactics";

export interface MatchTeam {
  clubId: string;
  players: Player[];
  tactics: TacticalSetup;
}

export interface MatchInput {
  fixtureId: string;
  seed: string;
  home: MatchTeam;
  away: MatchTeam;
}

export interface TeamStatistics {
  goals: number;
  shots: number;
  shotsOnTarget: number;
  possession: number;
  corners: number;
  fouls: number;
  yellowCards: number;
  redCards: number;
  offsides: number;
}

export interface PlayerStatistics {
  playerId: string;
  clubId: string;
  goals: number;
  assists: number;
  shots: number;
  shotsOnTarget: number;
  saves: number;
  yellowCards: number;
  redCards: number;
  minutes: number;
  rating: number;
}

export interface MatchEvent {
  minute: number;
  clubId: string;
  playerId: string;
  type: "gol" | "finalizacao" | "amarelo" | "vermelho";
  assistId?: string;
}

export interface MatchReport {
  engineVersion: 1;
  fixtureId: string;
  seed: string;
  homeClubId: string;
  awayClubId: string;
  homeGoals: number;
  awayGoals: number;
  home: TeamStatistics;
  away: TeamStatistics;
  events: MatchEvent[];
  players: PlayerStatistics[];
  homeTactics: TacticalSetup;
  awayTactics: TacticalSetup;
  playerOfTheMatchId: string;
}