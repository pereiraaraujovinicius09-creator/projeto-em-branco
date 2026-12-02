import { createSeededRandom, type EntityId } from "@/modules/core";
import type { Player } from "@/modules/players";
import { selectLineup } from "./lineup";
import type { MatchInput, MatchReport, PlayerStatistics, TeamStatistics, MatchTeam } from "./types";
export type { MatchInput, MatchReport, MatchEvent, PlayerStatistics, TeamStatistics } from "./types";
export { selectLineup } from "./lineup";

export interface MatchResult {
  fixtureId: EntityId;
  homeGoals: number;
  awayGoals: number;
}

export interface MatchEngine {
  simulate(fixtureId: EntityId): Promise<MatchResult>;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function teamStrength(team: MatchTeam): { attack: number; defense: number; control: number } {
  const lineup = selectLineup(team.players, team.clubId, team.tactics);
  const quality = (player: Player, skill: "finishing" | "passing" | "defending") => {
    const condition = player.condition ?? 100;
    const morale = player.morale ?? 70;
    const technique = player.technical?.[skill] ?? player.rating;
    if (![player.rating, player.form, condition, morale, technique].every(Number.isFinite)) throw new Error("Atributos inválidos.");
    return clamp(technique, 1, 100) * (0.65 + clamp(condition, 0, 100) / 400 + clamp(morale, 0, 100) / 1000) * (0.85 + clamp(player.form, 0, 10) / 50);
  };
  const attackPlayers = lineup.filter((p) => p.position === "ATA" || p.position === "MEI");
  const defensePlayers = lineup.filter((p) => p.position === "DEF" || p.position === "GOL");
  const average = (players: Player[], skill: "finishing" | "passing" | "defending") => players.reduce((sum, p) => sum + quality(p, skill), 0) / players.length;
  const offensive = team.tactics.philosophy === "ofensivo" ? 1 : team.tactics.philosophy === "defensivo" ? -1 : 0;
  const press = team.tactics.pressing === "alto" ? 1 : team.tactics.pressing === "baixo" ? -1 : 0;
  const attackers = lineup.filter((p) => p.position === "ATA").length;
  const defenders = defensePlayers.length - 1;
  const cohesion = clamp(team.tactics.cohesion ?? 65, 0, 100);
  return {
    attack: average(attackPlayers, "finishing") * (1 + offensive * 0.14 + (attackers - 2) * 0.04 + press * 0.025) * (0.9 + cohesion / 500),
    defense: average(defensePlayers, "defending") * (1 - offensive * 0.10 + (defenders - 4) * 0.04 - press * 0.03),
    control: average(lineup, "passing") * (1 + press * 0.08 + offensive * 0.025),
  };
}

/** Discrete minute model. All randomness derives exclusively from the saved seed. */
export function simulateMatch(input: MatchInput): MatchReport {
  if (!input.seed || !input.fixtureId || input.home.clubId === input.away.clubId) throw new Error("Partida inválida.");
  const random = createSeededRandom(`match-v1:${input.seed}:${input.fixtureId}`);
  const teams = [input.home, input.away] as const;
  const lineups = teams.map((team) => selectLineup(team.players, team.clubId, team.tactics));
  if (new Set(lineups.flat().map((p) => p.id)).size !== 22) throw new Error("Atletas duplicados na partida.");
  const strength = teams.map(teamStrength);
  const stats: TeamStatistics[] = teams.map(() => ({ goals: 0, shots: 0, shotsOnTarget: 0, possession: 0, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, offsides: 0 }));
  const individuals = new Map<string, PlayerStatistics>(lineups.flat().map((p) => [p.id, { playerId: p.id, clubId: p.clubId, goals: 0, assists: 0, shots: 0, shotsOnTarget: 0, saves: 0, yellowCards: 0, redCards: 0, minutes: 90, rating: 6 }]));
  const events: MatchReport["events"] = [];
  const choose = (players: Player[]) => players[Math.floor(random() * players.length)];
  const homePower = strength[0];
  const awayPower = strength[1];
  const homeStats = stats[0];
  const awayStats = stats[1];
  if (!homePower || !awayPower || !homeStats || !awayStats) throw new Error("É necessário ter dois clubes.");
  homeStats.possession = Math.round(clamp(50 + (homePower.control - awayPower.control) * 0.3 + 2 + (random() - 0.5) * 6, 25, 75));
  awayStats.possession = 100 - homeStats.possession;

  for (let minute = 1; minute <= 90; minute++) {
    for (const side of [0, 1] as const) {
      const opponentSide = side === 0 ? 1 : 0;
      const team = teams[side];
      const own = stats[side];
      const other = stats[opponentSide];
      const power = strength[side];
      const opposing = strength[opponentSide];
      const lineup = lineups[side];
      const opposingLineup = lineups[opponentSide];
      if (!own || !other || !power || !opposing || !lineup || !opposingLineup) continue;
      const active = lineup.filter((p) => p.position !== "GOL" && individuals.get(p.id)?.redCards === 0);
      const press = team.tactics.pressing === "alto" ? 1 : team.tactics.pressing === "baixo" ? -1 : 0;
      const fatigue = 1 - (minute / 90) * (0.06 + (press + 1) * 0.04);
      const advantage = (side === 0 ? 1.08 : 1) * (1 - own.redCards * 0.12) * (1 + other.redCards * 0.10);
      const chance = clamp(0.145 * power.attack / Math.max(1, opposing.defense) * advantage * fatigue, 0.05, 0.28);
      if (random() < chance) {
        const scorer = choose(active.filter((p) => p.position === "ATA" || p.position === "MEI"));
        const scorerStats = scorer ? individuals.get(scorer.id) : undefined;
        if (scorer && scorerStats) {
          own.shots++; scorerStats.shots++;
          const target = random() < clamp(0.32 + ((scorer.technical?.finishing ?? scorer.rating) - 65) * 0.004, 0.25, 0.60);
          if (target) {
            own.shotsOnTarget++; scorerStats.shotsOnTarget++;
            if (random() < clamp(0.28 * power.attack / Math.max(1, opposing.defense) * advantage, 0.12, 0.50)) {
              own.goals++; scorerStats.goals++;
              const assistant = random() < 0.72 ? choose(active.filter((p) => p.id !== scorer.id)) : undefined;
              const assistStats = assistant ? individuals.get(assistant.id) : undefined;
              if (assistStats) assistStats.assists++;
              events.push({ minute, clubId: team.clubId, playerId: scorer.id, type: "gol", ...(assistant ? { assistId: assistant.id } : {}) });
            } else {
              const keeper = opposingLineup.find((p) => p.position === "GOL");
              const keeperStats = keeper ? individuals.get(keeper.id) : undefined;
              if (keeperStats) keeperStats.saves++;
              events.push({ minute, clubId: team.clubId, playerId: scorer.id, type: "finalizacao" });
            }
          } else {
            if (random() < 0.35) own.corners++;
            events.push({ minute, clubId: team.clubId, playerId: scorer.id, type: "finalizacao" });
          }
        }
      }
      if (random() < 0.025) own.offsides++;
      if (random() < 0.13 + press * 0.018) {
        own.fouls++;
        const offender = choose(active.filter((p) => individuals.get(p.id)?.yellowCards === 0));
        const offenderStats = offender ? individuals.get(offender.id) : undefined;
        if (offender && offenderStats) {
          const discipline = random();
          if (discipline < 0.008 && own.redCards === 0) {
            own.redCards++; offenderStats.redCards++; offenderStats.minutes = minute;
            events.push({ minute, clubId: team.clubId, playerId: offender.id, type: "vermelho" });
          } else if (discipline < 0.20) {
            own.yellowCards++; offenderStats.yellowCards++;
            events.push({ minute, clubId: team.clubId, playerId: offender.id, type: "amarelo" });
          }
        }
      }
    }
  }
  const players = [...individuals.values()].map((p) => ({ ...p, rating: Number(clamp(6 + p.goals * 1.1 + p.assists * 0.65 + p.saves * 0.15 + p.shotsOnTarget * 0.08 - p.yellowCards * 0.3 - p.redCards * 1.5 + ((p.clubId === input.home.clubId ? homeStats.goals - awayStats.goals : awayStats.goals - homeStats.goals) * 0.12), 1, 10).toFixed(1)) }));
  const best = [...players].sort((a, b) => b.rating - a.rating || a.playerId.localeCompare(b.playerId))[0];
  if (!best) throw new Error("Partida sem atletas.");
  return {
    engineVersion: 1, fixtureId: input.fixtureId, seed: input.seed,
    homeClubId: input.home.clubId, awayClubId: input.away.clubId,
    homeGoals: homeStats.goals, awayGoals: awayStats.goals, home: homeStats, away: awayStats,
    events, players, homeTactics: { ...input.home.tactics, lineup: lineups[0]?.map((p) => p.id) ?? [] },
    awayTactics: { ...input.away.tactics, lineup: lineups[1]?.map((p) => p.id) ?? [] }, playerOfTheMatchId: best.playerId,
  };
}
